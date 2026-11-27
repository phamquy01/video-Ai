import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';
import ffprobeStatic from 'ffprobe-static';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const videoStudioDir = path.resolve(__dirname, '..');
const projectRoot = path.resolve(videoStudioDir, '..');

const rawVideoPath = path.join(projectRoot, 'assets', 'b-roll', 'huyk_talking_raw.mp4.mp4');
const outroVideoPath = path.join(projectRoot, 'assets', 'outro', 'signature_outro_real_huyk.mp4');
const pacedVideoOnlyPath = path.join(projectRoot, 'assets', 'b-roll', 'huyk_paced_video_only.mp4');
const pacedAudioWavPath = path.join(projectRoot, 'assets', 'audio', 'voiceover_paced_master.wav');
const pacedAudioPreviewPath = path.join(projectRoot, 'assets', 'audio', 'voiceover_paced_preview.mp3');
const pacedMasterPath = path.join(projectRoot, 'assets', 'b-roll', 'huyk_paced_master.mp4');
const pacedMetaOutPath = path.join(videoStudioDir, 'src', 'paced-meta.json');

const SPEED = 1.12;
const SR = 44100;
const CUSHION_EACH_SIDE = 0.045; // 0.09s natural breath cushion between clauses
const MIN_SILENCE_DUR = 0.16;
const CROSSFADE_SEC = 0.015; // 15ms equal-power splice crossfade -> zero audio clicks

function runSpawn(bin, args) {
  const res = spawnSync(bin, args, {
    encoding: 'utf8',
    maxBuffer: 50 * 1024 * 1024,
  });
  if (res.error) throw res.error;
  if (res.status !== 0) {
    throw new Error(`${bin} failed (${res.status}):\n${res.stderr}`);
  }
  return { stdout: res.stdout || '', stderr: res.stderr || '' };
}

function probe(file) {
  const out = runSpawn(ffprobeStatic.path, [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    file,
  ]).stdout;
  return JSON.parse(out);
}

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
  if (sampleRate !== SR || bits !== 16) throw new Error(`Bad WAV: ${sampleRate} ${bits}`);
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

console.log('1. Probing raw video:', rawVideoPath);
const rawInfo = probe(rawVideoPath);
const rawDur = parseFloat(rawInfo.format.duration);
console.log('Raw duration:', rawDur.toFixed(4) + 's');

console.log(`2. Detecting pauses >= ${MIN_SILENCE_DUR}s (noise=-34dB)...`);
const silRes = runSpawn(ffmpegPath, [
  '-hide_banner',
  '-i', rawVideoPath,
  '-af', `silencedetect=noise=-34dB:d=${MIN_SILENCE_DUR}`,
  '-f', 'null',
  '-',
]);

const silences = [];
let st = null;
for (const line of silRes.stderr.split(/\r?\n/)) {
  const m1 = line.match(/silence_start:\s*([0-9.]+)/);
  if (m1) st = parseFloat(m1[1]);
  const m2 = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
  if (m2 && st !== null) {
    silences.push({ start: st, end: parseFloat(m2[1]), dur: parseFloat(m2[2]) });
    st = null;
  }
}
if (st !== null) {
  silences.push({ start: st, end: rawDur, dur: Math.max(0, rawDur - st) });
}

// Build kept speech intervals (in original video seconds)
const keepIntervals = [];
let cursor = 0;

if (silences.length > 0 && silences[0].start <= 0.04) {
  cursor = Math.max(0, silences[0].end - 0.02);
  silences.shift();
}

for (const s of silences) {
  const isTrailing = s.end >= rawDur - 0.06;
  const endKeep = Math.min(rawDur, s.start + (isTrailing ? 0.10 : CUSHION_EACH_SIDE));
  if (endKeep > cursor + 0.04) {
    keepIntervals.push({ origStart: +cursor.toFixed(4), origEnd: +endKeep.toFixed(4) });
  }
  if (isTrailing) {
    cursor = rawDur;
    break;
  }
  cursor = Math.max(endKeep, s.end - CUSHION_EACH_SIDE);
}
if (cursor < rawDur - 0.05) {
  keepIntervals.push({ origStart: +cursor.toFixed(4), origEnd: +rawDur.toFixed(4) });
}

// Merge tiny overlaps or near-adjacent gaps (<0.03s) so we never have sub-frame edits
const edl = [];
for (const seg of keepIntervals) {
  if (edl.length > 0 && seg.origStart - edl[edl.length - 1].origEnd < 0.03) {
    edl[edl.length - 1].origEnd = seg.origEnd;
  } else {
    edl.push({ ...seg });
  }
}

// Compute exact paced timeline mapping
let pacedCursor = 0;
for (let i = 0; i < edl.length; i++) {
  const seg = edl[i];
  const rawSegDur = seg.origEnd - seg.origStart;
  const pacedDur = rawSegDur / SPEED;
  seg.index = i;
  seg.pacedStart = +pacedCursor.toFixed(4);
  seg.pacedEnd = +(pacedCursor + pacedDur).toFixed(4);
  pacedCursor += pacedDur;
}

const totalPacedAudioTargetSec = pacedCursor;
console.log(`Built clean EDL: ${edl.length} speech segments | Original ${rawDur.toFixed(2)}s -> Paced target ${totalPacedAudioTargetSec.toFixed(3)}s at ${SPEED}x`);

// 3. Splice raw PCM audio using exact EDL + 15ms equal-power crossfade at seams, then atempo + master
console.log('3. Extracting raw WAV and applying click-free crossfaded jump-cuts + mastering...');
const tmpRawWav = path.join(projectRoot, 'assets', 'audio', '_tmp_huyk_raw.wav');
const tmpSplicedWav = path.join(projectRoot, 'assets', 'audio', '_tmp_huyk_spliced.wav');
runSpawn(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', '-i', rawVideoPath, '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le', tmpRawWav]);

const rawAudio = readWavStereo(tmpRawWav);
const xfadeSamples = Math.round(CROSSFADE_SEC * SR);

// Total spliced length before atempo
let totalSplicedSamples = 0;
for (let i = 0; i < edl.length; i++) {
  const len = Math.max(1, Math.round((edl[i].origEnd - edl[i].origStart) * SR));
  totalSplicedSamples += len - (i > 0 ? Math.min(xfadeSamples, Math.floor(len / 3)) : 0);
}

const outL = new Float32Array(totalSplicedSamples);
const outR = new Float32Array(totalSplicedSamples);
let writePos = 0;

for (let i = 0; i < edl.length; i++) {
  const s0 = Math.max(0, Math.round(edl[i].origStart * SR));
  const s1 = Math.min(rawAudio.n, Math.round(edl[i].origEnd * SR));
  const len = Math.max(1, s1 - s0);
  const xf = i > 0 ? Math.min(xfadeSamples, Math.floor(len / 3), writePos) : 0;

  // Overlap crossfade zone
  for (let k = 0; k < xf; k++) {
    const t = k / xf;
    const gOut = Math.cos(t * Math.PI * 0.5);
    const gIn = Math.sin(t * Math.PI * 0.5);
    const idx = writePos - xf + k;
    outL[idx] = outL[idx] * gOut + rawAudio.L[s0 + k] * gIn;
    outR[idx] = outR[idx] * gOut + rawAudio.R[s0 + k] * gIn;
  }
  // Remainder of segment
  for (let k = xf; k < len; k++) {
    if (writePos + (k - xf) < totalSplicedSamples) {
      outL[writePos + (k - xf)] = rawAudio.L[s0 + k];
      outR[writePos + (k - xf)] = rawAudio.R[s0 + k];
    }
  }
  writePos += len - xf;
}

writeWavStereo(tmpSplicedWav, outL.subarray(0, writePos), outR.subarray(0, writePos));

const audioFilter = [
  `atempo=${SPEED}`,
  'highpass=f=80',
  'acompressor=threshold=-16dB:ratio=2.5:attack=10:release=120:makeup=2',
  'loudnorm=I=-14:TP=-3.2:LRA=7',
  'alimiter=limit=0.69:level=disabled:attack=3:release=50',
].join(',');

runSpawn(ffmpegPath, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', tmpSplicedWav,
  '-af', audioFilter,
  '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le',
  pacedAudioWavPath,
]);

// Create compact MP3 preview for direct listening & transcription verification
runSpawn(ffmpegPath, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', pacedAudioWavPath,
  '-c:a', 'libmp3lame', '-b:a', '128k',
  pacedAudioPreviewPath,
]);

fs.unlinkSync(tmpRawWav);
fs.unlinkSync(tmpSplicedWav);

// 4. Build FFmpeg filtergraph script for exact video EDL + 1.12x speedup at 30fps
console.log('4. Rendering paced HuyK video track (1080x1920 @ 30fps, sync-locked to audio)...');
const filterLines = [];
const concatRefs = [];
// To match the 15ms audio crossfade compensation so video stays frame-accurate to audio,
// compensate each segment video trim end by -CROSSFADE_SEC when i > 0:
for (let i = 0; i < edl.length; i++) {
  const vStart = edl[i].origStart + (i > 0 ? CROSSFADE_SEC / 2 : 0);
  const vEnd = edl[i].origEnd - (i < edl.length - 1 ? CROSSFADE_SEC / 2 : 0);
  filterLines.push(
    `[0:v]trim=start=${vStart.toFixed(4)}:end=${Math.max(vStart + 0.04, vEnd).toFixed(4)},setpts=(PTS-STARTPTS)/${SPEED}[v${i}];`
  );
  concatRefs.push(`[v${i}]`);
}
filterLines.push(`${concatRefs.join('')}concat=n=${edl.length}:v=1:a=0,fps=30,format=yuv420p[outv]`);

const filterScriptPath = path.join(projectRoot, 'assets', 'b-roll', '_tmp_pace_filter.txt');
fs.writeFileSync(filterScriptPath, filterLines.join('\n'), 'utf8');

runSpawn(ffmpegPath, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', rawVideoPath,
  '-filter_complex_script', filterScriptPath,
  '-map', '[outv]',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-g', '15', '-pix_fmt', 'yuv420p',
  '-an',
  pacedVideoOnlyPath,
]);
fs.unlinkSync(filterScriptPath);

// 5. Mux paced video + paced audio into huyk_paced_master.mp4
runSpawn(ffmpegPath, [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', pacedVideoOnlyPath,
  '-i', pacedAudioWavPath,
  '-map', '0:v:0', '-map', '1:a:0',
  '-c:v', 'copy', '-c:a', 'aac', '-ar', String(SR), '-ac', '2', '-b:a', '192k',
  '-shortest', '-movflags', '+faststart',
  pacedMasterPath,
]);

// Verify alignment & durations
const audioProbe = probe(pacedAudioWavPath);
const videoProbe = probe(pacedVideoOnlyPath);
const masterProbe = probe(pacedMasterPath);
const outroProbe = fs.existsSync(outroVideoPath) ? probe(outroVideoPath) : null;

const voiceDur = parseFloat(audioProbe.format.duration);
const videoDur = parseFloat(videoProbe.format.duration);
const outroDur = outroProbe ? parseFloat(outroProbe.format.duration) : 2.5;
const outroFrames = outroProbe
  ? parseInt(outroProbe.streams.find((s) => s.codec_type === 'video')?.nb_frames || Math.round(outroDur * 30), 10)
  : 75;

const voiceFrames = Math.round(voiceDur * 30);
const totalFrames = voiceFrames + outroFrames;

const volRes = runSpawn(ffmpegPath, ['-hide_banner', '-i', pacedAudioWavPath, '-af', 'volumedetect', '-f', 'null', '-']);
const meanMatch = volRes.stderr.match(/mean_volume:\s*([-\d.]+)\s*dB/);
const maxMatch = volRes.stderr.match(/max_volume:\s*([-\d.]+)\s*dB/);

const meta = {
  speedFactor: SPEED,
  rawDurationSec: +rawDur.toFixed(4),
  voiceDurationSec: +voiceDur.toFixed(4),
  pacedVideoOnlyDurationSec: +videoDur.toFixed(4),
  avDriftSec: +Math.abs(voiceDur - videoDur).toFixed(4),
  voiceFrames,
  outroDurationSec: +outroDur.toFixed(4),
  outroFrames,
  totalFrames,
  totalDurationSec: +(totalFrames / 30).toFixed(4),
  meanVolumeDb: meanMatch ? parseFloat(meanMatch[1]) : null,
  maxVolumeDb: maxMatch ? parseFloat(maxMatch[1]) : null,
  edlCount: edl.length,
  edl,
};

fs.writeFileSync(pacedMetaOutPath, JSON.stringify(meta, null, 2), 'utf8');
console.log('Saved paced-meta.json:', {
  speedFactor: meta.speedFactor,
  rawDurationSec: meta.rawDurationSec,
  voiceDurationSec: meta.voiceDurationSec,
  pacedVideoOnlyDurationSec: meta.pacedVideoOnlyDurationSec,
  avDriftSec: meta.avDriftSec,
  voiceFrames: meta.voiceFrames,
  outroFrames: meta.outroFrames,
  totalFrames: meta.totalFrames,
  meanVolumeDb: meta.meanVolumeDb,
  maxVolumeDb: meta.maxVolumeDb,
  masterSizeMB: +(fs.statSync(pacedMasterPath).size / (1024 * 1024)).toFixed(2),
});
