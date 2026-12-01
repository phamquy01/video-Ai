#!/usr/bin/env node
/**
 * render-cartier-v2-qc-stills.mjs
 * Renders 18 diagnostic QC stills across all updated high-contrast sequences
 * and stitches them into labeled QC grids for visual review.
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
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch\\qc_stills_v2';
fs.mkdirSync(QC_DIR, { recursive: true });

const CHECKPOINTS = [
  { frame: 75, name: '01_hook_f75' },
  { frame: 180, name: '02_pearl_f180' },
  { frame: 310, name: '03_pierre_f310' },
  { frame: 410, name: '04_huyk2_f410' },
  { frame: 650, name: '05_1847_f650' },
  { frame: 850, name: '06_huyk3_f850' },
  { frame: 990, name: '07_geomap_f990' },
  { frame: 1380, name: '08_huyk4_f1380' },
  { frame: 1590, name: '09_vox1957_f1590' },
  { frame: 1650, name: '10_voxchart_f1650' },
  { frame: 1780, name: '11_huyk5_f1780' },
  { frame: 1930, name: '12_cultured_f1930' },
  { frame: 2100, name: '13_huyk6_f2100' },
  { frame: 2250, name: '14_santos1904_f2250' },
  { frame: 2480, name: '15_love1969_f2480' },
  { frame: 2730, name: '16_huyk7_02_f2730' },
  { frame: 2910, name: '17_diamond_f2910' },
  { frame: 3000, name: '18_huyk8_f3000' },
  { frame: 3200, name: '19_bookend_f3200' },
];

async function main() {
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
    const labeled = [];
    for (let i = 0; i < CHECKPOINTS.length; i++) {
      const cp = CHECKPOINTS[i];
      const outPng = path.join(QC_DIR, `${cp.name}.png`);
      await renderStill({
        composition: comp,
        serveUrl,
        puppeteerInstance: browser,
        frame: cp.frame,
        output: outPng,
      });
      const lblOut = path.join(QC_DIR, `lbl_${String(i + 1).padStart(2, '0')}.jpg`);
      execFileSync(FFMPEG, [
        '-y',
        '-hide_banner',
        '-loglevel',
        'error',
        '-i',
        outPng,
        '-vf',
        `scale=360:640,drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='${cp.name}':x=8:y=8:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.85`,
        '-frames:v',
        '1',
        '-q:v',
        '2',
        lblOut,
      ]);
      labeled.push(lblOut);
      console.log(`Rendered ${cp.name}.png`);
    }

    for (let s = 0; s < Math.ceil(labeled.length / 8); s++) {
      const batch = labeled.slice(s * 8, (s + 1) * 8);
      while (batch.length < 8) batch.push(batch[batch.length - 1]);
      const inputs = batch.flatMap((p) => ['-i', p]);
      const outSheet = path.join(QC_DIR, `v2_qc_${s + 1}.jpg`);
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
      console.log(`Built ${outSheet}`);
    }
  } finally {
    await browser.close({ silent: false });
  }
}

main();
