#!/usr/bin/env node
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');
const SCRATCH = 'C:/Users/dochu/.gemini/antigravity/brain/ceef0b6b-b13f-4d30-9a37-d30a9aa05c79/scratch/v1_vang_muoi';
const SLIM_PUBLIC = path.join(SCRATCH, 'slim_public');
const QC_DIR = path.join(SCRATCH, 'qc_render');
const EXPORTS_DIR = path.resolve(STUDIO_ROOT, '..', 'exports');
const OUT_MP4 = path.join(EXPORTS_DIR, 'huyk-v1-rua-vang-bang-muoi.mp4');
const OUT_THUMB = path.join(EXPORTS_DIR, 'huyk-v1-rua-vang-bang-muoi-thumbnail.jpg');
const FFMPEG = path.join(STUDIO_ROOT, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');

fs.mkdirSync(QC_DIR, { recursive: true });
fs.mkdirSync(EXPORTS_DIR, { recursive: true });

const mode = process.argv[2] || 'all'; // 'qc' | 'fix' | 'render' | 'all'

const t0 = Date.now();
console.log(`Bundling HuyKVangMuoiV1 (mode=${mode}) with slim publicDir: ${SLIM_PUBLIC}`);
const serveUrl = await bundle({
  entryPoint: path.join(STUDIO_ROOT, 'src', 'index.ts'),
  publicDir: SLIM_PUBLIC,
});

// Always render standalone official 5-layer thumbnail cover
const thumbComp = await selectComposition({ serveUrl, id: 'HuyKVangMuoiV1Thumb' });
await renderStill({
  composition: thumbComp,
  serveUrl,
  frame: 0,
  imageFormat: 'jpeg',
  jpegQuality: 95,
  output: OUT_THUMB,
});
console.log(`Thumbnail rendered -> ${OUT_THUMB}`);

const comp = await selectComposition({ serveUrl, id: 'HuyKVangMuoiV1' });
const meta = JSON.parse(fs.readFileSync(path.join(STUDIO_ROOT, 'src', 'vang-muoi-v1', 'voiceMeta.json'), 'utf8'));

if (mode === 'fix') {
  for (const f of [454, 699, 2990]) {
    const out = path.join(QC_DIR, `fix_f${f}.jpg`);
    await renderStill({ composition: comp, serveUrl, frame: f, imageFormat: 'jpeg', jpegQuality: 85, output: out });
    console.log(`Fix still frame ${f}`);
  }
}

if (mode === 'qc' || mode === 'all') {
  const sampleFrames = [
    0,
    ...meta.segments.map((s) => Math.min(comp.durationInFrames - 1, s.startFrame + Math.round((s.endFrame - s.startFrame) * 0.6))),
    meta.bodyFrames + 20,
  ];
  // Add mid-second-half of s11 and s13 (which have 2 sub-cuts)
  const s11 = meta.segments.find((s) => s.id === 's11');
  const s13 = meta.segments.find((s) => s.id === 's13');
  if (s11) sampleFrames.push(Math.round((s11.startFrame + s11.endFrame * 3) / 4));
  if (s13) sampleFrames.push(Math.round((s13.startFrame + s13.endFrame * 3) / 4));
  const sorted = [...new Set(sampleFrames)].sort((a, b) => a - b);

  for (let i = 0; i < sorted.length; i++) {
    const f = sorted[i];
    const out = path.join(QC_DIR, `qc_${String(i).padStart(2, '0')}_f${f}.jpg`);
    await renderStill({ composition: comp, serveUrl, frame: f, imageFormat: 'jpeg', jpegQuality: 85, output: out });
    console.log(`QC still ${i + 1}/${sorted.length}: frame ${f}`);
  }
  const sheet = path.join(QC_DIR, 'qc_grid.jpg');
  const cols = 6;
  const rows = Math.ceil(sorted.length / cols);
  // Use concat list for tile so filenames with fNNN work cleanly
  const inputs = [];
  sorted.forEach((f, i) => inputs.push('-i', path.join(QC_DIR, `qc_${String(i).padStart(2, '0')}_f${f}.jpg`)));
  const scaleLabels = sorted.map((_, i) => `[${i}:v]scale=270:480[v${i}]`).join(';');
  const concatIn = sorted.map((_, i) => `[v${i}]`).join('');
  execFileSync(FFMPEG, [
    '-y', '-v', 'error', ...inputs,
    '-filter_complex', `${scaleLabels};${concatIn}concat=n=${sorted.length}:v=1:a=0,tile=${cols}x${rows}:padding=6:color=black[out]`,
    '-map', '[out]', '-frames:v', '1', '-q:v', '3', sheet,
  ]);
  console.log(`QC grid ready -> ${sheet}`);
}

if (mode === 'render' || mode === 'all') {
  const concurrency = Math.max(4, Math.min(8, os.cpus().length - 2));
  console.log(`Rendering ${comp.durationInFrames} frames @ ${comp.fps}fps (${comp.width}x${comp.height}) concurrency=${concurrency}...`);
  let lastPct = -1;
  await renderMedia({
    composition: comp,
    serveUrl,
    codec: 'h264',
    crf: 18,
    pixelFormat: 'yuv420p',
    audioCodec: 'aac',
    audioBitrate: '192k',
    concurrency,
    outputLocation: OUT_MP4,
    onProgress: ({ progress, renderedFrames }) => {
      const pct = Math.floor(progress * 10) * 10;
      if (pct > lastPct) {
        lastPct = pct;
        console.log(`Progress: ${pct}% (${renderedFrames}/${comp.durationInFrames}, ${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    },
  });
  const mb = (fs.statSync(OUT_MP4).size / 1048576).toFixed(2);
  console.log(`RENDER COMPLETE in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${OUT_MP4} (${mb} MB)`);
}
