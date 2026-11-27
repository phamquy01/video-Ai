import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const videoStudioDir = path.resolve(__dirname, '..');
const projectRoot = path.resolve(videoStudioDir, '..');

const audioDir = path.join(projectRoot, 'assets', 'audio');
const metaPath = path.join(videoStudioDir, 'src', 'audio-meta.json');
const timelinePath = path.join(videoStudioDir, 'src', 'timeline-data.json');

const SR = 44100;

function readWavStereo(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 12;
  let channels = 2;
  let sampleRate = 44100;
  let bitsPerSample = 16;
  let dataOffset = 44;
  let dataSize = buf.length - 44;

  while (pos + 8 <= buf.length) {
    const id = buf.toString('ascii', pos, pos + 4);
    const sz = buf.readUInt32LE(pos + 4);
    if (id === 'fmt ') {
      channels = buf.readUInt16LE(pos + 10);
      sampleRate = buf.readUInt32LE(pos + 12);
      bitsPerSample = buf.readUInt16LE(pos + 22);
    } else if (id === 'data') {
      dataOffset = pos + 8;
      dataSize = sz;
      break;
    }
    pos += 8 + sz + (sz % 2);
  }

  if (sampleRate !== SR || bitsPerSample !== 16) {
    throw new Error(`Unexpected WAV format in ${filePath}: ${sampleRate}Hz ${bitsPerSample}bit`);
  }

  const numFrames = Math.floor(dataSize / (2 * channels));
  const L = new Float32Array(numFrames);
  const R = new Float32Array(numFrames);
  for (let i = 0; i < numFrames; i++) {
    const off = dataOffset + i * 2 * channels;
    const l = buf.readInt16LE(off) / 32768;
    const r = channels === 2 ? buf.readInt16LE(off + 2) / 32768 : l;
    L[i] = l;
    R[i] = r;
  }
  return { L, R, numFrames };
}

function writeWavStereo(filePath, L, R) {
  const n = L.length;
  const dataBytes = n * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // stereo
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);

  for (let i = 0; i < n; i++) {
    const l = Math.max(-0.9999, Math.min(0.9999, L[i]));
    const r = Math.max(-0.9999, Math.min(0.9999, R[i]));
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, buf);
}

function normalizePeak(L, R, targetDb = -13.5) {
  let peak = 1e-9;
  for (let i = 0; i < L.length; i++) {
    const a = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    if (a > peak) peak = a;
  }
  const targetLin = Math.pow(10, targetDb / 20);
  const g = targetLin / peak;
  for (let i = 0; i < L.length; i++) {
    L[i] *= g;
    R[i] *= g;
  }
}

// Deterministic pseudo-random for filtered noise
function createRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return (s / 4294967296) * 2 - 1;
  };
}

// ---------------------------------------------------------------------------
// Synthesize 5 SOP Sound Effects (Peak normalized cleanly to -13.5 dB)
// ---------------------------------------------------------------------------
function makePopSfx() {
  const n = Math.floor(0.14 * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  let phase = 0;
  let phase2 = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = 520 + 980 * (1 - Math.exp(-t / 0.018));
    phase += (2 * Math.PI * freq) / SR;
    phase2 += (2 * Math.PI * (freq * 1.5)) / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.026);
    const val = (Math.sin(phase) * 0.8 + Math.sin(phase2) * 0.2) * env;
    L[i] = val;
    R[i] = val;
  }
  normalizePeak(L, R, -13.2);
  return { L, R };
}

function makeWhooshSfx() {
  const n = Math.floor(0.34 * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rng = createRng(9012);
  let lpL = 0, hpL = 0, prevL = 0;
  let lpR = 0, hpR = 0, prevR = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const u = t / 0.34;
    const env = Math.sin(Math.PI * u) ** 1.6;
    const fc = 280 + 1750 * Math.sin(Math.PI * u);
    const alpha = Math.min(0.65, (2 * Math.PI * fc) / SR);
    const nL = rng();
    const nR = rng();
    lpL += alpha * (nL - lpL);
    hpL = 0.85 * (hpL + lpL - prevL);
    prevL = lpL;
    lpR += alpha * (nR - lpR);
    hpR = 0.85 * (hpR + lpR - prevR);
    prevR = lpR;
    L[i] = (lpL * 0.65 + hpL * 0.35) * env;
    R[i] = (lpR * 0.65 + hpR * 0.35) * env;
  }
  normalizePeak(L, R, -13.8);
  return { L, R };
}

function makeTypewriterSfx() {
  const n = Math.floor(0.56 * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rng = createRng(4411);
  const clickTimes = [0.0, 0.085, 0.17, 0.255, 0.34, 0.43];
  for (let idx = 0; idx < clickTimes.length; idx++) {
    const start = Math.floor(clickTimes[idx] * SR);
    const len = Math.floor(0.032 * SR);
    const fBase = 1550 + (idx % 3) * 180;
    for (let j = 0; j < len && start + j < n; j++) {
      const t = j / SR;
      const env = Math.exp(-t / 0.0055);
      const click = (Math.sin(2 * Math.PI * fBase * t) * 0.55 + Math.sin(2 * Math.PI * 3350 * t) * 0.3 + rng() * 0.25) * env;
      const pan = idx % 2 === 0 ? 0.54 : 0.46;
      L[start + j] += click * pan;
      R[start + j] += click * (1 - pan);
    }
  }
  normalizePeak(L, R, -14.2);
  return { L, R };
}

function makeAlertSfx() {
  const n = Math.floor(0.32 * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const notes = [
    { start: 0.0, freq: 880 },
    { start: 0.085, freq: 1318.51 },
  ];
  for (const note of notes) {
    const s0 = Math.floor(note.start * SR);
    for (let j = 0; s0 + j < n; j++) {
      const t = j / SR;
      const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.075);
      const v = (Math.sin(2 * Math.PI * note.freq * t) * 0.78 + Math.sin(2 * Math.PI * note.freq * 2 * t) * 0.22) * env;
      L[s0 + j] += v;
      R[s0 + j] += v;
    }
  }
  normalizePeak(L, R, -13.2);
  return { L, R };
}

function makeBoingSfx() {
  const n = Math.floor(0.42 * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  let phase = 0;
  let phaseH = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // Classic playful spring-pop: rapid rise from 180Hz to 580Hz + damped 22Hz wobble
    const sweep = 190 + 380 * (1 - Math.exp(-t / 0.032));
    const wobble = Math.sin(2 * Math.PI * 22 * t) * 58 * Math.exp(-t / 0.16);
    const freq = Math.max(90, sweep + wobble);
    phase += (2 * Math.PI * freq) / SR;
    phaseH += (2 * Math.PI * (freq * 2.02)) / SR;
    const env = Math.min(1, t / 0.005) * Math.exp(-t / 0.145);
    const v = (Math.sin(phase) * 0.78 + Math.sin(phaseH) * 0.22) * env;
    L[i] = v;
    R[i] = v;
  }
  normalizePeak(L, R, -12.5);
  return { L, R };
}

// ---------------------------------------------------------------------------
// Synthesize Format B Electronic / Deep-Tech Pulse BGM with Beat Drops
// ---------------------------------------------------------------------------
function makeFormatBBgm(voiceDurationSec, totalDurationSec, beatDropsSec) {
  const nTotal = Math.round(totalDurationSec * SR);
  const nMusicEnd = Math.floor(voiceDurationSec * SR);
  const L = new Float32Array(nTotal);
  const R = new Float32Array(nTotal);

  const BPM = 116;
  const beatSec = 60 / BPM; // 0.51724s
  const sixteenthSec = beatSec / 4;
  const rng = createRng(7711);

  // D minor analytical progression (1 bar = 4 beats = 16 sixteenths)
  const chords = [
    { root: 73.42, pad: [146.83, 220.0, 261.63, 329.63], arp: [293.66, 349.23, 440.0, 659.25] }, // Dm9
    { root: 58.27, pad: [116.54, 174.61, 220.0, 293.66], arp: [233.08, 293.66, 349.23, 523.25] }, // Bbmaj7
    { root: 98.00, pad: [196.0, 233.08, 293.66, 440.0], arp: [196.0, 293.66, 349.23, 440.0] },   // Gm9
    { root: 55.00, pad: [110.0, 164.81, 220.0, 293.66], arp: [220.0, 293.66, 329.63, 440.0] },   // A7sus4
  ];

  // Pre-build 16th-note grid events up to voiceDurationSec
  const totalSixteenths = Math.ceil(voiceDurationSec / sixteenthSec) + 2;

  const isInPreDropGap = (t) =>
    beatDropsSec.some((bd) => t >= bd - 0.62 && t < bd - 0.015);

  const addKick = (tStart, amp = 0.72) => {
    const s0 = Math.floor(tStart * SR);
    const len = Math.floor(0.18 * SR);
    let ph = 0;
    for (let j = 0; j < len && s0 + j < nMusicEnd; j++) {
      const t = j / SR;
      const f = 45 + 78 * Math.exp(-t / 0.022);
      ph += (2 * Math.PI * f) / SR;
      const env = Math.min(1, t / 0.002) * Math.exp(-t / 0.078);
      const v = Math.sin(ph) * env * amp;
      L[s0 + j] += v;
      R[s0 + j] += v;
    }
  };

  const addHat = (tStart, amp = 0.14, pan = 0.54) => {
    const s0 = Math.floor(tStart * SR);
    const len = Math.floor(0.045 * SR);
    let prev = 0;
    for (let j = 0; j < len && s0 + j < nMusicEnd; j++) {
      const t = j / SR;
      const noise = rng();
      const hp = noise - prev * 0.92;
      prev = noise;
      const env = Math.exp(-t / 0.012);
      const v = hp * env * amp;
      L[s0 + j] += v * (1 - pan);
      R[s0 + j] += v * pan;
    }
  };

  const addPluck = (tStart, freq, amp = 0.24, pan = 0.5) => {
    const s0 = Math.floor(tStart * SR);
    const len = Math.floor(0.24 * SR);
    for (let j = 0; j < len && s0 + j < nMusicEnd; j++) {
      const t = j / SR;
      const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.068);
      const v = (Math.sin(2 * Math.PI * freq * t) * 0.78 + Math.sin(4 * Math.PI * freq * t) * 0.22 * Math.exp(-t / 0.025)) * env * amp;
      L[s0 + j] += v * (1 - pan);
      R[s0 + j] += v * pan;
    }
  };

  const addBassPulse = (tStart, freq, dur, amp = 0.42) => {
    const s0 = Math.floor(tStart * SR);
    const len = Math.floor(dur * SR);
    for (let j = 0; j < len && s0 + j < nMusicEnd; j++) {
      const t = j / SR;
      const env = Math.min(1, t / 0.008) * Math.exp(-t / (dur * 0.72));
      const v = (Math.sin(2 * Math.PI * freq * t) * 0.8 + Math.sin(4 * Math.PI * freq * t) * 0.2) * env * amp;
      L[s0 + j] += v;
      R[s0 + j] += v;
    }
  };

  // Pad layer (continuous soft warm analog texture)
  for (let i = 0; i < nMusicEnd; i++) {
    const t = i / SR;
    const barIdx = Math.floor(t / (beatSec * 4)) % chords.length;
    const barPos = (t % (beatSec * 4)) / (beatSec * 4);
    const barEnv = Math.min(1, barPos / 0.06) * Math.min(1, (1 - barPos) / 0.05 + 0.35);
    const chord = chords[barIdx];
    const duck = isInPreDropGap(t) ? 0.35 : 1.0;

    let pL = 0, pR = 0;
    for (let k = 0; k < chord.pad.length; k++) {
      const f = chord.pad[k];
      const detune = (k % 2 === 0 ? 1.0025 : 0.9975);
      pL += Math.sin(2 * Math.PI * f * t) * 0.055;
      pR += Math.sin(2 * Math.PI * (f * detune) * t) * 0.055;
    }
    L[i] += pL * barEnv * duck;
    R[i] += pR * barEnv * duck;
  }

  // Rhythmic percussion, bass pulse & investigative arp
  const bassPattern = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0];
  const arpPattern =  [1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0];

  for (let step = 0; step < totalSixteenths; step++) {
    const t = step * sixteenthSec;
    if (t >= voiceDurationSec - 0.08) break;
    if (isInPreDropGap(t)) continue;

    const stepInBar = step % 16;
    const barIdx = Math.floor(step / 16) % chords.length;
    const chord = chords[barIdx];

    if (stepInBar === 0 || stepInBar === 8 || stepInBar === 14 && barIdx % 2 === 1) {
      addKick(t, stepInBar === 0 ? 0.72 : 0.56);
    }
    if (stepInBar % 4 === 2) {
      addHat(t, 0.13, stepInBar === 2 || stepInBar === 10 ? 0.58 : 0.42);
    }
    if (bassPattern[stepInBar]) {
      addBassPulse(t, chord.root, sixteenthSec * 1.9, 0.44);
    }
    if (arpPattern[stepInBar]) {
      const noteFreq = chord.arp[(step + barIdx) % chord.arp.length];
      const pan = stepInBar % 4 < 2 ? 0.36 : 0.64;
      addPluck(t, noteFreq, 0.21, pan);
    }
  }

  // Explicit Beat Drop impact sub + crisp downbeat hit right on each turning point
  for (const bd of beatDropsSec) {
    if (bd < voiceDurationSec - 0.5) {
      addKick(bd, 0.85);
      addBassPulse(bd, 58.27, 0.45, 0.55);
      addPluck(bd, 440.0, 0.26, 0.5);
    }
  }

  // Fade in first 0.25s gently so Hook voice hits clean, and HARD STOP at voiceDurationSec!
  const fadeInSamples = Math.floor(0.25 * SR);
  for (let i = 0; i < fadeInSamples && i < nMusicEnd; i++) {
    const g = i / fadeInSamples;
    L[i] *= g;
    R[i] *= g;
  }
  const taperSamples = Math.min(nMusicEnd, Math.floor(0.004 * SR));
  for (let i = 0; i < taperSamples; i++) {
    const idx = nMusicEnd - taperSamples + i;
    const g = 1 - i / taperSamples;
    L[idx] *= g;
    R[idx] *= g;
  }
  // Strict zeroing from nMusicEnd through end of Outro
  for (let i = nMusicEnd; i < nTotal; i++) {
    L[i] = 0;
    R[i] = 0;
  }

  return { L, R };
}

function computeRmsDb(L, R, startSec, endSec) {
  const s0 = Math.max(0, Math.floor(startSec * SR));
  const s1 = Math.min(L.length, Math.floor(endSec * SR));
  let sum = 0;
  let peak = 0;
  const n = Math.max(1, s1 - s0);
  for (let i = s0; i < s1; i++) {
    const v = 0.5 * (L[i] * L[i] + R[i] * R[i]);
    sum += v;
    const a = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    if (a > peak) peak = a;
  }
  return {
    rmsDb: +(20 * Math.log10(Math.sqrt(sum / n) + 1e-12)).toFixed(2),
    peakDb: +(20 * Math.log10(peak + 1e-12)).toFixed(2),
  };
}

function run() {
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const timeline = JSON.parse(fs.readFileSync(timelinePath, 'utf8'));

  const voiceWav = path.join(audioDir, 'voiceover_master.wav');
  const voice = readWavStereo(voiceWav);
  const voiceDur = voice.numFrames / SR;
  const totalDur = voiceDur + meta.outroDurationSec;
  const totalSamples = Math.round(totalDur * SR);

  console.log(`Loaded mastered voiceover: ${voiceDur.toFixed(4)}s (${voice.numFrames} samples)`);
  const voiceStats = computeRmsDb(voice.L, voice.R, 0, voiceDur);
  console.log('Voice RMS/Peak:', voiceStats);

  // 1. Generate & save all 5 SOP SFX
  const sfxBank = {
    pop: makePopSfx(),
    whoosh: makeWhooshSfx(),
    typewriter: makeTypewriterSfx(),
    alert: makeAlertSfx(),
    boing: makeBoingSfx(),
  };
  writeWavStereo(path.join(audioDir, 'sfx_pop.wav'), sfxBank.pop.L, sfxBank.pop.R);
  writeWavStereo(path.join(audioDir, 'sfx_whoosh.wav'), sfxBank.whoosh.L, sfxBank.whoosh.R);
  writeWavStereo(path.join(audioDir, 'sfx_typewriter.wav'), sfxBank.typewriter.L, sfxBank.typewriter.R);
  writeWavStereo(path.join(audioDir, 'sfx_alert.wav'), sfxBank.alert.L, sfxBank.alert.R);
  writeWavStereo(path.join(audioDir, 'sfx_boing.wav'), sfxBank.boing.L, sfxBank.boing.R);
  console.log('Saved all 5 SOP SFX WAVs.');

  // 2. Generate Format B Deep-Tech Pulse BGM & calibrate ducking strictly to -20 dB below voice
  const beatDrops = timeline.beatDropsSec || [9.11, 47.1, 102.54];
  const bgm = makeFormatBBgm(voiceDur, totalDur, beatDrops);
  const rawBgmStats = computeRmsDb(bgm.L, bgm.R, 0.5, voiceDur - 0.5);
  const targetBgmRmsDb = voiceStats.rmsDb - 20.0; // -20 dB below voice (SOP -18 to -24 dB)
  const bgmGain = Math.pow(10, (targetBgmRmsDb - rawBgmStats.rmsDb) / 20);
  for (let i = 0; i < bgm.L.length; i++) {
    bgm.L[i] *= bgmGain;
    bgm.R[i] *= bgmGain;
  }
  const duckedBgmStats = computeRmsDb(bgm.L, bgm.R, 0.5, voiceDur - 0.5);
  writeWavStereo(path.join(audioDir, 'bgm_deep_tech_pulse.wav'), bgm.L, bgm.R);
  console.log('BGM ducked RMS/Peak:', duckedBgmStats, '| Delta below voice:', +(voiceStats.rmsDb - duckedBgmStats.rmsDb).toFixed(2), 'dB');

  // 3. Mix Voice + Ducked BGM + Frame-Synced SFX + Outro Boing
  const mixL = new Float32Array(totalSamples);
  const mixR = new Float32Array(totalSamples);

  for (let i = 0; i < voice.numFrames && i < totalSamples; i++) {
    mixL[i] += voice.L[i];
    mixR[i] += voice.R[i];
  }
  for (let i = 0; i < totalSamples && i < bgm.L.length; i++) {
    mixL[i] += bgm.L[i];
    mixR[i] += bgm.R[i];
  }

  const sfxEvents = [
    ...(timeline.sfxEvents || []),
    { timeSec: voiceDur, type: 'boing', label: 'Signature Outro Frame 0 Boing' },
  ];

  let placedSfx = 0;
  for (const ev of sfxEvents) {
    const sfx = sfxBank[ev.type];
    if (!sfx) continue;
    const s0 = Math.floor(ev.timeSec * SR);
    for (let j = 0; j < sfx.L.length && s0 + j < totalSamples; j++) {
      if (s0 + j >= 0) {
        mixL[s0 + j] += sfx.L[j];
        mixR[s0 + j] += sfx.R[j];
      }
    }
    placedSfx++;
  }
  console.log(`Mixed ${placedSfx} SFX events (including frame-0 Outro Boing at ${voiceDur.toFixed(4)}s).`);

  // Gentle soft-clipping guard at -1.2 dBTP (0.87)
  const limit = Math.pow(10, -1.2 / 20);
  for (let i = 0; i < totalSamples; i++) {
    if (Math.abs(mixL[i]) > limit) mixL[i] = Math.sign(mixL[i]) * (limit + 0.05 * Math.tanh((Math.abs(mixL[i]) - limit) / 0.1));
    if (Math.abs(mixR[i]) > limit) mixR[i] = Math.sign(mixR[i]) * (limit + 0.05 * Math.tanh((Math.abs(mixR[i]) - limit) / 0.1));
  }

  const mixPath = path.join(audioDir, 'audio_mix_master.wav');
  writeWavStereo(mixPath, mixL, mixR);

  // 4. Verify outro hard-stop tail silence after Boing decays (voiceDur + 0.55s .. end)
  const outroTailStats = computeRmsDb(mixL, mixR, voiceDur + 0.55, totalDur);
  console.log('Outro post-Boing tail silence:', outroTailStats);

  const volCheck = spawnSync(ffmpegPath, ['-hide_banner', '-i', mixPath, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' });
  const volLines = volCheck.stderr.split(/\r?\n/).filter((l) => /mean_volume|max_volume|Duration/.test(l));
  console.log('FFmpeg mix verification:\n' + volLines.join('\n'));
}

run();
