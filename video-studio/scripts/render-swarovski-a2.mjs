#!/usr/bin/env node
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');
const SLIM_PUBLIC = fs.existsSync('C:/Users/dochu/.gemini/antigravity/brain/28132830-e224-4da1-a1c5-3ae416516092/scratch/swarovski_a2/slim_public')
  ? 'C:/Users/dochu/.gemini/antigravity/brain/28132830-e224-4da1-a1c5-3ae416516092/scratch/swarovski_a2/slim_public'
  : path.join(STUDIO_ROOT, 'public');
const OUT_PROJ = 'D:/K4/T12/9/A4 - savoki/9 - Giải mã đế chế pha lê Swarovski - A2.mp4';
const OUT_EXPORT = path.resolve(STUDIO_ROOT, '..', 'exports', 'huyk-swarovski-a2.mp4');

fs.mkdirSync(path.dirname(OUT_PROJ), { recursive: true });
fs.mkdirSync(path.dirname(OUT_EXPORT), { recursive: true });

const t0 = Date.now();
console.log('Bundling HuyKSwarovskiA2...');
const serveUrl = await bundle({
  entryPoint: path.join(STUDIO_ROOT, 'src', 'index.ts'),
  publicDir: SLIM_PUBLIC,
});

const comp = await selectComposition({
  serveUrl,
  id: 'HuyKSwarovskiA2',
});

const concurrency = Math.max(4, Math.min(8, os.cpus().length - 2));
console.log(`Rendering ${comp.durationInFrames} frames @ ${comp.fps}fps (${comp.width}x${comp.height}) with concurrency=${concurrency}...`);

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
  outputLocation: OUT_EXPORT,
  onProgress: ({ progress, renderedFrames }) => {
    const pct = Math.floor(progress * 10) * 10;
    if (pct > lastPct) {
      lastPct = pct;
      console.log(`Progress: ${pct}% (${renderedFrames}/${comp.durationInFrames} frames, ${((Date.now() - t0) / 1000).toFixed(1)}s)`);
    }
  },
});

fs.copyFileSync(OUT_EXPORT, OUT_PROJ);
const mb = (fs.statSync(OUT_PROJ).size / 1048576).toFixed(2);
console.log(`RENDER COMPLETE in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${OUT_PROJ} (${mb} MB)`);
