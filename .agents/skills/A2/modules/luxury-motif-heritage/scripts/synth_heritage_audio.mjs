#!/usr/bin/env node
/**
 * synth_heritage_audio.mjs
 *
 * Pure Node.js 48 kHz 16-bit stereo PCM WAV synthesizer for `luxury-motif-heritage`.
 * Generates 6 acoustic / foley & chamber-music assets cleanly without external dependencies:
 *   - water_drop.wav         (1.35s crystalline droplet sweep + surface ripple tail)
 *   - gold_shimmer.wav       (1.80s shimmering metallic D6-F#6-A6-C#7 harmonic sparkle)
 *   - exposure_flash.wav     (0.65s warm velvet exposure swell + shutter impulse)
 *   - odometer_tick.wav      (0.14s crisp horological mechanical year-roll tick)
 *   - paper_archive.wav      (0.75s archival magazine page slide)
 *   - chamber_strings_bed.wav (configurable duration, default 40s D-minor velvet strings)
 *
 * Optional `--mix` mode merges voiceover + chamber bed (stopping cleanly at copyright slate)
 * + scene-triggered SFX using ffmpeg-static or system ffmpeg.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SAMPLE_RATE = 48000;

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 1) {
    const tok = argv[i];
    if (!tok.startsWith('--')) continue;
    const key = tok.slice(2);
    const next = argv[i + 1];
    if (next !== undefined && !next.startsWith('--')) {
      args[key] = next;
      i += 1;
    } else {
      args[key] = true;
    }
  }
  return args;
}

function writeStereoWav(outPath, left, right, sampleRate = SAMPLE_RATE) {
  const numSamples = left.length;
  const dataBytes = numSamples * 4;
  const buffer = Buffer.alloc(44 + dataBytes);

  buffer.write('RIFF', 0, 4, 'ascii');
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write('WAVE', 8, 4, 'ascii');
  buffer.write('fmt ', 12, 4, 'ascii');
  buffer.writeUInt32LE(16, 16); // PCM header size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(2, 22); // Stereo
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36, 4, 'ascii');
  buffer.writeUInt32LE(dataBytes, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i += 1) {
    const l = Math.max(-0.98, Math.min(0.98, left[i]));
    const r = Math.max(-0.98, Math.min(0.98, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buffer);
}

function pseudoNoise(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return (state / 0xffffffff) * 2 - 1;
  };
}

function genWaterDrop(durationSec = 1.35) {
  const total = Math.floor(durationSec * SAMPLE_RATE);
  const left = new Float32Array(total);
  const right = new Float32Array(total);
  const rand = pseudoNoise(1974);

  let phase1 = 0;
  let phase2 = 0;
  let lpRipple = 0;

  for (let i = 0; i < total; i += 1) {
    const t = i / SAMPLE_RATE;

    // Characteristic upward frequency chirp of an impacting water droplet
    const dropEnv = t < 0.004 ? t / 0.004 : Math.exp(-t * 14.5);
    const freq = 640 + 820 * (1 - Math.exp(-t * 28));
    phase1 += (2 * Math.PI * freq) / SAMPLE_RATE;
    phase2 += (2 * Math.PI * freq * 1.98) / SAMPLE_RATE;

    const droplet =
      (Math.sin(phase1) * 0.72 + Math.sin(phase2) * 0.14) * dropEnv;

    // Soft surface ripple echo tail
    const rippleEnv = t > 0.025 ? Math.exp(-(t - 0.025) * 3.8) * 0.065 : 0;
    lpRipple = lpRipple * 0.93 + rand() * 0.07;

    // Tiny early sub-reflection at 55ms
    const echoEnv = t > 0.055 ? Math.exp(-(t - 0.055) * 18) * 0.2 : 0;
    const echo = echoEnv * Math.sin(2 * Math.PI * 1240 * (t - 0.055));

    left[i] = (droplet * 0.62 + lpRipple * rippleEnv + echo * 0.9) * 0.82;
    right[i] = (droplet * 0.58 + lpRipple * rippleEnv * 1.05 + echo * 1.05) * 0.82;
  }

  return { left, right };
}

function genGoldShimmer(durationSec = 1.8) {
  const total = Math.floor(durationSec * SAMPLE_RATE);
  const left = new Float32Array(total);
  const right = new Float32Array(total);
  // Warm champagne-gold bell partials (D6, F#6, A6, C#7, E7)
  const freqs = [1174.66, 1479.98, 1760.0, 2217.46, 2637.02];

  for (let i = 0; i < total; i += 1) {
    const t = i / SAMPLE_RATE;
    let sumL = 0;
    let sumR = 0;

    for (let k = 0; k < freqs.length; k += 1) {
      const onset = k * 0.045;
      if (t < onset) continue;
      const dt = t - onset;
      const env = Math.min(1, dt / 0.035) * Math.exp(-dt * (2.6 + k * 0.35));
      const amp = 0.22 / (1 + k * 0.45);
      const detune = (k % 2 === 0 ? 1 : -1) * 1.8;
      sumL += Math.sin(2 * Math.PI * (freqs[k] - detune) * dt) * env * amp;
      sumR += Math.sin(2 * Math.PI * (freqs[k] + detune) * dt) * env * amp;
    }

    // Subtle shimmer tremor
    const lfo = 0.85 + 0.15 * Math.sin(2 * Math.PI * 6.5 * t);
    left[i] = sumL * lfo;
    right[i] = sumR * lfo;
  }

  return { left, right };
}

function genExposureFlash(durationSec = 0.65) {
  const total = Math.floor(durationSec * SAMPLE_RATE);
  const left = new Float32Array(total);
  const right = new Float32Array(total);
  const rand = pseudoNoise(2024);

  let lp1 = 0;
  let lp2 = 0;

  for (let i = 0; i < total; i += 1) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.028);
    const decay = Math.exp(-t * 5.2);
    const env = attack * decay;

    lp1 = lp1 * 0.88 + rand() * 0.12;
    lp2 = lp2 * 0.96 + lp1 * 0.04;

    const shutterClick = t < 0.015 ? Math.sin(2 * Math.PI * 185 * t) * Math.exp(-t * 220) * 0.25 : 0;
    left[i] = lp2 * env * 0.65 + shutterClick;
    right[i] = lp2 * env * 0.62 - shutterClick * 0.7;
  }

  return { left, right };
}

function genOdometerTick(durationSec = 0.14) {
  const total = Math.floor(durationSec * SAMPLE_RATE);
  const left = new Float32Array(total);
  const right = new Float32Array(total);
  const rand = pseudoNoise(1975);

  for (let i = 0; i < total; i += 1) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 68);
    const click =
      (Math.sin(2 * Math.PI * 2450 * t) * 0.35 +
        Math.sin(2 * Math.PI * 4100 * t) * 0.18 +
        rand() * 0.16) *
      env;
    left[i] = click * 0.55;
    right[i] = click * 0.52;
  }

  return { left, right };
}

function genPaperArchive(durationSec = 0.75) {
  const total = Math.floor(durationSec * SAMPLE_RATE);
  const left = new Float32Array(total);
  const right = new Float32Array(total);
  const rand = pseudoNoise(7405);

  let hpPrev = 0;
  let bp = 0;

  for (let i = 0; i < total; i += 1) {
    const t = i / SAMPLE_RATE;
    const n = rand();
    const hp = n - hpPrev * 0.94;
    hpPrev = n;
    bp = bp * 0.78 + hp * 0.22;

    const env =
      Math.sin(Math.min(1, t / 0.14) * (Math.PI / 2)) *
      Math.exp(-Math.max(0, t - 0.06) * 4.6);
    left[i] = bp * env * 0.42;
    right[i] = bp * env * 0.36;
  }

  return { left, right };
}

function genChamberStringsBed(durationSec = 40.0) {
  const total = Math.floor(durationSec * SAMPLE_RATE);
  const left = new Float32Array(total);
  const right = new Float32Array(total);

  // Warm neo-classical progression cycling every 16s:
  // Dm9 -> Bbmaj7 -> Gm7 -> A7sus4
  const chords = [
    [146.83, 220.0, 261.63, 329.63, 440.0], // Dm9 (D3 A3 C4 E4 A4)
    [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
    [98.0, 196.0, 233.08, 293.66, 349.23], // Gm7
    [110.0, 164.81, 220.0, 293.66, 329.63], // A7sus4
  ];

  const barSec = 4.0;
  const phasesL = chords[0].map(() => 0);
  const phasesR = chords[0].map(() => 0);
  let lpL = 0;
  let lpR = 0;

  for (let i = 0; i < total; i += 1) {
    const t = i / SAMPLE_RATE;
    const chordIdx = Math.floor(t / barSec) % chords.length;
    const nextIdx = (chordIdx + 1) % chords.length;
    const barPos = (t % barSec) / barSec;

    // Gentle 20% crossfade across bar boundaries for seamless chamber legato
    const blend = barPos > 0.8 ? (barPos - 0.8) / 0.2 : 0;

    let rawL = 0;
    let rawR = 0;

    for (let v = 0; v < 5; v += 1) {
      const f = chords[chordIdx][v] * (1 - blend) + chords[nextIdx][v] * blend;
      const vibrato = 1 + 0.0022 * Math.sin(2 * Math.PI * (4.1 + v * 0.25) * t);
      const detune = 0.0028 * (v % 2 === 0 ? 1 : -1);

      phasesL[v] += (2 * Math.PI * f * vibrato * (1 - detune)) / SAMPLE_RATE;
      phasesR[v] += (2 * Math.PI * f * vibrato * (1 + detune)) / SAMPLE_RATE;

      // Soft warm cello/strings harmonic mix (fundamental + 2nd + trace 3rd)
      const sigL =
        Math.sin(phasesL[v]) * 0.68 +
        Math.sin(phasesL[v] * 2) * 0.2 +
        Math.sin(phasesL[v] * 3) * 0.07;
      const sigR =
        Math.sin(phasesR[v]) * 0.68 +
        Math.sin(phasesR[v] * 2) * 0.2 +
        Math.sin(phasesR[v] * 3) * 0.07;

      const weight = v === 0 ? 0.28 : 0.16;
      rawL += sigL * weight;
      rawR += sigR * weight;
    }

    // One-pole velvet low-pass + breathing dynamics + fade-in/out
    lpL = lpL * 0.94 + rawL * 0.06;
    lpR = lpR * 0.94 + rawR * 0.06;

    const swell = 0.82 + 0.18 * Math.sin(2 * Math.PI * (t / 8.0));
    const fadeIn = Math.min(1, t / 1.2);
    const fadeOut = Math.min(1, Math.max(0, (durationSec - t) / 1.0));
    const gain = 0.34 * swell * fadeIn * fadeOut;

    left[i] = lpL * gain;
    right[i] = lpR * gain;
  }

  return { left, right };
}

function resolveFfmpeg(explicitPath) {
  if (explicitPath && fs.existsSync(explicitPath)) return explicitPath;

  const candidates = [
    path.resolve(process.cwd(), 'node_modules/ffmpeg-static/ffmpeg.exe'),
    path.resolve(process.cwd(), 'video-studio/node_modules/ffmpeg-static/ffmpeg.exe'),
    path.resolve(import.meta.dirname, '../../../../video-studio/node_modules/ffmpeg-static/ffmpeg.exe'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return 'ffmpeg';
}

function runMixPipeline({ outDir, storyboardPath, voicePath, outMixPath, ffmpegArg }) {
  const sb = JSON.parse(fs.readFileSync(storyboardPath, 'utf8'));
  const ffmpegBin = resolveFfmpeg(ffmpegArg);

  // Stop chamber music cleanly when the spoken copyright slate begins
  const disclaimerScene = (sb.scenes || []).find(
    (s) => s.type === 'copyright_disclaimer_slate' && s.muteBgm !== false,
  );
  const bedCutoffSec = disclaimerScene
    ? disclaimerScene.startSec
    : sb.meta.durationSec;

  const fadeOutSec = sb.audio?.bgmFadeOutSec ?? 0.35;
  const bedFadeStart = Math.max(0.5, bedCutoffSec - fadeOutSec);
  const bedVolDb = sb.meta?.bgmVolumeDb ?? -22;

  const inputs = ['-i', voicePath, '-i', path.join(outDir, 'chamber_strings_bed.wav')];
  const filterParts = [
    `[0:a]aresample=${SAMPLE_RATE},aformat=sample_fmts=fltp:channel_layouts=stereo,volume=1.0[voice]`,
    `[1:a]aresample=${SAMPLE_RATE},aformat=sample_fmts=fltp:channel_layouts=stereo,atrim=0:${bedCutoffSec.toFixed(3)},afade=t=out:st=${bedFadeStart.toFixed(3)}:d=${fadeOutSec.toFixed(3)},volume=${bedVolDb}dB[bed]`,
  ];
  const mixLabels = ['[voice]', '[bed]'];

  let inputIdx = 2;
  const pushSfx = (filename, sec, volDb) => {
    const file = path.join(outDir, filename);
    if (!fs.existsSync(file)) return;
    inputs.push('-i', file);
    const delayMs = Math.max(0, Math.round(sec * 1000));
    const lbl = `sfx${inputIdx}`;
    filterParts.push(
      `[${inputIdx}:a]aresample=${SAMPLE_RATE},aformat=sample_fmts=fltp:channel_layouts=stereo,volume=${volDb}dB,adelay=${delayMs}|${delayMs}[${lbl}]`,
    );
    mixLabels.push(`[${lbl}]`);
    inputIdx += 1;
  };

  for (const scene of sb.scenes || []) {
    if (scene.type === 'archival_press_card') {
      pushSfx('paper_archive.wav', scene.startSec, -10);
    } else if (scene.type === 'element_to_gold_morph') {
      pushSfx('water_drop.wav', scene.startSec + 0.18, -8);
      if (typeof scene.morphStartSec === 'number') {
        pushSfx('gold_shimmer.wav', scene.morphStartSec, -9);
      }
    } else if (scene.type === 'framed_era_counter') {
      if (scene.entryFlash !== false) pushSfx('exposure_flash.wav', scene.startSec, -9);
      const steps = 6;
      const rollSpan = scene.rollDurationSec ?? 1.8;
      const rollStart = scene.rollStartSec ?? scene.startSec + 0.15;
      for (let s = 0; s < steps; s += 1) {
        pushSfx('odometer_tick.wav', rollStart + (rollSpan * s) / steps, -12);
      }
    } else if (scene.type === 'encore_hero_lockup' && scene.entryFlash !== false) {
      pushSfx('exposure_flash.wav', scene.startSec, -9);
      pushSfx('gold_shimmer.wav', scene.startSec + 0.25, -11);
    }
  }

  filterParts.push(
    `${mixLabels.join('')}amix=inputs=${mixLabels.length}:duration=longest:normalize=0,alimiter=limit=0.92:attack=5:release=50[outa]`,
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
      '[outa]',
      '-t',
      String(sb.meta.durationSec),
      '-ar',
      String(SAMPLE_RATE),
      '-ac',
      '2',
      '-c:a',
      'pcm_s16le',
      outMixPath,
    ],
    { stdio: 'inherit' },
  );
}

function main() {
  const args = parseArgs(process.argv);
  const outDir = path.resolve(String(args.out || 'public/heritage-sfx'));
  const bedDurationSec = Number(args['bed-duration'] || 40);

  const generators = [
    ['water_drop.wav', genWaterDrop(1.35)],
    ['gold_shimmer.wav', genGoldShimmer(1.8)],
    ['exposure_flash.wav', genExposureFlash(0.65)],
    ['odometer_tick.wav', genOdometerTick(0.14)],
    ['paper_archive.wav', genPaperArchive(0.75)],
    ['chamber_strings_bed.wav', genChamberStringsBed(bedDurationSec)],
  ];

  const created = [];
  for (const [filename, { left, right }] of generators) {
    const filePath = path.join(outDir, filename);
    writeStereoWav(filePath, left, right);
    created.push(`${filename} (${(fs.statSync(filePath).size / 1024).toFixed(1)} KB)`);
  }

  console.log(`SYNTHESIZED ${created.length} x 48kHz stereo WAV files in ${outDir}:`);
  created.forEach((line) => console.log(`  - ${line}`));

  if (args.mix) {
    if (!args.storyboard || !args.voice || !args['out-mix']) {
      console.error('ERROR: --mix requires --storyboard, --voice, and --out-mix.');
      process.exit(1);
    }
    runMixPipeline({
      outDir,
      storyboardPath: path.resolve(String(args.storyboard)),
      voicePath: path.resolve(String(args.voice)),
      outMixPath: path.resolve(String(args['out-mix'])),
      ffmpegArg: args.ffmpeg ? String(args.ffmpeg) : undefined,
    });
    console.log(`MIXED: ${path.resolve(String(args['out-mix']))}`);
  }
}

main();
