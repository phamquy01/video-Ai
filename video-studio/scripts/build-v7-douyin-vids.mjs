import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const rawDir =
  'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/a2_v7_douyin/raw';
const outDir = path.resolve('public/jade-a2/v7_douyin');
fs.mkdirSync(outDir, { recursive: true });

const ffmpeg = path.resolve('node_modules/ffmpeg-static/ffmpeg.exe');

// 16 QC-approved, 100% unique real Douyin jadeite videos (ZERO Chinese text, ZERO price tags, ZERO repeats)
const specs = [
  { src: 'dy09_ring_icy_halo.mp4', out: 'dy09_ring_icy.mp4', start: 0.4, dur: 5.5 },
  { src: 'dy10_ring_yanggreen_tweezer.mp4', out: 'dy10_ring_yanggreen.mp4', start: 0.2, dur: 5.5 },
  { src: 'dy11_ring_vividgreen_finger.mp4', out: 'dy11_ring_vivid.mp4', start: 0.2, dur: 5.5 },
  { src: 'dy12_earrings_model_yanggreen.mp4', out: 'dy12_earrings_model.mp4', start: 1.5, dur: 5.0 },
  { src: 'dy13_earrings_teardrop_saucer.mp4', out: 'dy13_earrings_saucer.mp4', start: 1.0, dur: 5.5 },
  { src: 'dy14_earrings_buttons_antique.mp4', out: 'dy14_buttons_antique.mp4', start: 1.5, dur: 5.5 },
  { src: 'dy15_earrings_gourd_pair.mp4', out: 'dy15_earrings_gourd.mp4', start: 1.0, dur: 6.0 },
  { src: 'dy16_pingankou_floating.mp4', out: 'dy16_pingankou_float.mp4', start: 1.2, dur: 5.5 },
  // dy17: start at 12.0s to skip the raw white stone tray intro; 12.0-18.5s is 4K glowing snowflake Ping An Kou!
  { src: 'dy17_pingankou_snowflake.mp4', out: 'dy17_pingankou_snow.mp4', start: 12.0, dur: 7.0 },
  { src: 'dy18_pingankou_skyblue.mp4', out: 'dy18_pingankou_skyblue.mp4', start: 0.5, dur: 6.5 },
  { src: 'dy19_necklace_icy_leaf.mp4', out: 'dy19_necklace_leaf.mp4', start: 1.0, dur: 5.5 },
  { src: 'dy21_necklace_lavender_box.mp4', out: 'dy21_lavender_box.mp4', start: 0.4, dur: 6.5 },
  { src: 'dy22_bangle_shearling_wrist.mp4', out: 'dy22_bangle_shearling.mp4', start: 2.0, dur: 6.0 },
  { src: 'dy24_bangle_lavender_silk.mp4', out: 'dy24_bangle_lavender.mp4', start: 2.0, dur: 6.0 },
  { src: 'dy25_cabochon_dragonstone.mp4', out: 'dy25_cabochon_dragon.mp4', start: 0.2, dur: 5.5 },
  { src: 'dy26_cabochon_highice_stone.mp4', out: 'dy26_cabochon_highice.mp4', start: 0.4, dur: 6.0 },
];

for (const s of specs) {
  const inPath = path.join(rawDir, s.src);
  const outPath = path.join(outDir, s.out);
  const vf = [
    `trim=start=${s.start}:duration=${s.dur}`,
    'setpts=PTS-STARTPTS',
    'fps=30:round=near',
    'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos',
    'crop=1080:1920',
    'unsharp=3:3:0.55:3:3:0.0',
    'format=yuv420p',
  ].join(',');

  execFileSync(
    ffmpeg,
    [
      '-y',
      '-i',
      inPath,
      '-an',
      '-vf',
      vf,
      '-c:v',
      'libx264',
      '-preset',
      'fast',
      '-crf',
      '18',
      '-movflags',
      '+faststart',
      outPath,
    ],
    { stdio: 'pipe' },
  );
  const mb = (fs.statSync(outPath).size / 1048576).toFixed(2);
  console.log(`ENCODED ${s.out} (${s.dur}s, ${mb} MB)`);
}

console.log('ALL_16_V7_DOUYIN_CLIPS_READY');
