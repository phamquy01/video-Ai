#!/usr/bin/env node
/**
 * synth_podcast_audio.mjs
 * Pure Node.js 48 kHz Stereo 16-bit WAV minimalist felt-piano & poetic SFX synthesizer
 * plus optional FFmpeg multi-track mixer for `podcast-stacked-typo`.
 *
 * Usage:
 *   node synth_podcast_audio.mjs --out <sfx_dir>
 *   node synth_podcast_audio.mjs --out <sfx_dir> --mix --storyboard <json> --voice <audio> --out-mix <wav> [--ffmpeg <path>]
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
        'Usage: node synth_podcast_audio.mjs --out <dir> [--mix --storyboard <json> --voice <audio> --out-mix <wav> [--ffmpeg <path>]]',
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
 * Generates 60.0s warm minimalist felt-piano chord cycle (Am9 -> Fmaj7 -> Cmaj9 -> G6),
 * seamless loopable with soft damped felt attack and intimate ambient glow.
 */
function generateFeltPianoBed() {
  const dur = 60.0;
  const { totalSamples, L, R } = makeStereoArrays(dur);

  // 4 bars × 3.75s = 15s cycle × 4 repeats = 60.0s exact
  const chords = [
    // Am9 (A2, E3, B3, C4, E4)
    [
      { freq: 110.0, t: 0.0, gain: 0.34, pan: -0.1 },
      { freq: 164.81, t: 0.14, gain: 0.25, pan: 0.08 },
      { freq: 246.94, t: 0.72, gain: 0.22, pan: -0.12 },
      { freq: 261.63, t: 1.48, gain: 0.21, pan: 0.12 },
      { freq: 329.63, t: 2.25, gain: 0.18, pan: -0.05 },
    ],
    // Fmaj7 (F2, C3, E3, A3, C4)
    [
      { freq: 87.31, t: 3.75, gain: 0.36, pan: -0.1 },
      { freq: 130.81, t: 3.9, gain: 0.24, pan: 0.08 },
      { freq: 164.81, t: 4.5, gain: 0.22, pan: -0.08 },
      { freq: 220.0, t: 5.25, gain: 0.21, pan: 0.14 },
      { freq: 261.63, t: 6.0, gain: 0.18, pan: -0.04 },
    ],
    // Cmaj9 (C3, G3, D4, E4, G4)
    [
      { freq: 130.81, t: 7.5, gain: 0.34, pan: -0.08 },
      { freq: 196.0, t: 7.65, gain: 0.24, pan: 0.1 },
      { freq: 293.66, t: 8.25, gain: 0.22, pan: -0.12 },
      { freq: 329.63, t: 9.0, gain: 0.2, pan: 0.1 },
      { freq: 392.0, t: 9.75, gain: 0.16, pan: -0.04 },
    ],
    // G6 (G2, D3, B3, E4, G4)
    [
      { freq: 98.0, t: 11.25, gain: 0.35, pan: -0.1 },
      { freq: 146.83, t: 11.42, gain: 0.24, pan: 0.08 },
      { freq: 246.94, t: 12.02, gain: 0.21, pan: -0.1 },
      { freq: 329.63, t: 12.75, gain: 0.19, pan: 0.12 },
      { freq: 293.66, t: 13.55, gain: 0.17, pan: -0.06 },
    ],
  ];

  // Expand all 4 repeats of the 15s cycle
  const allNotes = [];
  for (let rep = 0; rep < 4; rep += 1) {
    const baseOffset = rep * 15.0;
    for (const chord of chords) {
      for (const n of chord) {
        allNotes.push({ ...n, tStart: baseOffset + n.t });
      }
    }
  }

  for (const n of allNotes) {
    const noteDur = 4.2;
    const startIdx = Math.floor(n.tStart * SAMPLE_RATE);
    const len = Math.floor(noteDur * SAMPLE_RATE);
    const w = 2 * Math.PI * n.freq;
    for (let k = 0; k < len; k += 1) {
      const idx = (startIdx + k) % totalSamples; // wraps seamlessly at 60.0s
      const dt = k / SAMPLE_RATE;
      // Soft felt hammer attack (~24ms) + warm string sustain decay
      const attack = 1 - Math.exp(-dt / 0.024);
      const decay = Math.exp(-dt * 0.92) * Math.min(1, (noteDur - dt) / 0.35);
      // Warm felt harmonic damping: fundamental dominant, gentle 2nd & subtle 3rd
      const tone =
        Math.sin(w * dt) * 0.78 +
        Math.sin(w * 2 * dt) * 0.19 * Math.exp(-dt * 2.2) +
        Math.sin(w * 3 * dt) * 0.04 * Math.exp(-dt * 5.0);
      const sample = tone * n.gain * attack * decay;
      L[idx] += sample * (1 - n.pan);
      R[idx] += sample * (1 + n.pan);
    }
  }

  // Subtle stereo ambient room diffusion delay
  const delayL = Math.round(0.037 * SAMPLE_RATE);
  const delayR = Math.round(0.053 * SAMPLE_RATE);
  const wetL = new Float64Array(totalSamples);
  const wetR = new Float64Array(totalSamples);
  for (let i = 0; i < totalSamples; i += 1) {
    const srcIdxL = (i - delayL + totalSamples) % totalSamples;
    const srcIdxR = (i - delayR + totalSamples) % totalSamples;
    wetL[i] = L[i] * 0.85 + R[srcIdxL] * 0.15;
    wetR[i] = R[i] * 0.85 + L[srcIdxR] * 0.15;
  }

  return { L: wetL, R: wetR, peak: 0.72 };
}

function generateSoftChime() {
  const dur = 1.6;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const tones = [
    { f: 1046.5, delay: 0.0, gain: 0.55, pan: -0.14 }, // C6
    { f: 1567.98, delay: 0.08, gain: 0.38, pan: 0.14 }, // G6
  ];
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    let l = 0;
    let r = 0;
    for (const tone of tones) {
      const dt = t - tone.delay;
      if (dt < 0) continue;
      const env =
        Math.min(1, dt / 0.014) *
        Math.exp(-dt * 2.8) *
        Math.min(1, (dur - t) / 0.08);
      const val =
        (Math.sin(2 * Math.PI * tone.f * dt) * 0.86 +
          Math.sin(2 * Math.PI * tone.f * 2 * dt) * 0.14 * Math.exp(-dt * 6)) *
        tone.gain *
        env;
      l += val * (1 - tone.pan);
      r += val * (1 + tone.pan);
    }
    L[i] = l;
    R[i] = r;
  }
  return { L, R, peak: 0.72 };
}

function generateWarmSwell() {
  const dur = 2.0;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const freqs = [261.63, 392.0, 659.25]; // C4, G4, E5
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const u = t / dur;
    const bell = Math.pow(Math.sin(Math.PI * u), 1.7);
    let valL = 0;
    let valR = 0;
    freqs.forEach((f, idx) => {
      const pan = (idx - 1) * 0.18;
      const s = Math.sin(2 * Math.PI * f * t + idx * 0.4) * (idx === 0 ? 0.45 : 0.28);
      valL += s * (1 - pan);
      valR += s * (1 + pan);
    });
    L[i] = valL * bell;
    R[i] = valR * bell;
  }
  return { L, R, peak: 0.68 };
}

function generateAirShimmer() {
  const dur = 1.2;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(404);
  let lp = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.15) * Math.exp(-t * 2.9) * Math.min(1, (dur - t) / 0.1);
    lp = lp * 0.94 + rand() * 0.06;
    const chime =
      Math.sin(2 * Math.PI * 1567.98 * t) * 0.35 +
      Math.sin(2 * Math.PI * 2349.32 * t) * 0.2;
    const val = (chime + lp * 0.22) * env;
    L[i] = val * 0.95;
    R[i] = val * 1.05;
  }
  return { L, R, peak: 0.68 };
}

function generatePageBreath() {
  const dur = 0.65;
  const { totalSamples, L, R } = makeStereoArrays(dur);
  const rand = deterministicNoise(505);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    const u = t / dur;
    const env = Math.pow(Math.sin(Math.PI * u), 1.4);
    lp = lp * 0.85 + rand() * 0.15;
    hp = 0.96 * (hp + lp - prev);
    prev = lp;
    const val = hp * env;
    L[i] = val * 0.94;
    R[i] = val * 1.04;
  }
  return { L, R, peak: 0.62 };
}

function synthesizeAll(outDir) {
  const generators = {
    'felt_piano_bed.wav': generateFeltPianoBed,
    'soft_chime.wav': generateSoftChime,
    'warm_swell.wav': generateWarmSwell,
    'air_shimmer.wav': generateAirShimmer,
    'page_breath.wav': generatePageBreath,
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

function mixPodcastAudio({ ffmpegBin, sfxDir, storyboardPath, voicePath, outMixPath }) {
  const storyboard = JSON.parse(fs.readFileSync(storyboardPath, 'utf8'));
  const durationSec = storyboard.meta?.durationSec ?? 50;
  const bedPath = path.join(sfxDir, 'felt_piano_bed.wav');
  const cues = storyboard.audioCues ?? [];
  const bgmVolDb = storyboard.meta?.bgmVolumeDb ?? -20;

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
      console.warn(`Skipping missing SFX file for cue: ${cue.sfxId}`);
      return;
    }
    const delayMs = Math.max(0, Math.round(cue.timeSec * 1000));
    const gainDb = typeof cue.volumeDb === 'number' ? cue.volumeDb : -19;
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
  console.log(`Generated ${created.length} podcast audio WAV files (48kHz stereo PCM) in ${outDir}`);

  if (args.mix) {
    if (!args.storyboard || !args.voice || !args.outMix) {
      console.error('Error: --mix requires --storyboard, --voice, and --out-mix.');
      process.exit(1);
    }
    const ffmpegBin = findFfmpeg(args.ffmpeg);
    mixPodcastAudio({
      ffmpegBin,
      sfxDir: outDir,
      storyboardPath: path.resolve(args.storyboard),
      voicePath: path.resolve(args.voice),
      outMixPath: path.resolve(args.outMix),
    });
    console.log(`Mixed podcast audio -> ${path.resolve(args.outMix)}`);
  }
}

main();
