#!/usr/bin/env node
/**
 * prepare-diamond-assets.mjs
 * Stages all verified local audio/video assets, synthesizes subtle foley packs
 * via our Workspace Skills, fetches ESRI satellite tiles + Natural Earth GeoJSON
 * polygons for Act 2, and prepares archival cutout photos for Act 3.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_ROOT, '..');
const PUBLIC_ROOT = path.join(STUDIO_ROOT, 'public');
const DIAMOND_PUBLIC = path.join(PUBLIC_ROOT, 'diamond-video');
const SKILLS_ROOT = path.join(WORKSPACE_ROOT, '.agents', 'skills', 'A2', 'modules');

const FFMPEG = path.join(STUDIO_ROOT, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');
const SRC_VOICE_MP3 =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\0b33684c-359f-480f-88c3-4332ffba3197\\.user_uploaded\\uploaded_media_1796012076297.mp3';
const SRC_HUYK_1130_MP4 =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\0b33684c-359f-480f-88c3-4332ffba3197\\.user_uploaded\\media_1796011898472_e9f71954.mp4';

const ACT2_GEO_STORYBOARD = {
  meta: {
    title: 'Kim Cuong Act 2 — Geo Map',
    width: 1080,
    height: 1920,
    fps: 30,
    durationSec: 16.8,
    tileBasePath: 'diamond-video/geo-assets/tiles',
    sfxBasePath: 'diamond-video/geo-sfx',
  },
  cameraKeyframes: [
    { timeSec: 0.0, lon: 78.5, lat: 20.5, zoom: 3.6, easing: 'easeInOut' },
    { timeSec: 2.2, lon: 78.9, lat: 18.5, zoom: 4.6, easing: 'easeInOut' },
    { timeSec: 4.8, lon: -48.0, lat: -14.5, zoom: 3.8, easing: 'easeInOut' },
    { timeSec: 6.7, lon: -51.9, lat: -15.0, zoom: 4.3, easing: 'easeInOut' },
    { timeSec: 11.2, lon: -10.0, lat: -18.0, zoom: 2.5, easing: 'easeInOut' },
    { timeSec: 13.2, lon: 24.76, lat: -28.74, zoom: 5.4, easing: 'easeInOut' },
    { timeSec: 16.8, lon: 24.76, lat: -28.74, zoom: 6.2, easing: 'easeInOut' },
  ],
  polygons: [
    {
      id: 'poly-india',
      isoA3: 'IND',
      startSec: 0.2,
      endSec: 6.5,
      color: '#FACC15',
      strokeColor: '#FFFFFF',
      fillOpacity: 0.34,
      strokeWidth: 2.5,
    },
    {
      id: 'poly-brazil',
      isoA3: 'BRA',
      startSec: 3.6,
      endSec: 11.2,
      color: '#38BDF8',
      strokeColor: '#E0F2FE',
      fillOpacity: 0.34,
      strokeWidth: 2.5,
    },
    {
      id: 'poly-south-africa',
      isoA3: 'ZAF',
      startSec: 11.5,
      endSec: 16.8,
      color: '#FACC15',
      strokeColor: '#FFFFFF',
      fillOpacity: 0.34,
      strokeWidth: 2.5,
      morphToColor: '#EF4444',
      morphStartSec: 13.5,
      morphEndSec: 15.5,
    },
  ],
};

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyIfMissingOrNewer(src, dst) {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required source asset: ${src}`);
  }
  ensureDir(path.dirname(dst));
  const need =
    !fs.existsSync(dst) ||
    fs.statSync(dst).size !== fs.statSync(src).size;
  if (need) {
    fs.copyFileSync(src, dst);
    console.log(`Copied -> ${dst}`);
  } else {
    console.log(`Up-to-date -> ${dst}`);
  }
}

async function fetchWikimediaThumb(searchQuery, outFilePath) {
  if (fs.existsSync(outFilePath) && fs.statSync(outFilePath).size > 4000) {
    console.log(`Cached archival photo -> ${outFilePath}`);
    return true;
  }
  const apiUrl =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrnamespace: '6',
      gsrsearch: `${searchQuery} filetype:bitmap`,
      gsrlimit: '5',
      prop: 'imageinfo',
      iiprop: 'url|mime',
      iiurlwidth: '900',
      format: 'json',
    }).toString();

  try {
    const res = await fetch(apiUrl, {
      headers: { 'User-Agent': 'HuyKVideoStudio/1.0 (contact@vienchibao.local)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const pages = Object.values(data?.query?.pages ?? {});
    for (const pg of pages) {
      const info = pg?.imageinfo?.[0];
      const imgUrl = info?.thumburl || info?.url;
      if (!imgUrl) continue;
      const imgRes = await fetch(imgUrl, {
        headers: { 'User-Agent': 'HuyKVideoStudio/1.0 (contact@vienchibao.local)' },
      });
      if (!imgRes.ok) continue;
      const buf = Buffer.from(await imgRes.arrayBuffer());
      if (buf.length > 5000) {
        ensureDir(path.dirname(outFilePath));
        fs.writeFileSync(outFilePath, buf);
        console.log(`Downloaded Wikimedia photo -> ${outFilePath} (${buf.length} bytes)`);
        return true;
      }
    }
  } catch (err) {
    console.warn(`Wikimedia search fallback triggered for "${searchQuery}": ${err.message}`);
  }
  return false;
}

function makeFallbackCrop(srcMedia, outJpg, ssSec = 0.5) {
  ensureDir(path.dirname(outJpg));
  const isVideo = srcMedia.endsWith('.mp4');
  const args = isVideo
    ? ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(ssSec), '-i', srcMedia, '-frames:v', '1', '-vf', 'scale=800:-1', outJpg]
    : ['-hide_banner', '-loglevel', 'error', '-y', '-i', srcMedia, '-vf', 'scale=800:-1', outJpg];
  execFileSync(FFMPEG, args, { stdio: 'inherit' });
  console.log(`Generated local fallback still -> ${outJpg}`);
}

async function main() {
  ensureDir(DIAMOND_PUBLIC);

  // 1. Limit & convert voiceover MP3 cleanly to 48kHz stereo WAV capped at 72.70s
  const voiceWav = path.join(DIAMOND_PUBLIC, 'voice_master_48k.wav');
  execFileSync(
    FFMPEG,
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-i',
      SRC_VOICE_MP3,
      '-t',
      '72.70',
      '-af',
      'aresample=48000,aformat=channel_layouts=stereo,alimiter=limit=0.89',
      '-acodec',
      'pcm_s16le',
      voiceWav,
    ],
    { stdio: 'inherit' },
  );
  console.log(`Mastered voice -> ${voiceWav}`);

  // 2. Copy HuyK 1130(4).mp4 + verify local Outro & diamond B-roll MP4s in public/
  copyIfMissingOrNewer(
    SRC_HUYK_1130_MP4,
    path.join(DIAMOND_PUBLIC, 'huyk_closing_1130.mp4'),
  );
  copyIfMissingOrNewer(
    path.join(WORKSPACE_ROOT, 'assets', 'outro', 'signature_outro_real_huyk.mp4'),
    path.join(PUBLIC_ROOT, 'outro', 'signature_outro_real_huyk.mp4'),
  );
  for (const broll of [
    'vid_08_sparkle_diamond.mp4',
    'vid_09_prism_crystal.mp4',
    'vid_16_diamond_facets.mp4',
    'vid_18_luxury_necklaces.mp4',
  ]) {
    copyIfMissingOrNewer(
      path.join(WORKSPACE_ROOT, 'assets', 'b-roll', broll),
      path.join(PUBLIC_ROOT, 'b-roll', broll),
    );
  }

  // 3. Generate subtle transition SFX packs from all 3 foley generators
  execFileSync(
    process.execPath,
    [
      path.join(SKILLS_ROOT, 'geo-map-explainer', 'scripts', 'synth_sfx_pack.mjs'),
      '--out',
      path.join(DIAMOND_PUBLIC, 'geo-sfx'),
    ],
    { stdio: 'inherit' },
  );
  execFileSync(
    process.execPath,
    [
      path.join(SKILLS_ROOT, 'vox-paper-collage', 'scripts', 'synth_vox_foley.mjs'),
      '--out',
      path.join(DIAMOND_PUBLIC, 'vox-sfx'),
    ],
    { stdio: 'inherit' },
  );
  execFileSync(
    process.execPath,
    [
      path.join(SKILLS_ROOT, 'obsidian-editorial-debate', 'scripts', 'synth_obsidian_sfx.mjs'),
      '--out',
      path.join(DIAMOND_PUBLIC, 'obsidian-sfx'),
    ],
    { stdio: 'inherit' },
  );

  // 4. Write Act 2 geo storyboard and fetch ESRI tiles + Natural Earth IND/BRA/ZAF polygons
  const act2Path = path.join(DIAMOND_PUBLIC, 'act2-geo-storyboard.json');
  fs.writeFileSync(act2Path, JSON.stringify(ACT2_GEO_STORYBOARD, null, 2), 'utf8');
  const geoAssetsOut = path.join(DIAMOND_PUBLIC, 'geo-assets');
  execFileSync(
    process.execPath,
    [
      path.join(SKILLS_ROOT, 'geo-map-explainer', 'scripts', 'fetch_map_assets.mjs'),
      '--storyboard',
      act2Path,
      '--out',
      geoAssetsOut,
    ],
    { stdio: 'inherit' },
  );
  copyIfMissingOrNewer(
    path.join(geoAssetsOut, 'polygons.json'),
    path.join(STUDIO_ROOT, 'src', 'diamond-truth', 'diamond-polygons.json'),
  );

  // 5. Fetch 3 archival editorial photos (with clean local fallback if offline)
  const voxCuts = path.join(DIAMOND_PUBLIC, 'vox-cuts');
  const ok1 = await fetchWikimediaThumb(
    'Kimberley Big Hole diamond mine historical',
    path.join(voxCuts, 'kimberley_mine.jpg'),
  );
  if (!ok1) {
    makeFallbackCrop(
      path.join(WORKSPACE_ROOT, 'assets', 'b-roll', 'vid_17_royal_fortress.mp4'),
      path.join(voxCuts, 'kimberley_mine.jpg'),
      1.0,
    );
  }

  const ok2 = await fetchWikimediaThumb(
    'Rough uncut diamonds sorting',
    path.join(voxCuts, 'diamond_vault.jpg'),
  );
  if (!ok2) {
    makeFallbackCrop(
      path.join(WORKSPACE_ROOT, 'assets', 'b-roll', 'vid_08_sparkle_diamond.mp4'),
      path.join(voxCuts, 'diamond_vault.jpg'),
      1.0,
    );
  }

  const ok3 = await fetchWikimediaThumb(
    'Diamond solitaire engagement ring',
    path.join(voxCuts, 'vintage_romance_ring.jpg'),
  );
  if (!ok3) {
    makeFallbackCrop(
      path.join(WORKSPACE_ROOT, 'assets', 'b-roll', '01_hook_noble_ring_closed.png'),
      path.join(voxCuts, 'vintage_romance_ring.jpg'),
    );
  }

  console.log('ALL_DIAMOND_ASSETS_READY');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
