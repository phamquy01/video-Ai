#!/usr/bin/env node
/**
 * prepare-cartier-huyk-and-audio.mjs
 *
 * Slices all 9 lip-synced HuyK speaking takes from staged source.mp4
 * (`crop=1080:980:0:940,pad=1080:1152:0:172:color=0x030305`, `format=yuv420p`, `-an`),
 * and builds the 108.300s 48kHz stereo master mix (`cartier_master_mix.wav`)
 * with NO second BGM (voice already has BGM) + restrained micro-SFX + Hard Music Stop.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const PUBLIC_ROOT = path.join(STUDIO_ROOT, 'public');
const CARTIER_PUBLIC = path.join(PUBLIC_ROOT, 'cartier-a2');
const HUYK_DIR = path.join(CARTIER_PUBLIC, 'huyk');

const FFMPEG = path.join(STUDIO_ROOT, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');
const INSPECT_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch\\inspect';
const SRC_VIDEO = path.join(INSPECT_DIR, 'source.mp4');
const SRC_AUDIO = path.join(INSPECT_DIR, 'source_audio.wav');

fs.mkdirSync(HUYK_DIR, { recursive: true });

function runFfmpeg(args) {
  execFileSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
    stdio: 'inherit',
  });
}

function sliceHuykClips() {
  // Exact clean speaking ranges inside source.mp4 (0.800s shifted -> 108.300s main body)
  const takes = [
    { name: 'huyk_01.mp4', start: 0.800, end: 5.040 },   // tl 0.000 -> 4.240 (127f)
    { name: 'huyk_02.mp4', start: 12.480, end: 16.640 }, // tl 11.680 -> 15.840 (125f)
    { name: 'huyk_03.mp4', start: 27.600, end: 31.600 }, // tl 26.800 -> 30.800 (120f)
    { name: 'huyk_04.mp4', start: 44.600, end: 49.520 }, // tl 43.800 -> 48.720 (148f)
    { name: 'huyk_05.mp4', start: 57.720, end: 63.200 }, // tl 56.920 -> 62.400 (164f)
    { name: 'huyk_06.mp4', start: 67.520, end: 73.760 }, // tl 66.720 -> 72.960 (187f)
    { name: 'huyk_07.mp4', start: 86.200, end: 96.880 }, // tl 85.400 -> 96.080 (320f)
    { name: 'huyk_08.mp4', start: 98.880, end: 102.120 },// tl 98.080 -> 101.320 (97f)
    { name: 'huyk_09.mp4', start: 105.240, end: 109.100 }// tl 104.440 -> 108.300 (116f)
  ];

  for (const t of takes) {
    const outPath = path.join(HUYK_DIR, t.name);
    const vf = [
      `trim=start=${t.start.toFixed(3)}:end=${t.end.toFixed(3)}`,
      'setpts=PTS-STARTPTS',
      'fps=30:round=near',
      'format=yuv420p',
      'crop=1080:980:0:940',
      'pad=1080:1152:0:172:color=0x030305',
      'tpad=stop_mode=clone:stop_duration=0.08',
    ].join(',');

    runFfmpeg([
      '-i',
      SRC_VIDEO,
      '-an',
      '-vf',
      vf,
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '17',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      outPath,
    ]);
    console.log(
      `Sliced ${t.name}: src ${t.start.toFixed(3)}s -> ${t.end.toFixed(3)}s (slot ${(t.end - t.start).toFixed(3)}s + 0.08s tpad)`,
    );
  }
}

function buildMasterAudio() {
  const baseTrimWav = path.join(INSPECT_DIR, 'cartier_base_1083.wav');
  // Trim 0.800 -> 109.100 (108.300s exact), smooth 60ms in & crisp 50ms out before Signature Outro
  runFfmpeg([
    '-i',
    SRC_AUDIO,
    '-af',
    'atrim=start=0.800:end=109.100,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.06,afade=t=out:st=108.25:d=0.05',
    '-ar',
    '48000',
    '-ac',
    '2',
    '-c:a',
    'pcm_s16le',
    baseTrimWav,
  ]);

  const sfxCues = [
    { path: path.join(PUBLIC_ROOT, 'diamond-video/geo-sfx/radar_ping.wav'), timeSec: 31.8, db: -19.5 },
    { path: path.join(PUBLIC_ROOT, 'diamond-video/geo-sfx/radar_ping.wav'), timeSec: 32.8, db: -19.5 },
    { path: path.join(PUBLIC_ROOT, 'diamond-video/geo-sfx/radar_ping.wav'), timeSec: 33.8, db: -19.5 },
    { path: path.join(PUBLIC_ROOT, 'diamond-video/vox-sfx/paper_slide.wav'), timeSec: 51.7, db: -19.5 },
    { path: path.join(PUBLIC_ROOT, 'diamond-video/vox-sfx/paper_slide.wav'), timeSec: 54.25, db: -19.5 },
    { path: path.join(PUBLIC_ROOT, 'diamond-video/vox-sfx/stamp_thud.wav'), timeSec: 54.8, db: -19.0 },
    { path: path.join(PUBLIC_ROOT, 'jade-a2/sfx/heritage/odometer_tick.wav'), timeSec: 72.96, db: -20.0 },
    { path: path.join(PUBLIC_ROOT, 'jade-a2/sfx/heritage/gold_shimmer.wav'), timeSec: 80.7, db: -19.5 },
    { path: path.join(PUBLIC_ROOT, 'jade-a2/sfx/obsidian/node_ping.wav'), timeSec: 89.0, db: -20.5 },
    { path: path.join(PUBLIC_ROOT, 'jade-a2/sfx/obsidian/node_ping.wav'), timeSec: 90.3, db: -20.5 },
    { path: path.join(PUBLIC_ROOT, 'jade-a2/sfx/obsidian/node_ping.wav'), timeSec: 91.6, db: -20.5 },
  ];

  for (const c of sfxCues) {
    if (!fs.existsSync(c.path)) {
      throw new Error(`Missing SFX cue file: ${c.path}`);
    }
  }

  const inputs = ['-i', baseTrimWav];
  const filterParts = ['[0:a]aformat=sample_rates=48000:channel_layouts=stereo[base]'];
  const mixInputs = ['[base]'];

  sfxCues.forEach((cue, idx) => {
    inputs.push('-i', cue.path);
    const delayMs = Math.round(cue.timeSec * 1000);
    const label = `[s${idx}]`;
    filterParts.push(
      `[${idx + 1}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${cue.db}dB,adelay=${delayMs}|${delayMs}${label}`,
    );
    mixInputs.push(label);
  });

  const outMix = path.join(CARTIER_PUBLIC, 'cartier_master_mix.wav');
  filterParts.push(
    `${mixInputs.join('')}amix=inputs=${mixInputs.length}:duration=first:normalize=0,volume=-1.8dB,alimiter=limit=0.89:attack=3:release=50[out]`,
  );

  runFfmpeg([
    ...inputs,
    '-filter_complex',
    filterParts.join(';'),
    '-map',
    '[out]',
    '-t',
    '108.300',
    '-ar',
    '48000',
    '-ac',
    '2',
    '-c:a',
    'pcm_s16le',
    outMix,
  ]);
  console.log(`Built master audio mix: ${outMix}`);
}

sliceHuykClips();
buildMasterAudio();
