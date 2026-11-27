import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';
import ffprobeStatic from 'ffprobe-static';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const videoStudioDir = path.resolve(__dirname, '..');
const projectRoot = path.resolve(videoStudioDir, '..');

const rawAudioPath = path.join(projectRoot, 'assets', 'audio', 'voiceover_raw.mp3');
const masterWavPath = path.join(projectRoot, 'assets', 'audio', 'voiceover_master.wav');
const metaOutPath = path.join(videoStudioDir, 'src', 'audio-meta.json');

const ffprobePath = ffprobeStatic.path;

function run(bin, args, captureStderr = false) {
  try {
    const res = execFileSync(bin, args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 20 * 1024 * 1024,
    });
    return captureStderr ? '' : res;
  } catch (err) {
    if (captureStderr && err.stderr) return err.stderr;
    throw err;
  }
}

function runWithOutput(bin, args) {
  const proc = execFileSync(bin, args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    maxBuffer: 20 * 1024 * 1024,
  });
  return proc;
}

// Actually execFileSync only returns stdout; for ffmpeg silencedetect we use spawnSync
import { spawnSync } from 'node:child_process';

function runSpawn(bin, args) {
  const res = spawnSync(bin, args, {
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  });
  if (res.error) throw res.error;
  if (res.status !== 0) {
    throw new Error(`${bin} exited with ${res.status}:\n${res.stderr}`);
  }
  return { stdout: res.stdout || '', stderr: res.stderr || '' };
}

console.log('1. Probing raw audio:', rawAudioPath);
const probeRes = runSpawn(ffprobePath, [
  '-v', 'quiet',
  '-print_format', 'json',
  '-show_format',
  '-show_streams',
  rawAudioPath,
]);
const probeJson = JSON.parse(probeRes.stdout);
const rawDuration = parseFloat(probeJson.format.duration);
console.log('Raw probe:', {
  duration: rawDuration,
  sample_rate: probeJson.streams[0]?.sample_rate,
  channels: probeJson.streams[0]?.channels,
  codec: probeJson.streams[0]?.codec_name,
  bit_rate: probeJson.format.bit_rate,
});

console.log('\n2. Detecting leading/trailing silence (noise=-38dB, d=0.05)...');
const silenceRaw = runSpawn(ffmpegPath, [
  '-hide_banner',
  '-i', rawAudioPath,
  '-af', 'silencedetect=noise=-38dB:d=0.05',
  '-f', 'null',
  '-',
]);

const silences = [];
let curStart = null;
for (const line of silenceRaw.stderr.split(/\r?\n/)) {
  const mStart = line.match(/silence_start:\s*([0-9.]+)/);
  if (mStart) curStart = parseFloat(mStart[1]);
  const mEnd = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
  if (mEnd) {
    silences.push({
      start: curStart ?? 0,
      end: parseFloat(mEnd[1]),
      duration: parseFloat(mEnd[2]),
    });
    curStart = null;
  }
}
if (curStart !== null) {
  silences.push({
    start: curStart,
    end: rawDuration,
    duration: Math.max(0, rawDuration - curStart),
  });
}

let trimmedLeadingSec = 0;
if (silences.length > 0 && silences[0].start <= 0.02) {
  // Trim dead air before first syllable, keeping tiny 0.015s natural attack cushion if > 0.03s
  if (silences[0].end > 0.03) {
    trimmedLeadingSec = Math.max(0, +(silences[0].end - 0.015).toFixed(4));
  }
}

let trimEndSec = rawDuration;
const lastSilence = silences[silences.length - 1];
if (lastSilence && lastSilence.end >= rawDuration - 0.05) {
  // Leave tight 0.15s natural tail after last syllable before Outro snap-cut
  trimEndSec = Math.min(rawDuration, +(lastSilence.start + 0.15).toFixed(4));
}

console.log('Leading/trailing analysis:', {
  firstSilence: silences[0] || null,
  lastSilence: lastSilence || null,
  trimmedLeadingSec,
  trimEndSec,
});

console.log('\n3. Mastering voiceover to 44,100 Hz stereo WAV...');
// Two-step or single filter chain: trim first, then highpass + compressor + loudnorm
const filterChain = [
  `atrim=start=${trimmedLeadingSec}:end=${trimEndSec}`,
  'asetpts=PTS-STARTPTS',
  'highpass=f=80',
  'acompressor=threshold=-16dB:ratio=2.5:attack=10:release=120:makeup=2',
  'loudnorm=I=-14:TP=-3.2:LRA=7',
  'volume=2.2dB',
  'alimiter=limit=0.708:attack=3:release=50',
].join(',');

runSpawn(ffmpegPath, [
  '-y',
  '-hide_banner',
  '-i', rawAudioPath,
  '-af', filterChain,
  '-ar', '44100',
  '-ac', '2',
  '-c:a', 'pcm_s16le',
  masterWavPath,
]);

const masterProbe = JSON.parse(
  runSpawn(ffprobePath, [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    masterWavPath,
  ]).stdout
);
const voiceDurationSec = parseFloat(masterProbe.format.duration);

const volOut = runSpawn(ffmpegPath, [
  '-hide_banner',
  '-i', masterWavPath,
  '-af', 'volumedetect',
  '-f', 'null',
  '-',
]);
const meanMatch = volOut.stderr.match(/mean_volume:\s*([-\d.]+)\s*dB/);
const maxMatch = volOut.stderr.match(/max_volume:\s*([-\d.]+)\s*dB/);

console.log('Mastered voiceover:', {
  path: masterWavPath,
  voiceDurationSec,
  sample_rate: masterProbe.streams[0]?.sample_rate,
  channels: masterProbe.streams[0]?.channels,
  mean_volume_dB: meanMatch ? parseFloat(meanMatch[1]) : null,
  max_volume_dB: maxMatch ? parseFloat(maxMatch[1]) : null,
});

console.log('\n4. Running silencedetect (noise=-34dB, d=0.22) on voiceover_master.wav...');
const clauseRes = runSpawn(ffmpegPath, [
  '-hide_banner',
  '-i', masterWavPath,
  '-af', 'silencedetect=noise=-34dB:d=0.22',
  '-f', 'null',
  '-',
]);

const pauses = [];
let pStart = null;
for (const line of clauseRes.stderr.split(/\r?\n/)) {
  const ms = line.match(/silence_start:\s*([0-9.]+)/);
  if (ms) pStart = parseFloat(ms[1]);
  const me = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
  if (me) {
    pauses.push({
      start: +(pStart ?? 0).toFixed(3),
      end: +parseFloat(me[1]).toFixed(3),
      duration: +parseFloat(me[2]).toFixed(3),
    });
    pStart = null;
  }
}
if (pStart !== null) {
  pauses.push({
    start: +pStart.toFixed(3),
    end: +voiceDurationSec.toFixed(3),
    duration: +(voiceDurationSec - pStart).toFixed(3),
  });
}

console.log('\n=== CLAUSE PAUSES TABLE (mastered timeline) ===');
pauses.forEach((p, i) => {
  console.log(
    `#${String(i + 1).padStart(2, '0')} | pause: ${p.start.toFixed(3)}s -> ${p.end.toFixed(3)}s (dur ${p.duration.toFixed(3)}s) | mid=${((p.start + p.end) / 2).toFixed(3)}s`
  );
});

const outroDurationSec = 2.8;
const totalDurationSec = +(voiceDurationSec + outroDurationSec).toFixed(4);
const totalFrames = Math.round(totalDurationSec * 30);

const meta = {
  rawDurationSec: +rawDuration.toFixed(4),
  trimmedLeadingSec,
  trimEndSec,
  voiceDurationSec: +voiceDurationSec.toFixed(4),
  outroDurationSec,
  totalDurationSec,
  fps: 30,
  totalFrames,
  outroStartFrame: totalFrames - 84,
  outroFrames: 84,
  meanVolumeDb: meanMatch ? parseFloat(meanMatch[1]) : null,
  maxVolumeDb: maxMatch ? parseFloat(maxMatch[1]) : null,
  pauses,
};

fs.mkdirSync(path.dirname(metaOutPath), { recursive: true });
fs.writeFileSync(metaOutPath, JSON.stringify(meta, null, 2), 'utf8');
console.log('\nSaved audio-meta.json:', {
  trimmedLeadingSec: meta.trimmedLeadingSec,
  voiceDurationSec: meta.voiceDurationSec,
  totalDurationSec: meta.totalDurationSec,
  totalFrames: meta.totalFrames,
  outroStartFrame: meta.outroStartFrame,
});
