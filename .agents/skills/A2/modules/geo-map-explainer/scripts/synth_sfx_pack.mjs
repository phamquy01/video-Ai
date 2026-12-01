#!/usr/bin/env node
/**
 * synth_sfx_pack.mjs
 * Pure Node.js procedural 48 kHz Stereo 16-bit WAV foley synthesizer + optional FFmpeg mixer
 * for the `geo-map-explainer` Remotion skill. Zero npm dependencies required.
 *
 * Usage:
 *   node synth_sfx_pack.mjs --out <sfx_dir>
 *   node synth_sfx_pack.mjs --out <sfx_dir> --mix --storyboard <json> --voice <wav/mp3> --out-mix <wav> [--ffmpeg <path>]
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
        'Usage: node synth_sfx_pack.mjs --out <dir> [--mix --storyboard <json> --voice <audio> --out-mix <wav> [--ffmpeg <path>]]',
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
  // Linear congruential generator mapped cleanly to [-1, 1]
  let state = seedState >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return (state / 0xffffffff) * 2 - 1;
  };
}

function writeStereoWav(filePath, leftSamples, rightSamples, peakTarget = 0.82) {
  const n = leftSamples.length;
  let maxAbs = 1e-6;
  for (let i = 0; i < n; i += 1) {
    const a = Math.abs(leftSamples[i]);
    const b = Math.abs(rightSamples[i]);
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
  buf.writeUInt32LE(16, 16); // PCM chunk size
  buf.writeUInt16LE(1, 20); // PCM format
  buf.writeUInt16LE(CHANNELS, 22);
  buf.writeUInt32LE(SAMPLE_RATE, 24);
  buf.writeUInt32LE(SAMPLE_RATE * CHANNELS * 2, 28); // Byte rate
  buf.writeUInt16LE(CHANNELS * 2, 32); // Block align
  buf.writeUInt16LE(16, 34); // Bits per sample
  buf.write('data', 36);
  buf.writeUInt32LE(dataByteLength, 40);

  let offset = 44;
  for (let i = 0; i < n; i += 1) {
    const l = Math.max(-1, Math.min(1, leftSamples[i] * scale));
    const r = Math.max(-1, Math.min(1, rightSamples[i] * scale));
    buf.writeInt16LE(Math.round(l * 32767), offset);
    buf.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, buf);
}

function makeStereoArrays(durationSec) {
  const totalSamples = Math.round(durationSec * SAMPLE_RATE);
  return {
    totalSamples,
    L: new Float64Array(totalSamples),
    R: new Float64Array(totalSamples),
  };
}

function generateSubBoom() {
  const { totalSamples, L, R } = makeStereoArrays(1.4);
  let phase1 = 0;
  let phase2 = 0;
  const rand = deterministicNoise(101);
  let lp = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const freq = 30 + 42 * Math.exp(-t * 4.5);
    phase1 += (2 * Math.PI * freq) / SAMPLE_RATE;
    phase2 += (2 * Math.PI * freq * 2) / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.014);
    const decay = Math.exp(-t * 2.8) * Math.min(1, (1.4 - t) / 0.08);
    lp = lp * 0.92 + rand() * 0.08;
    const body =
      Math.sin(phase1) * 0.88 +
      Math.sin(phase2) * 0.22 * Math.exp(-t * 6.0) +
      lp * 0.14 * Math.exp(-t * 14);
    const sample = body * attack * decay;
    L[i] = sample;
    R[i] = sample;
  }
  return { L, R, peak: 0.85 };
}

function generateWhoosh() {
  const dur = 0.85;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(202);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const u = t / dur;
    const bell = Math.pow(Math.sin(Math.PI * u), 1.45);
    const cutoffHz = 220 + 1850 * Math.pow(Math.sin(Math.PI * u), 1.2);
    const alpha = Math.min(0.65, (2 * Math.PI * cutoffHz) / SAMPLE_RATE);
    const n = rand();
    lp = lp + alpha * (n - lp);
    hp = 0.985 * (hp + lp - prev);
    prev = lp;
    const pan = (u - 0.5) * 0.55;
    const core = hp * bell;
    L[i] = core * (1 - pan);
    R[i] = core * (1 + pan);
  }
  return { L, R, peak: 0.72 };
}

function generateCashChime() {
  const dur = 0.9;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const tones = [
    { delay: 0.0, freq: 659.25, gain: 0.45, decay: 4.5, pan: -0.15 }, // E5
    { delay: 0.045, freq: 987.77, gain: 0.42, decay: 4.1, pan: 0.12 }, // B5
    { delay: 0.09, freq: 1479.98, gain: 0.35, decay: 3.6, pan: 0.2 }, // F#6
    { delay: 0.09, freq: 2959.96, gain: 0.12, decay: 8.0, pan: -0.08 },
  ];
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    let l = 0;
    let r = 0;
    for (const tone of tones) {
      const dt = t - tone.delay;
      if (dt < 0) continue;
      const env =
        Math.min(1, dt / 0.005) *
        Math.exp(-dt * tone.decay) *
        Math.min(1, (dur - t) / 0.05);
      const val = Math.sin(2 * Math.PI * tone.freq * dt) * tone.gain * env;
      l += val * (1 - tone.pan);
      r += val * (1 + tone.pan);
    }
    L[i] = l;
    R[i] = r;
  }
  return { L, R, peak: 0.76 };
}

function generateSoftTick() {
  const dur = 0.09;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  let phase = 0;
  const rand = deterministicNoise(303);
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const freq = 520 + 1150 * Math.exp(-t * 75);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.min(1, t / 0.0015) * Math.exp(-t * 58) * Math.min(1, (dur - t) / 0.01);
    const val = (Math.sin(phase) * 0.8 + rand() * 0.15 * Math.exp(-t * 95)) * env;
    L[i] = val * 0.96;
    R[i] = val * 1.0;
  }
  return { L, R, peak: 0.68 };
}

function generatePop() {
  const dur = 0.14;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  let phase = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const freq = 260 + 340 * Math.sin(Math.min(1, t / 0.05) * Math.PI * 0.8);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 28) * Math.min(1, (dur - t) / 0.015);
    const val = (Math.sin(phase) + 0.25 * Math.sin(phase * 2)) * env;
    L[i] = val;
    R[i] = val;
  }
  return { L, R, peak: 0.75 };
}

function generateRadarPing() {
  const dur = 1.1;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const f = 1046.5; // C6 sonar tone
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.006);
    const tail = Math.exp(-t * 3.6) * Math.min(1, (dur - t) / 0.06);
    const val =
      (Math.sin(2 * Math.PI * f * t) * 0.85 +
        Math.sin(2 * Math.PI * f * 2 * t) * 0.18 * Math.exp(-t * 7)) *
      attack *
      tail;
    L[i] = val * 0.94;
    R[i] = val * 1.04;
  }
  return { L, R, peak: 0.75 };
}

function generateFoghornSwell() {
  const dur = 2.2;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const f1 = 73.42; // D2
  const f2 = 110.0; // A2
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.45);
    const release = Math.min(1, (dur - t) / 0.85);
    const env = Math.pow(attack, 1.3) * Math.pow(release, 1.5);
    const brass =
      Math.sin(2 * Math.PI * f1 * t) * 0.55 +
      Math.sin(2 * Math.PI * f1 * 2 * t) * 0.28 +
      Math.sin(2 * Math.PI * f1 * 3 * t) * 0.16 +
      Math.sin(2 * Math.PI * f2 * t) * 0.35 +
      Math.sin(2 * Math.PI * f2 * 2 * t) * 0.14;
    L[i] = brass * env * 0.96;
    R[i] = brass * env * 1.02;
  }
  return { L, R, peak: 0.78 };
}

function generateTensionBed() {
  // Continuous 60s dark documentary ambient synth drone + subtle muffled pulse (D minor)
  const dur = 60.0;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(909);
  let lpNoise = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const fadeEnds = Math.min(1, t / 0.5) * Math.min(1, (dur - t) / 0.5);
    // Subtle 116 BPM muffled 8th-note low pulse
    const beatPeriod = 60 / 116 / 2;
    const beatPos = (t % beatPeriod) / beatPeriod;
    const pulse = 0.65 + 0.35 * Math.exp(-beatPos * 6.5);

    const droneD1 = Math.sin(2 * Math.PI * 73.42 * t) * 0.45;
    const droneA1 = Math.sin(2 * Math.PI * 110.0 * t) * 0.25;
    const padD3 =
      Math.sin(2 * Math.PI * 146.83 * t + 0.2 * Math.sin(t * 0.4)) * 0.16;
    const padF3 =
      Math.sin(2 * Math.PI * 174.61 * t + 0.2 * Math.cos(t * 0.3)) * 0.1;

    lpNoise = lpNoise * 0.992 + rand() * 0.008;
    const slowMod = 0.8 + 0.2 * Math.sin(2 * Math.PI * 0.12 * t);

    const base = (droneD1 + droneA1) * pulse + (padD3 + padF3) * slowMod + lpNoise * 0.18;
    const stereoShift = Math.sin(2 * Math.PI * 146.98 * t) * 0.03;
    L[i] = (base + stereoShift) * fadeEnds;
    R[i] = (base - stereoShift) * fadeEnds;
  }
  return { L, R, peak: 0.65 };
}

function synthesizeAll(outDir) {
  const generators = {
    'sub_boom.wav': generateSubBoom,
    'whoosh.wav': generateWhoosh,
    'cash_chime.wav': generateCashChime,
    'soft_tick.wav': generateSoftTick,
    'pop.wav': generatePop,
    'radar_ping.wav': generateRadarPing,
    'foghorn_swell.wav': generateFoghornSwell,
    'tension_bed.wav': generateTensionBed,
  };
  const created = [];
  for (const [filename, fn] of Object.entries(generators)) {
    const { L, R, peak } = fn();
    const outPath = path.join(outDir, filename);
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

function mixAudioTrack({ ffmpegBin, sfxDir, storyboardPath, voicePath, outMixPath }) {
  const storyboard = JSON.parse(fs.readFileSync(storyboardPath, 'utf8'));
  const durationSec = storyboard.meta?.durationSec ?? 45;
  const bedPath = path.join(sfxDir, 'tension_bed.wav');
  const cues = storyboard.sfxCues ?? [];

  const inputs = ['-i', voicePath, '-stream_loop', '-1', '-t', String(durationSec), '-i', bedPath];
  const filterParts = [
    `[0:a]aresample=${SAMPLE_RATE},aformat=channel_layouts=stereo,volume=1.0[vo]`,
    `[1:a]aresample=${SAMPLE_RATE},aformat=channel_layouts=stereo,volume=-24dB[bed]`,
  ];
  const mixLabels = ['[vo]', '[bed]'];

  let inputIdx = 2;
  cues.forEach((cue, i) => {
    const sfxFile = path.join(sfxDir, `${cue.sfxId}.wav`);
    if (!fs.existsSync(sfxFile)) {
      console.warn(`Skipping missing SFX file for cue: ${cue.sfxId}`);
      return;
    }
    const delayMs = Math.max(0, Math.round(cue.timeSec * 1000));
    const gainDb = typeof cue.volumeDb === 'number' ? cue.volumeDb : -13;
    const label = `[sfx${i}]`;
    inputs.push('-i', sfxFile);
    filterParts.push(
      `[${inputIdx}:a]aresample=${SAMPLE_RATE},aformat=channel_layouts=stereo,adelay=${delayMs}|${delayMs},volume=${gainDb}dB${label}`,
    );
    mixLabels.push(label);
    inputIdx += 1;
  });

  filterParts.push(
    `${mixLabels.join('')}amix=inputs=${mixLabels.length}:duration=first:normalize=0,alimiter=limit=0.90[out]`,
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
  console.log(`Generated ${created.length} SFX WAV files (48kHz stereo PCM) in ${outDir}`);

  if (args.mix) {
    if (!args.storyboard || !args.voice || !args.outMix) {
      console.error('Error: --mix requires --storyboard, --voice, and --out-mix.');
      process.exit(1);
    }
    const ffmpegBin = findFfmpeg(args.ffmpeg);
    mixAudioTrack({
      ffmpegBin,
      sfxDir: outDir,
      storyboardPath: path.resolve(args.storyboard),
      voicePath: path.resolve(args.voice),
      outMixPath: path.resolve(args.outMix),
    });
    console.log(`Mixed audio track -> ${path.resolve(args.outMix)}`);
  }
}

main();
