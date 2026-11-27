import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';

const candDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/candidates';
const outDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch';

const files = fs
  .readdirSync(candDir)
  .filter((f) => /\.(jpg|jpeg|png)$/i.test(f))
  .sort();

console.log(`Found ${files.length} candidate images.`);

// Normalize each image to 320x320 thumbnail and build tiled sheets of 12 (4x3)
const batchSize = 12;
for (let b = 0; b < files.length; b += batchSize) {
  const slice = files.slice(b, b + batchSize);
  const sheetIdx = Math.floor(b / batchSize) + 1;
  const inputs = [];
  const filters = [];

  slice.forEach((f, idx) => {
    inputs.push('-i', path.join(candDir, f));
    // Pad cleanly and label index + short name without external font issues?
    // Even simpler: output clean thumbnails, we inspect list + grid!
    filters.push(
      `[${idx}:v]scale=360:360:force_original_aspect_ratio=decrease,pad=360:360:(ow-iw)/2:(oh-ih)/2:color=#141418[v${idx}]`
    );
  });

  // Pad to 12 tiles if needed
  for (let k = slice.length; k < batchSize; k++) {
    filters.push(`color=c=#08080a:s=360x360:d=1[v${k}]`);
  }

  const stackRefs = Array.from({ length: batchSize }, (_, i) => `[v${i}]`).join('');
  filters.push(`${stackRefs}xstack=inputs=${batchSize}:layout=0_0|360_0|720_0|1080_0|0_360|360_360|720_360|1080_360|0_720|360_720|720_720|1080_720[out]`);

  const outSheet = path.join(outDir, `cand_sheet_${sheetIdx}.jpg`);
  const res = spawnSync(
    ffmpegPath,
    ['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-frames:v', '1', outSheet],
    { encoding: 'utf8' }
  );
  if (res.status !== 0) {
    console.error(`Sheet ${sheetIdx} error:`, res.stderr);
  } else {
    console.log(`\n=== SHEET ${sheetIdx}: ${outSheet} ===`);
    slice.forEach((f, i) => {
      const r = Math.floor(i / 4) + 1;
      const c = (i % 4) + 1;
      console.log(`  R${r}C${c}: ${f}`);
    });
  }
}
