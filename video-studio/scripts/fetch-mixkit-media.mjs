import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';

const bgmDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/bgm_candidates';
const vidDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/vid_candidates';
fs.mkdirSync(bgmDir, { recursive: true });
fs.mkdirSync(vidDir, { recursive: true });

const H = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
};

async function fetchHtml(url) {
  try {
    const r = await fetch(url, { headers: H, signal: AbortSignal.timeout(10000) });
    if (!r.ok) return '';
    return await r.text();
  } catch {
    return '';
  }
}

async function downloadFile(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 50000) {
    console.log('SKIP cached:', path.basename(dest));
    return true;
  }
  try {
    const r = await fetch(url, { headers: H, redirect: 'follow', signal: AbortSignal.timeout(25000) });
    if (!r.ok) {
      console.log('FAIL', path.basename(dest), r.status);
      return false;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 30000) {
      console.log('TOO SMALL', path.basename(dest), buf.length);
      return false;
    }
    fs.writeFileSync(dest, buf);
    console.log('OK', path.basename(dest), (buf.length / (1024 * 1024)).toFixed(2), 'MB');
    return true;
  } catch (e) {
    console.log('ERR', path.basename(dest), e.message);
    return false;
  }
}

function scrapeMixkitItems(html, kind = 'video') {
  const results = [];
  // Mixkit cards embed preview MP4/MP3 URLs and card titles in HTML
  const urlRe = kind === 'video'
    ? /https:\/\/assets\.mixkit\.co\/videos\/(\d+)\/\1-(?:1080|720)\.mp4/g
    : /https:\/\/assets\.mixkit\.co\/music\/(\d+)\/\1\.mp3/g;

  const seenIds = new Set();
  let m;
  while ((m = urlRe.exec(html)) !== null) {
    const id = m[1];
    if (seenIds.has(id)) continue;
    seenIds.add(id);
    const url = m[0];
    // Grab surrounding context (1000 chars before/after) for title/alt slug
    const ctx = html.slice(Math.max(0, m.index - 1200), Math.min(html.length, m.index + 1200));
    const titleM = ctx.match(/item-grid-card__title[^>]*>([^<]+)</) || ctx.match(/alt="([^"]+)"/) || ctx.match(/aria-label="([^"]+)"/);
    const title = titleM ? titleM[1].trim().replace(/\s+/g, ' ') : `mixkit_${id}`;
    results.push({ id, url, title });
  }
  return results;
}

async function run() {
  console.log('=== 1. SCRAPING & DOWNLOADING STUDIO BGM CANDIDATES ===');
  const bgmPages = [
    ['cinematic', 'https://mixkit.co/free-stock-music/cinematic/'],
    ['mystery', 'https://mixkit.co/free-stock-music/tag/mystery/'],
    ['documentary', 'https://mixkit.co/free-stock-music/tag/documentary/'],
    ['ambient', 'https://mixkit.co/free-stock-music/ambient/'],
  ];
  const bgmMap = new Map();
  for (const [tag, url] of bgmPages) {
    const html = await fetchHtml(url);
    const items = scrapeMixkitItems(html, 'music').slice(0, 4);
    items.forEach((it) => {
      if (!bgmMap.has(it.id)) bgmMap.set(it.id, { ...it, tag });
    });
  }
  const bgmList = [...bgmMap.values()].slice(0, 8);
  console.log('Found BGM candidates:', bgmList.map((b) => `${b.id} (${b.tag}: ${b.title})`));
  for (const b of bgmList) {
    const safe = b.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 28);
    await downloadFile(b.url, path.join(bgmDir, `bgm_${b.id}_${b.tag}_${safe}.mp3`));
  }

  console.log('\n=== 2. SCRAPING & DOWNLOADING HD STOCK VIDEO B-ROLL ===');
  const vidCategories = [
    ['jewelry', 'https://mixkit.co/free-stock-video/jewelry/'],
    ['gold', 'https://mixkit.co/free-stock-video/gold/'],
    ['diamond', 'https://mixkit.co/free-stock-video/diamond/'],
    ['ring', 'https://mixkit.co/free-stock-video/ring/'],
    ['clock', 'https://mixkit.co/free-stock-video/clock/'],
    ['castle', 'https://mixkit.co/free-stock-video/castle/'],
    ['candle', 'https://mixkit.co/free-stock-video/candle/'],
    ['perfume', 'https://mixkit.co/free-stock-video/perfume/'],
    ['horse', 'https://mixkit.co/free-stock-video/horse/'],
    ['craft', 'https://mixkit.co/free-stock-video/craftsman/'],
  ];

  const vidMap = new Map();
  for (const [cat, url] of vidCategories) {
    const html = await fetchHtml(url);
    const items = scrapeMixkitItems(html, 'video').slice(0, 3);
    items.forEach((it) => {
      if (!vidMap.has(it.id)) vidMap.set(it.id, { ...it, cat });
    });
  }

  const vidList = [...vidMap.values()];
  console.log(`Found ${vidList.length} unique Mixkit video clips across ${vidCategories.length} themes.`);

  const downloadedVids = [];
  for (const v of vidList) {
    const safe = v.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 26);
    const fname = `vid_${v.cat}_${v.id}_${safe}.mp4`;
    const dest = path.join(vidDir, fname);
    const ok = await downloadFile(v.url, dest);
    if (ok) {
      downloadedVids.push({ fname, dest, ...v });
    }
  }

  console.log(`\n=== 3. EXTRACTING VIDEO QC CONTACT SHEET (${downloadedVids.length} CLIPS) ===`);
  const thumbsDir = path.join(vidDir, 'thumbs');
  fs.mkdirSync(thumbsDir, { recursive: true });
  const thumbPaths = [];
  for (const v of downloadedVids) {
    const th = path.join(thumbsDir, v.fname.replace('.mp4', '.jpg'));
    const r = spawnSync(ffmpegPath, [
      '-y', '-hide_banner', '-loglevel', 'error',
      '-ss', '1.8', '-i', v.dest,
      '-vf', 'scale=360:240:force_original_aspect_ratio=decrease,pad=360:240:(ow-iw)/2:(oh-ih)/2:color=#111115',
      '-frames:v', '1', '-update', '1', th,
    ], { encoding: 'utf8' });
    if (r.status === 0 && fs.existsSync(th)) {
      thumbPaths.push({ fname: v.fname, title: v.title, th });
    }
  }

  // Tile into sheets of 12 (4x3)
  for (let b = 0; b < thumbPaths.length; b += 12) {
    const slice = thumbPaths.slice(b, b + 12);
    const sIdx = Math.floor(b / 12) + 1;
    const inputs = [];
    const filters = [];
    slice.forEach((t, i) => {
      inputs.push('-i', t.th);
      filters.push(`[${i}:v]copy[v${i}]`);
    });
    for (let k = slice.length; k < 12; k++) {
      filters.push(`color=c=#08080a:s=360x240:d=1[v${k}]`);
    }
    const refs = Array.from({ length: 12 }, (_, i) => `[v${i}]`).join('');
    filters.push(`${refs}xstack=inputs=12:layout=0_0|360_0|720_0|1080_0|0_240|360_240|720_240|1080_240|0_480|360_480|720_480|1080_480[out]`);
    const outSheet = `C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/video_broll_qc_${sIdx}.jpg`;
    spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-frames:v', '1', outSheet]);
    console.log(`=== VIDEO QC SHEET ${sIdx}: ${outSheet} ===`);
    slice.forEach((t, i) => console.log(`  R${Math.floor(i / 4) + 1}C${(i % 4) + 1}: ${t.fname} (${t.title})`));
  }
}

run().catch(console.error);
