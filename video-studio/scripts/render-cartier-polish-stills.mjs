#!/usr/bin/env node
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const QC_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch\\qc_stills';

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
    for (const f of [75, 410, 2480]) {
      const outPath = path.join(QC_DIR, `polish_${f}.png`);
      await renderStill({
        composition: comp,
        serveUrl,
        puppeteerInstance: browser,
        frame: f,
        output: outPath,
      });
      console.log(`Rendered polish_${f}.png`);
    }
  } finally {
    await browser.close({ silent: false });
  }
}

main();
