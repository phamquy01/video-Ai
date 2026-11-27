import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const videoStudioDir = path.resolve(__dirname, '..');
const projectRoot = path.resolve(videoStudioDir, '..');
const audioDir = path.join(projectRoot, 'assets', 'audio');

const pacedMeta = JSON.parse(fs.readFileSync(path.join(videoStudioDir, 'src', 'paced-meta.json'), 'utf8'));
const timeline = JSON.parse(fs.readFileSync(path.join(videoStudioDir, 'src', 'timeline-v3.json'), 'utf8'));

const SR = 44100;

function readWavStereo(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 12, channels = 2, sampleRate = 44100, bits = 16, dataOff = 44, dataSz = buf.length - 44;
  while (pos + 8 <= buf.length) {
    const id = buf.toString('ascii', pos, pos + 4);
    const sz = buf.readUInt32LE(pos + 4);
    if (id === 'fmt ') {
      channels = buf.readUInt16LE(pos + 10);
      sampleRate = buf.readUInt32LE(pos + 12);
      bits = buf.readUInt16LE(pos + 22);
    } else if (id === 'data') {
      dataOff = pos + 8;
      dataSz = sz;
      break;
    }
    pos += 8 + sz + (sz % 2);
  }
  if (sampleRate !== SR || bits !== 16) throw new Error(`Bad WAV ${filePath}`);
  const n = Math.floor(dataSz / (2 * channels));
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const off = dataOff + i * 2 * channels;
    L[i] = buf.readInt16LE(off) / 32768;
    R[i] = channels === 2 ? buf.readInt16LE(off + 2) / 32768 : L[i];
  }
  return { L, R, n };
}

function writeWavStereo(filePath, L, R) {
  const n = L.length;
  const bytes = n * 4;
  const buf = Buffer.alloc(44 + bytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + bytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(bytes, 40);
  for (let i = 0; i < n; i++) {
    const l = Math.max(-0.9999, Math.min(0.9999, L[i]));
    const r = Math.max(-0.9999, Math.min(0.9999, R[i]));
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(filePath, buf);
}

function rmsDb(L, R, t0, t1) {
  const s0 = Math.max(0, Math.floor(t0 * SR));
  const s1 = Math.min(L.length, Math.floor(t1 * SR));
  let sum = 0, pk = 0, count = Math.max(1, s1 - s0);
  for (let i = s0; i < s1; i++) {
    sum += 0.5 * (L[i] * L[i] + R[i] * R[i]);
    const a = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    if (a > pk) pk = a;
  }
  return {
    rmsDb: +(20 * Math.log10(Math.sqrt(sum / count) + 1e-12)).toFixed(2),
    peakDb: +(20 * Math.log10(pk + 1e-12)).toFixed(2),
  };
}

const voiceWavPath = path.join(audioDir, 'voiceover_paced_master.wav');
const outroMp4Path = path.join(projectRoot, 'assets', 'outro', 'signature_outro_real_huyk.mp4');
const bgmMp3Path = path.join(audioDir, 'bgm_v3_cinematic.mp3');

const tmpOutroWav = path.join(audioDir, '_tmp_outro_v3.wav');
const tmpBgmWav = path.join(audioDir, '_tmp_bgm_v3.wav');

spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', '-i', outroMp4Path, '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le', tmpOutroWav], { stdio: 'inherit' });
spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', '-i', bgmMp3Path, '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le', tmpBgmWav], { stdio: 'inherit' });

const voice = readWavStereo(voiceWavPath);
const outroAudio = readWavStereo(tmpOutroWav);
const bgmSrc = readWavStereo(tmpBgmWav);

fs.unlinkSync(tmpOutroWav);
fs.unlinkSync(tmpBgmWav);

const voiceDur = pacedMeta.voiceDurationSec;
const outroStartSec = voiceDur;
const totalDur = pacedMeta.totalFrames / 30;
const totalSamples = Math.round(totalDur * SR);
const bgmEndSamples = Math.min(totalSamples, Math.round(voiceDur * SR));

// Start bgm_184 right at 20.0s where engaging modern rhythm + piano begin cleanly
const bgmOffsetSamples = Math.min(Math.floor(20.0 * SR), Math.max(0, bgmSrc.n - bgmEndSamples));
const bgmL = new Float32Array(totalSamples);
const bgmR = new Float32Array(totalSamples);
const availLen = bgmSrc.n - bgmOffsetSamples;

for (let i = 0; i < bgmEndSamples; i++) {
  const srcIdx = bgmOffsetSamples + (i % availLen);
  bgmL[i] = bgmSrc.L[srcIdx];
  bgmR[i] = bgmSrc.R[srcIdx];
}

// Smooth vocal envelope follower: gently duck -1.8 dB during active speech, bloom +2.2 dB in pauses
let env = 0;
const atk = 1 - Math.exp(-1 / (0.045 * SR));
const rel = 1 - Math.exp(-1 / (0.28 * SR));
for (let i = 0; i < bgmEndSamples && i < voice.n; i++) {
  const vAbs = Math.max(Math.abs(voice.L[i]), Math.abs(voice.R[i]));
  env = vAbs > env ? env + atk * (vAbs - env) : env + rel * (vAbs - env);
  const speechActive = Math.min(1, Math.max(0, (env - 0.015) / 0.10));
  const dynGain = 1.288 - speechActive * 0.475; // +2.2 dB in pauses -> -1.8 dB during speech
  bgmL[i] *= dynGain;
  bgmR[i] *= dynGain;
}

// Shape Beat Drop transitions (subtle anticipation dip + crisp swell)
const beatDrops = timeline.beatDropsSec || [];
for (const bd of beatDrops) {
  const dipStart = Math.max(0, Math.floor((bd - 0.40) * SR));
  const dropSample = Math.min(bgmEndSamples, Math.floor(bd * SR));
  const swellEnd = Math.min(bgmEndSamples, Math.floor((bd + 0.70) * SR));
  for (let i = dipStart; i < dropSample; i++) {
    const t = (i - dipStart) / Math.max(1, dropSample - dipStart);
    const g = 1 - 0.45 * Math.sin(t * Math.PI * 0.5);
    bgmL[i] *= g;
    bgmR[i] *= g;
  }
  for (let i = dropSample; i < swellEnd; i++) {
    const t = (i - dropSample) / Math.max(1, swellEnd - dropSample);
    const g = 1.24 - 0.24 * t;
    bgmL[i] *= g;
    bgmR[i] *= g;
  }
}

// Gentle 0.20s fade-in and strict 4ms Hard Music Stop at outroStartSec
const fadeInN = Math.min(bgmEndSamples, Math.floor(0.20 * SR));
for (let i = 0; i < fadeInN; i++) {
  const g = i / fadeInN;
  bgmL[i] *= g;
  bgmR[i] *= g;
}
const stopTaper = Math.min(bgmEndSamples, Math.floor(0.004 * SR));
for (let i = 0; i < stopTaper; i++) {
  const idx = bgmEndSamples - stopTaper + i;
  const g = 1 - i / stopTaper;
  bgmL[idx] *= g;
  bgmR[idx] *= g;
}

// Calibrate livelier BGM strictly to -15.0 dB below voiceover_paced_master.wav RMS
const vStats = rmsDb(voice.L, voice.R, 0.2, Math.max(1, voiceDur - 0.2));
const rawBgmStats = rmsDb(bgmL, bgmR, 1.0, Math.max(2, voiceDur - 1.0));
const targetBgmDb = vStats.rmsDb - 15.0;
const bgmGain = Math.pow(10, (targetBgmDb - rawBgmStats.rmsDb) / 20);
for (let i = 0; i < bgmEndSamples; i++) {
  bgmL[i] *= bgmGain;
  bgmR[i] *= bgmGain;
}
const duckedStats = rmsDb(bgmL, bgmR, 1.0, Math.max(2, voiceDur - 1.0));
console.log('Voice RMS/Peak:', vStats);
console.log('Livelier v3 BGM RMS/Peak:', duckedStats, '| Delta below voice:', +(vStats.rmsDb - duckedStats.rmsDb).toFixed(2), 'dB');

const mixL = new Float32Array(totalSamples);
const mixR = new Float32Array(totalSamples);

for (let i = 0; i < Math.min(voice.n, bgmEndSamples); i++) {
  mixL[i] += voice.L[i];
  mixR[i] += voice.R[i];
}
for (let i = 0; i < bgmEndSamples; i++) {
  mixL[i] += bgmL[i];
  mixR[i] += bgmR[i];
}

// Minimal subtle SFX scaled at 0.62x (-4.15 dB)
const sfxBank = {};
for (const name of ['pop', 'whoosh', 'alert']) {
  const p = path.join(audioDir, `sfx_${name}.wav`);
  if (fs.existsSync(p)) sfxBank[name] = readWavStereo(p);
}

const SFX_SCALE = 0.62;
let sfxCount = 0;
for (const ev of timeline.sfxEvents || []) {
  const sfx = sfxBank[ev.type];
  if (!sfx) continue;
  const s0 = Math.floor(ev.timeSec * SR);
  for (let j = 0; j < sfx.n && s0 + j < bgmEndSamples; j++) {
    if (s0 + j >= 0) {
      mixL[s0 + j] += sfx.L[j] * SFX_SCALE;
      mixR[s0 + j] += sfx.R[j] * SFX_SCALE;
    }
  }
  sfxCount++;
}

// Splice real Outro audio at outroStartSec
const outroS0 = Math.floor(outroStartSec * SR);
for (let j = 0; j < outroAudio.n && outroS0 + j < totalSamples; j++) {
  mixL[outroS0 + j] += outroAudio.L[j];
  mixR[outroS0 + j] += outroAudio.R[j];
}

// Soft safety limit at -1.5 dBTP
const lim = Math.pow(10, -1.5 / 20);
for (let i = 0; i < totalSamples; i++) {
  if (Math.abs(mixL[i]) > lim) mixL[i] = Math.sign(mixL[i]) * (lim + 0.04 * Math.tanh((Math.abs(mixL[i]) - lim) / 0.1));
  if (Math.abs(mixR[i]) > lim) mixR[i] = Math.sign(mixR[i]) * (lim + 0.04 * Math.tanh((Math.abs(mixR[i]) - lim) / 0.1));
}

const mixOutPath = path.join(audioDir, 'audio_mix_v3.wav');
writeWavStereo(mixOutPath, mixL, mixR);

const volOut = spawnSync(ffmpegPath, ['-hide_banner', '-i', mixOutPath, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' });
console.log(`Mixed ${sfxCount} subtle SFX + Livelier Mixkit #184 BGM + Real HuyK Voice + Real Outro -> ${mixOutPath}`);
console.log(volOut.stderr.split(/\r?\n/).filter((l) => /Duration|mean_volume|max_volume/.test(l)).join('\n'));
