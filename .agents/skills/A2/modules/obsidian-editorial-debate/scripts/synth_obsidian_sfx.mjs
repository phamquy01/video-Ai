#!/usr/bin/env node
/**
 * synth_obsidian_sfx.mjs
 * Pure Node.js procedural 48 kHz Stereo 16-bit WAV Apple-Keynote micro-SFX & dark obsidian pad
 * synthesizer + optional FFmpeg mixer for `obsidian-editorial-debate`.
 *
 * Usage:
 *   node synth_obsidian_sfx.mjs --out <sfx_dir>
 *   node synth_obsidian_sfx.mjs --out <sfx_dir> --mix --storyboard <json> --voice <audio> --out-mix <wav> [--ffmpeg <path>]
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const SAMPLE_RATE = 48000;
const CHANNELS = 2;

function parseArgs(argv) {
  const args = {
    out: '',
    mix: false,
    storyboard: '',
    voice: '',
    outMix: '',
    ffmpeg: '',
  };
  for (let i = 2; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === '--out' && argv[i + 1]) {
      args.out = argv[++i];
    } else if (flag === '--mix') {
      args.mix = true;
    } else if (flag === '--storyboard' && argv[i + 1]) {
      args.storyboard = argv[++i];
    } else if (flag === '--voice' && argv[i + 1]) {
      args.voice = argv[++i];
    } else if (flag === '--out-mix' && argv[i + 1]) {
      args.outMix = argv[++i];
    } else if (flag === '--ffmpeg' && argv[i + 1]) {
      args.ffmpeg = argv[++i];
    } else if (flag === '--help' || flag === '-h') {
      console.log(
        'Usage: node synth_obsidian_sfx.mjs --out <dir> [--mix --storyboard <json> --voice <audio> --out-mix <wav> [--ffmpeg <path>]]',
      );
      process.exit(0);
    }
  }
  if (!args.out) {
    console.error('Error: --out is required.');
    process.exit(1);
  }
  return args;
}

function deterministicNoise(seedState) {
  let state = seedState >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return (state / 0xffffffff) * 2 - 1;
  };
}

function makeStereoArrays(durationSec) {
  const totalSamples = Math.round(durationSec * SAMPLE_RATE);
  return {
    totalSamples,
    L: new Float64Array(totalSamples),
    R: new Float64Array(totalSamples),
  };
}

function writeStereoWav(filePath, L, R, peakTarget = 0.8) {
  const n = L.length;
  let maxAbs = 1e-6;
  for (let i = 0; i < n; i += 1) {
    const a = Math.abs(L[i]);
    const b = Math.abs(R[i]);
    if (a > maxAbs) maxAbs = a;
    if (b > maxAbs) maxAbs = b;
  }
  const scale = peakTarget / maxAbs;
  const dataByteLength = n * CHANNELS * 2;
  const buf = Buffer.alloc(44 + dataByteLength);

  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataByteLength, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(CHANNELS, 22);
  buf.writeUInt32LE(SAMPLE_RATE, 24);
  buf.writeUInt32LE(SAMPLE_RATE * CHANNELS * 2, 28);
  buf.writeUInt16LE(CHANNELS * 2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataByteLength, 40);

  let offset = 44;
  for (let i = 0; i < n; i += 1) {
    const l = Math.max(-1, Math.min(1, L[i] * scale));
    const r = Math.max(-1, Math.min(1, R[i] * scale));
    buf.writeInt16LE(Math.round(l * 32767), offset);
    buf.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, buf);
}

function generateSilkyWhoosh() {
  const dur = 0.36;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(808);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const u = t / dur;
    const bell = Math.pow(Math.sin(Math.PI * u), 1.6);
    const cutoffHz = 360 + 2400 * Math.pow(Math.sin(Math.PI * u), 1.3);
    const alpha = Math.min(0.7, (2 * Math.PI * cutoffHz) / SAMPLE_RATE);
    const n = rand();
    lp = lp + alpha * (n - lp);
    hp = 0.98 * (hp + lp - prev);
    prev = lp;
    const pan = (u - 0.5) * 0.4;
    const val = hp * bell;
    L[i] = val * (1 - pan);
    R[i] = val * (1 + pan);
  }
  return { L, R, peak: 0.72 };
}

function generateGlassTick() {
  const dur = 0.08;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  let phase = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const freq = 980 + 1220 * Math.exp(-t * 95);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.min(1, t / 0.0015) * Math.exp(-t * 68) * Math.min(1, (dur - t) / 0.01);
    const val = (Math.sin(phase) * 0.78 + Math.sin(phase * 2.1) * 0.22) * env;
    L[i] = val;
    R[i] = val;
  }
  return { L, R, peak: 0.7 };
}

function generateNodePing() {
  const dur = 0.65;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const f = 880.0; // A5 pure crystal tone
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 6.4) * Math.min(1, (dur - t) / 0.05);
    const val =
      (Math.sin(2 * Math.PI * f * t) * 0.85 +
        Math.sin(2 * Math.PI * f * 2 * t) * 0.15 * Math.exp(-t * 10)) *
      env;
    L[i] = val * 0.96;
    R[i] = val * 1.04;
  }
  return { L, R, peak: 0.72 };
}

function generateDeepPulse() {
  const dur = 0.95;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  let phase = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const freq = 34 + 44 * Math.exp(-t * 5.2);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.min(1, t / 0.018) * Math.exp(-t * 3.8) * Math.min(1, (dur - t) / 0.08);
    const val = (Math.sin(phase) * 0.88 + Math.sin(phase * 2) * 0.14 * Math.exp(-t * 7)) * env;
    L[i] = val;
    R[i] = val;
  }
  return { L, R, peak: 0.82 };
}

/**
 * Generates 60.0s ultra-subtle matte studio obsidian ambient pad (Cm9),
 * designed for clean -28 dB backing beneath debate narration.
 */
function generateObsidianBed() {
  const dur = 60.0;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  // Frequencies whose integer cycle multiples divide 60s smoothly
  const freqs = [
    { f: 65.4, gain: 0.42, pan: 0.0 },   // C2 root
    { f: 130.8, gain: 0.25, pan: -0.1 }, // C3
    { f: 155.55, gain: 0.18, pan: 0.12 }, // Eb3
    { f: 196.0, gain: 0.2, pan: -0.08 },  // G3
    { f: 293.65, gain: 0.12, pan: 0.1 },  // D4
  ];
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const slowBreath = 0.72 + 0.28 * Math.sin(2 * Math.PI * (2 / dur) * t);
    const endFade = Math.min(1, t / 0.4) * Math.min(1, (dur - t) / 0.4);
    let l = 0;
    let r = 0;
    for (let k = 0; k < freqs.length; k += 1) {
      const note = freqs[k];
      const mod = 0.85 + 0.15 * Math.sin(2 * Math.PI * ((k + 1) / dur) * t);
      const val = Math.sin(2 * Math.PI * note.f * t) * note.gain * mod;
      l += val * (1 - note.pan);
      r += val * (1 + note.pan);
    }
    L[i] = l * slowBreath * endFade;
    R[i] = r * slowBreath * endFade;
  }
  return { L, R, peak: 0.65 };
}

function synthesizeAll(outDir) {
  const generators = {
    'silky_whoosh.wav': generateSilkyWhoosh,
    'glass_tick.wav': generateGlassTick,
    'node_ping.wav': generateNodePing,
    'deep_pulse.wav': generateDeepPulse,
    'obsidian_bed.wav': generateObsidianBed,
  };
  const created = [];
  for (const [name, fn] of Object.entries(generators)) {
    const { L, R, peak } = fn();
    const outPath = path.join(outDir, name);
    writeStereoWav(outPath, L, R, peak);
    created.push(outPath);
  }
  return created;
}

function findFfmpeg(explicitPath) {
  if (explicitPath && fs.existsSync(explicitPath)) return explicitPath;
  const candidates = [
    path.resolve(process.cwd(), 'video-studio/node_modules/ffmpeg-static/ffmpeg.exe'),
    path.resolve(process.cwd(), 'node_modules/ffmpeg-static/ffmpeg.exe'),
    path.resolve(process.cwd(), 'video-studio/node_modules/ffmpeg-static/ffmpeg'),
    path.resolve(process.cwd(), 'node_modules/ffmpeg-static/ffmpeg'),
    'ffmpeg',
  ];
  for (const c of candidates) {
    if (c === 'ffmpeg' || fs.existsSync(c)) return c;
  }
  return 'ffmpeg';
}

function mixObsidianAudio({ ffmpegBin, sfxDir, storyboardPath, voicePath, outMixPath }) {
  const sb = JSON.parse(fs.readFileSync(storyboardPath, 'utf8'));
  const durationSec = sb.meta?.durationSec ?? 60;
  const bedPath = path.join(sfxDir, 'obsidian_bed.wav');
  const cues = sb.sfxCues ?? [];
  const bgmVolDb = sb.meta?.bgmVolumeDb ?? -28;

  const inputs = ['-i', voicePath, '-stream_loop', '-1', '-t', String(durationSec), '-i', bedPath];
  const filterParts = [
    `[0:a]aresample=${SAMPLE_RATE},aformat=channel_layouts=stereo,volume=1.0[vo]`,
    `[1:a]aresample=${SAMPLE_RATE},aformat=channel_layouts=stereo,volume=${bgmVolDb}dB[bed]`,
  ];
  const mixLabels = ['[vo]', '[bed]'];

  let inputIdx = 2;
  cues.forEach((cue, i) => {
    const sfxFile = path.join(sfxDir, `${cue.sfxId}.wav`);
    if (!fs.existsSync(sfxFile)) {
      console.warn(`Skipping missing SFX file: ${cue.sfxId}`);
      return;
    }
    const delayMs = Math.max(0, Math.round(cue.timeSec * 1000));
    const gainDb = typeof cue.volumeDb === 'number' ? cue.volumeDb : -16;
    const label = `[sfx${i}]`;
    inputs.push('-i', sfxFile);
    filterParts.push(
      `[${inputIdx}:a]aresample=${SAMPLE_RATE},aformat=channel_layouts=stereo,adelay=${delayMs}|${delayMs},volume=${gainDb}dB${label}`,
    );
    mixLabels.push(label);
    inputIdx += 1;
  });

  filterParts.push(
    `${mixLabels.join('')}amix=inputs=${mixLabels.length}:duration=first:normalize=0,alimiter=limit=0.89[out]`,
  );

  fs.mkdirSync(path.dirname(outMixPath), { recursive: true });
  execFileSync(
    ffmpegBin,
    [
      '-y',
      ...inputs,
      '-filter_complex',
      filterParts.join(';'),
      '-map',
      '[out]',
      '-t',
      String(durationSec),
      '-acodec',
      'pcm_s16le',
      '-ar',
      String(SAMPLE_RATE),
      outMixPath,
    ],
    { stdio: 'inherit' },
  );
}

function main() {
  const args = parseArgs(process.argv);
  const outDir = path.resolve(args.out);
  const created = synthesizeAll(outDir);
  console.log(`Generated ${created.length} Obsidian Keynote WAV files (48kHz stereo PCM) in ${outDir}`);

  if (args.mix) {
    if (!args.storyboard || !args.voice || !args.outMix) {
      console.error('Error: --mix requires --storyboard, --voice, and --out-mix.');
      process.exit(1);
    }
    const ffmpegBin = findFfmpeg(args.ffmpeg);
    mixObsidianAudio({
      ffmpegBin,
      sfxDir: outDir,
      storyboardPath: path.resolve(args.storyboard),
      voicePath: path.resolve(args.voice),
      outMixPath: path.resolve(args.outMix),
    });
    console.log(`Mixed Obsidian debate audio -> ${path.resolve(args.outMix)}`);
  }
}

main();
