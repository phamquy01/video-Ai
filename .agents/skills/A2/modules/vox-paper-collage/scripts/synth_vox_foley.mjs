#!/usr/bin/env node
/**
 * synth_vox_foley.mjs
 * Pure Node.js procedural 48 kHz Stereo 16-bit WAV newsroom pizzicato bed & tactile
 * paper/print foley synthesizer + optional FFmpeg mixer for `vox-paper-collage`.
 *
 * Usage:
 *   node synth_vox_foley.mjs --out <sfx_dir>
 *   node synth_vox_foley.mjs --out <sfx_dir> --mix --storyboard <json> --voice <audio> --out-mix <wav> [--ffmpeg <path>]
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
        'Usage: node synth_vox_foley.mjs --out <dir> [--mix --storyboard <json> --voice <audio> --out-mix <wav> [--ffmpeg <path>]]',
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

/**
 * Generates 60.0s dry curious investigative marimba/pizzicato 8th-note groove
 * (120 BPM = 0.25s per 8th note, 240 steps exact across 60s, seamless loop).
 */
function generateNewsroomPluckBed() {
  const dur = 60.0;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(707);

  // Curious 16-step marimba pattern (4 chords x 4 bars = 16s? Better: 15s / 2s x 4 = 8s bars -> 120 BPM 16 beats = 8s? No: 120 BPM = 2 beats/sec -> 4 bars = 8.0s -> wait: let's make 1 bar = 2.0s, 15 bars/min = 30 beats? Even cleaner: 128 BPM? No: 120 BPM * 15 bars -> wait 4-bar phrase = 7.5s? At 128 BPM: beat=0.46875s -> 16 beats=7.5s! 8 repeats * 7.5s = 60.0s exact!)
  // Wait let's use 120 BPM 6-second 3-bar phrase OR 10-second 5-chord -> even simpler: 120 BPM 10s = 5/4? No, 120 BPM 4-beat bar = 2.0s, 6-bar = 12.0s * 5 = 60.0s!
  // Let's do a crisp 4-bar phrase where 1 bar = 1.875s (128 BPM), 16th/8th = 0.234375s -> 4 bars = 7.5s * 8 = 60.0s exact!
  const cycleSec = 7.5; // 8 cycles = 60.0s exact
  const eighthSec = cycleSec / 32; // 32 eighth notes in 4 bars of 4/4 at 128 BPM!

  // Investigative D-minor pattern (Dm -> C -> Bb -> A7sus4)
  const melodyFreqs = [
    // Bar 1 (Dm): D4 F4 A4 F4 D4 F4 A4 C5
    293.66, 349.23, 440.0, 349.23, 293.66, 349.23, 440.0, 523.25,
    // Bar 2 (C): C4 E4 G4 E4 C4 E4 G4 A4
    261.63, 329.63, 392.0, 329.63, 261.63, 329.63, 392.0, 440.0,
    // Bar 3 (Bb): Bb3 D4 F4 D4 Bb3 D4 F4 A4
    233.08, 293.66, 349.23, 293.66, 233.08, 293.66, 349.23, 440.0,
    // Bar 4 (Am): A3 C4 E4 G4 E4 C4 E4 G4
    220.0, 261.63, 329.63, 392.0, 329.63, 261.63, 329.63, 392.0,
  ];
  const bassFreqs = [146.83, 130.81, 116.54, 110.0]; // D3, C3, Bb2, A2

  for (let rep = 0; rep < 8; rep += 1) {
    const baseT = rep * cycleSec;

    // 1. Marimba 8th-note plucks
    for (let step = 0; step < 32; step += 1) {
      const f = melodyFreqs[step];
      const tStart = baseT + step * eighthSec;
      const startIdx = Math.floor(tStart * SAMPLE_RATE);
      const pluckLen = Math.floor(0.28 * SAMPLE_RATE);
      const accent = step % 4 === 0 ? 1.0 : step % 2 === 0 ? 0.72 : 0.55;
      const pan = step % 2 === 0 ? -0.18 : 0.18;

      for (let k = 0; k < pluckLen; k += 1) {
        const idx = (startIdx + k) % totalSamples;
        const dt = k / SAMPLE_RATE;
        // Dry woody marimba envelope: fast crisp attack + warm decay
        const env = Math.min(1, dt / 0.003) * Math.exp(-dt * 15);
        const val =
          (Math.sin(2 * Math.PI * f * dt) * 0.75 +
            Math.sin(2 * Math.PI * f * 4 * dt) * 0.14 * Math.exp(-dt * 55)) *
          0.32 *
          accent *
          env;
        L[idx] += val * (1 - pan);
        R[idx] += val * (1 + pan);
      }

      // Soft brushed tick on off-beats (2 & 4)
      if (step % 4 === 2) {
        const brushLen = Math.floor(0.055 * SAMPLE_RATE);
        for (let k = 0; k < brushLen; k += 1) {
          const idx = (startIdx + k) % totalSamples;
          const dt = k / SAMPLE_RATE;
          const nEnv = Math.exp(-dt * 72);
          const tick = rand() * 0.045 * nEnv;
          L[idx] += tick * 0.9;
          R[idx] += tick * 1.1;
        }
      }
    }

    // 2. Pizzicato upright bass quarters (bars 0..3)
    for (let bar = 0; bar < 4; bar += 1) {
      const bf = bassFreqs[bar];
      for (const beatOffset of [0, 2, 5]) {
        const tStart = baseT + (bar * 8 + beatOffset) * eighthSec;
        const startIdx = Math.floor(tStart * SAMPLE_RATE);
        const bLen = Math.floor(0.45 * SAMPLE_RATE);
        for (let k = 0; k < bLen; k += 1) {
          const idx = (startIdx + k) % totalSamples;
          const dt = k / SAMPLE_RATE;
          const env = Math.min(1, dt / 0.006) * Math.exp(-dt * 7.5);
          const bVal =
            (Math.sin(2 * Math.PI * bf * dt) * 0.8 +
              Math.sin(2 * Math.PI * bf * 2 * dt) * 0.25 * Math.exp(-dt * 14)) *
            0.34 *
            env;
          L[idx] += bVal;
          R[idx] += bVal;
        }
      }
    }
  }

  return { L, R, peak: 0.72 };
}

function generatePaperSlide() {
  const dur = 0.42;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(111);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const u = t / dur;
    const env = Math.pow(Math.sin(Math.PI * u), 1.1) * Math.exp(-u * 1.4);
    const n = rand();
    lp = lp * 0.55 + n * 0.45;
    hp = 0.91 * (hp + lp - prev);
    prev = lp;
    const pan = 0.5 - u; // sweeps right to left matching sheet slide!
    const val = hp * env;
    L[i] = val * (1 - pan * 0.45);
    R[i] = val * (1 + pan * 0.45);
  }
  return { L, R, peak: 0.72 };
}

function generateStampThud() {
  const dur = 0.28;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(222);
  let phase = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const f = 46 + 115 * Math.exp(-t * 48);
    phase += (2 * Math.PI * f) / SAMPLE_RATE;
    const thump = Math.sin(phase) * Math.exp(-t * 22);
    const inkSnap = rand() * Math.exp(-t * 140) * 0.45;
    const env = Math.min(1, t / 0.0015) * Math.min(1, (dur - t) / 0.03);
    const val = (thump * 0.85 + inkSnap) * env;
    L[i] = val;
    R[i] = val;
  }
  return { L, R, peak: 0.82 };
}

function generateShutterClick() {
  const dur = 0.11;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(333);
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const c1 = (Math.sin(2 * Math.PI * 1900 * t) * 0.4 + rand() * 0.6) * Math.exp(-t * 190);
    const dt2 = t - 0.026;
    const c2 =
      dt2 >= 0
        ? (Math.sin(2 * Math.PI * 1350 * dt2) * 0.35 + rand() * 0.5) * Math.exp(-dt2 * 165)
        : 0;
    const env = Math.min(1, (dur - t) / 0.015);
    const val = (c1 + c2 * 0.75) * env;
    L[i] = val * 0.97;
    R[i] = val * 1.03;
  }
  return { L, R, peak: 0.75 };
}

function generateMarkerSwipe() {
  const dur = 0.38;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(444);
  let lp = 0;
  let bpPrev = 0;
  let bp = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const u = t / dur;
    const env = Math.pow(Math.sin(Math.PI * u), 0.9);
    lp = lp * 0.48 + rand() * 0.52;
    bp = 0.86 * (bp + lp - bpPrev);
    bpPrev = lp;
    const pan = (u - 0.5) * 0.45;
    const val = bp * env;
    L[i] = val * (1 - pan);
    R[i] = val * (1 + pan);
  }
  return { L, R, peak: 0.68 };
}

function generateCoinClink() {
  const dur = 0.55;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 9.5) * Math.min(1, (dur - t) / 0.05);
    const val =
      (Math.sin(2 * Math.PI * 1760 * t) * 0.55 +
        Math.sin(2 * Math.PI * 2637.02 * t) * 0.35 +
        Math.sin(2 * Math.PI * 4186.01 * t) * 0.14 * Math.exp(-t * 16)) *
      env;
    L[i] = val * 0.94;
    R[i] = val * 1.06;
  }
  return { L, R, peak: 0.74 };
}

function synthesizeAll(outDir) {
  const generators = {
    'newsroom_pluck_bed.wav': generateNewsroomPluckBed,
    'paper_slide.wav': generatePaperSlide,
    'stamp_thud.wav': generateStampThud,
    'shutter_click.wav': generateShutterClick,
    'marker_swipe.wav': generateMarkerSwipe,
    'coin_clink.wav': generateCoinClink,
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

function mixVoxAudio({ ffmpegBin, sfxDir, storyboardPath, voicePath, outMixPath }) {
  const sb = JSON.parse(fs.readFileSync(storyboardPath, 'utf8'));
  const durationSec = sb.meta?.durationSec ?? 55;
  const bedPath = path.join(sfxDir, 'newsroom_pluck_bed.wav');
  const cues = sb.sfxCues ?? [];
  const bgmVolDb = sb.meta?.bgmVolumeDb ?? -21;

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
    const gainDb = typeof cue.volumeDb === 'number' ? cue.volumeDb : -15;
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
  console.log(`Generated ${created.length} Vox foley/BGM WAV files (48kHz stereo PCM) in ${outDir}`);

  if (args.mix) {
    if (!args.storyboard || !args.voice || !args.outMix) {
      console.error('Error: --mix requires --storyboard, --voice, and --out-mix.');
      process.exit(1);
    }
    const ffmpegBin = findFfmpeg(args.ffmpeg);
    mixVoxAudio({
      ffmpegBin,
      sfxDir: outDir,
      storyboardPath: path.resolve(args.storyboard),
      voicePath: path.resolve(args.voice),
      outMixPath: path.resolve(args.outMix),
    });
    console.log(`Mixed Vox audio -> ${path.resolve(args.outMix)}`);
  }
}

main();
