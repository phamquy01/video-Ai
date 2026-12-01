#!/usr/bin/env node
/**
 * render-cartier-qc-stills.mjs
 *
 * Uses @remotion/bundler + @remotion/renderer with a single shared browser instance
 * to render 13 diagnostic QC stills across every act of `HuyKCartierA2`,
 * then stitches them into labeled QC sheets via ffmpeg.
 */

import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const FFMPEG = path.join(STUDIO_ROOT, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');

const QC_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch\\qc_stills';
fs.mkdirSync(QC_DIR, { recursive: true });

const CHECKPOINTS = [
  { frame: 75, name: '01_hook_huyk1_f75' },
  { frame: 180, name: '02_pearl_broll_f180' },
  { frame: 410, name: '03_obsidian_huyk2_f410' },
  { frame: 650, name: '04_paris_1847_f650' },
  { frame: 990, name: '05_geomap_ny_f990' },
  { frame: 1380, name: '06_obsidian_huyk4_f1380' },
  { frame: 1650, name: '07_vox_1957_chart_f1650' },
  { frame: 1930, name: '08_cultured_pearls_f1930' },
  { frame: 2250, name: '09_heritage_1904_santos_f2250' },
  { frame: 2350, name: '10_heritage_santos_lockup_f2350' },
  { frame: 2480, name: '11_heritage_1969_love_svg_f2480' },
  { frame: 2730, name: '12_obsidian_huyk7_nodes_f2730' },
  { frame: 3200, name: '13_bookend_huyk9_split_f3200' },
  { frame: 3285, name: '14_signature_outro_f3285' },
];

async function main() {
  console.log('Bundling Remotion project...');
  const serveUrl = await bundle({
    entryPoint: path.join(STUDIO_ROOT, 'src', 'index.ts'),
  });

  const browser = await openBrowser('chrome');
  try {
    const comp = await selectComposition({
      serveUrl,
      id: 'HuyKCartierA2',
      puppeteerInstance: browser,
    });

    const renderedPaths = [];
    for (const cp of CHECKPOINTS) {
      const outPath = path.join(QC_DIR, `${cp.name}.png`);
      await renderStill({
        composition: comp,
        serveUrl,
        puppeteerInstance: browser,
        frame: cp.frame,
        output: outPath,
      });
      console.log(`Rendered frame ${cp.frame} -> ${cp.name}.png`);
      renderedPaths.push({ ...cp, path: outPath });
    }

    // Build 2 labeled QC contact sheets (4x2) for visual inspection
    const labeled = [];
    for (let i = 0; i < renderedPaths.length; i++) {
      const r = renderedPaths[i];
      const lblOut = path.join(QC_DIR, `lbl_${String(i + 1).padStart(2, '0')}.jpg`);
      execFileSync(FFMPEG, [
        '-y',
        '-hide_banner',
        '-loglevel',
        'error',
        '-i',
        r.path,
        '-vf',
        `scale=360:640,drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='${r.name}':x=8:y=8:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.85`,
        '-frames:v',
        '1',
        '-q:v',
        '2',
        lblOut,
      ]);
      labeled.push(lblOut);
    }

    for (let s = 0; s < Math.ceil(labeled.length / 8); s++) {
      const batch = labeled.slice(s * 8, (s + 1) * 8);
      while (batch.length < 8) batch.push(batch[batch.length - 1]);
      const inputs = batch.flatMap((p) => ['-i', p]);
      const outSheet = path.join(QC_DIR, `qc_render_${s + 1}.jpg`);
      execFileSync(FFMPEG, [
        '-y',
        '-hide_banner',
        '-loglevel',
        'error',
        ...inputs,
        '-filter_complex',
        '[0:v][1:v][2:v][3:v]hstack=inputs=4[top];[4:v][5:v][6:v][7:v]hstack=inputs=4[bot];[top][bot]vstack=inputs=2[out]',
        '-map',
        '[out]',
        '-frames:v',
        '1',
        '-q:v',
        '2',
        outSheet,
      ]);
      console.log(`Built QC contact sheet: ${outSheet}`);
    }
  } finally {
    await browser.close({ silent: false });
  }
}

main();
