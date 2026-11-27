import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';

const candDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/vid_candidates';
const outDir = 'D:/video AI/huyk-vien-chi-bao/assets/b-roll';
const bgmSrc = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/bgm_candidates/bgm_188_mystery_mixkit_188.mp3';
const bgmDst = 'D:/video AI/huyk-vien-chi-bao/assets/audio/bgm_selected_raw.mp3';

fs.copyFileSync(bgmSrc, bgmDst);
console.log('Copied chosen studio BGM:', bgmDst);

// [srcName, dstName, ss, maxDur]
const jobs = [
  ['vid_jewelry_34611_mixkit_34611.mp4', 'vid_01_hook_gold_ring.mp4', '0', '6.5'],
  ['vid_jewelry_5222_mixkit_5222.mp4', 'vid_02_diamond_ring_dark.mp4', '0.5', '6.5'],
  ['vid_ring_5218_mixkit_5218.mp4', 'vid_03_ring_on_stone.mp4', '0', '6.5'],
  ['vid_candle_48919_mixkit_48919.mp4', 'vid_04_candle_medieval.mp4', '0.5', '6.5'],
  ['vid_letter_49557.mp4', 'vid_05_antique_letter.mp4', '0.5', '6.5'],
  ['vid_perfume_20766_mixkit_20766.mp4', 'vid_06_luxury_perfume.mp4', '0', '6.5'],
  ['vid_castle_27232_mixkit_27232.mp4', 'vid_07_castle_europe.mp4', '0', '6.5'],
  ['vid_diamond_20877_mixkit_20877.mp4', 'vid_08_sparkle_diamond.mp4', '0', '6.5'],
  ['vid_diamond_26779_mixkit_26779.mp4', 'vid_09_prism_crystal.mp4', '0', '6.5'],
  ['vid_gold_2861_mixkit_2861.mp4', 'vid_10_molten_gold.mp4', '0', '6.5'],
  ['vid_craft_4175_mixkit_4175.mp4', 'vid_11_artisan_torch.mp4', '0.5', '6.5'],
  ['vid_watch_3672.mp4', 'vid_12_watch_precision.mp4', '0', '6.5'],
];

for (const [src, dst, ss, dur] of jobs) {
  const srcP = path.join(candDir, src);
  const dstP = path.join(outDir, dst);
  if (!fs.existsSync(srcP)) {
    console.error('MISSING:', srcP);
    continue;
  }
  const r = spawnSync(
    ffmpegPath,
    [
      '-y', '-hide_banner', '-loglevel', 'error',
      '-ss', ss, '-t', dur, '-i', srcP,
      '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-g', '15', '-an',
      '-movflags', '+faststart',
      dstP,
    ],
    { encoding: 'utf8' }
  );
  if (r.status !== 0) {
    console.error('ERR', dst, r.stderr);
  } else {
    console.log('CURATED VIDEO:', dst, (fs.statSync(dstP).size / (1024 * 1024)).toFixed(2), 'MB');
  }
}
