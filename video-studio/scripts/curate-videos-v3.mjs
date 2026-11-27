import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';
import ffprobePath from 'ffprobe-static';

const candDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/vid_candidates';
const outDir = 'D:/video AI/huyk-vien-chi-bao/assets/b-roll';
const bgmSrc = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/bgm_candidates/bgm_184_cinematic_mixkit_184.mp3';
const bgmDst = 'D:/video AI/huyk-vien-chi-bao/assets/audio/bgm_v3_cinematic.mp3';

fs.copyFileSync(bgmSrc, bgmDst);
console.log('Copied livelier v3 BGM:', bgmDst);

// Optional quick check for 3-4 extra luxury jewelry clips (earrings / necklace / crown)
const H = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
};

async function tryFetchExtra() {
  const pages = [
    ['earrings', 'https://mixkit.co/free-stock-video/earrings/'],
    ['necklace', 'https://mixkit.co/free-stock-video/necklace/'],
    ['chandelier', 'https://mixkit.co/free-stock-video/chandelier/'],
  ];
  const downloaded = [];
  for (const [tag, pageUrl] of pages) {
    try {
      const r = await fetch(pageUrl, { headers: H, signal: AbortSignal.timeout(8000) });
      if (!r.ok) continue;
      const html = await r.text();
      const re = /https:\/\/assets\.mixkit\.co\/videos\/(\d+)\/\1-(?:1080|720)\.mp4/g;
      let m;
      let count = 0;
      while ((m = re.exec(html)) !== null && count < 2) {
        const id = m[1];
        const dest = path.join(candDir, `vid_v3_${tag}_${id}.mp4`);
        if (fs.existsSync(dest)) {
          downloaded.push(dest);
          count++;
          continue;
        }
        const vr = await fetch(m[0], { headers: H, redirect: 'follow', signal: AbortSignal.timeout(20000) });
        if (vr.ok) {
          const buf = Buffer.from(await vr.arrayBuffer());
          if (buf.length > 80000) {
            fs.writeFileSync(dest, buf);
            downloaded.push(dest);
            console.log('Downloaded extra candidate:', path.basename(dest), (buf.length / (1024 * 1024)).toFixed(2), 'MB');
            count++;
          }
        }
      }
    } catch {
      // Ignore network hiccup and use already-verified local pool
    }
  }
  return downloaded;
}

await tryFetchExtra();

// [srcName, dstName, ss, maxDur]
const jobs = [
  ['vid_jewelry_34611_mixkit_34611.mp4', 'vid_01_hook_gold_ring.mp4', '0', '5.6'],
  ['vid_jewelry_5222_mixkit_5222.mp4', 'vid_02_diamond_ring_dark.mp4', '0.3', '10.5'],
  ['vid_ring_5218_mixkit_5218.mp4', 'vid_03_ring_on_stone.mp4', '0', '10.5'],
  ['vid_candle_48919_mixkit_48919.mp4', 'vid_04_candle_medieval.mp4', '0.5', '10.5'],
  ['vid_letter_49557.mp4', 'vid_05_antique_letter.mp4', '1.0', '10.5'],
  ['vid_perfume_20766_mixkit_20766.mp4', 'vid_06_luxury_perfume.mp4', '0', '5.6'],
  ['vid_castle_27232_mixkit_27232.mp4', 'vid_07_castle_europe.mp4', '0', '8.5'],
  ['vid_diamond_20877_mixkit_20877.mp4', 'vid_08_sparkle_diamond.mp4', '0', '5.0'],
  ['vid_diamond_26779_mixkit_26779.mp4', 'vid_09_prism_crystal.mp4', '0', '10.5'],
  ['vid_gold_2861_mixkit_2861.mp4', 'vid_10_molten_gold.mp4', '0', '8.6'],
  ['vid_craft_4175_mixkit_4175.mp4', 'vid_11_artisan_torch.mp4', '0.5', '10.5'],
  ['vid_watch_3672.mp4', 'vid_12_watch_precision.mp4', '0', '10.5'],
  ['vid_castle_31973_mixkit_31973.mp4', 'vid_13_medieval_tower.mp4', '0', '10.5'],
  ['vid_candle_3458_mixkit_3458.mp4', 'vid_14_candle_centered.mp4', '0', '10.5'],
  ['vid_gold_2862_mixkit_2862.mp4', 'vid_15_gold_coins.mp4', '0', '10.5'],
  ['vid_diamond_46235_mixkit_46235.mp4', 'vid_16_diamond_facets.mp4', '0', '10.5'],
  ['vid_castle_9891_mixkit_9891.mp4', 'vid_17_royal_fortress.mp4', '2.0', '10.5'],
  ['vid_jewelry_34213_mixkit_34213.mp4', 'vid_18_luxury_necklaces.mp4', '0', '10.5'],
  ['vid_gold_38406_mixkit_38406.mp4', 'vid_19_gold_bullion.mp4', '0', '10.5'],
  ['vid_museum_4267.mp4', 'vid_20_paris_louvre.mp4', '0', '10.5'],
  ['vid_watch_3649.mp4', 'vid_21_watch_gears.mp4', '0', '10.2'],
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
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-g', '15', '-an',
      '-movflags', '+faststart',
      dstP,
    ],
    { encoding: 'utf8' }
  );
  if (r.status !== 0) {
    console.error('ERR', dst, r.stderr);
  } else {
    const dOut = spawnSync(ffprobePath.path, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', dstP], { encoding: 'utf8' }).stdout.trim();
    const szMb = (fs.statSync(dstP).size / (1024 * 1024)).toFixed(2);
    console.log('CURATED V3:', dst, `${szMb} MB`, `${dOut}s`);
  }
}

// Also render quick contact sheet of any vid_v3_* extra downloads so we can inspect them visually
const extras = fs.readdirSync(candDir).filter((f) => f.startsWith('vid_v3_') && f.endsWith('.mp4')).sort();
if (extras.length > 0) {
  const thDir = path.join(candDir, 'thumbs_v3');
  fs.mkdirSync(thDir, { recursive: true });
  extras.forEach((f, idx) => {
    const outImg = path.join(thDir, `e_${String(idx + 1).padStart(2, '0')}.jpg`);
    spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', '-ss', '1.5', '-i', path.join(candDir, f), '-frames:v', '1', '-vf', 'scale=320:-2', outImg]);
    console.log(`EXTRA ${idx + 1}: ${f}`);
  });
  spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', '-start_number', '1', '-i', path.join(thDir, 'e_%02d.jpg'), '-frames:v', '1', '-filter_complex', `tile=${Math.min(4, extras.length)}x${Math.ceil(extras.length / 4)}:padding=4:color=black`, 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/video_broll_qc_v3_extra.jpg']);
  console.log('Saved contact sheet: scratch/video_broll_qc_v3_extra.jpg');
}
