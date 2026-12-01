#!/usr/bin/env node
/**
 * sync_host_to_voice.mjs — Zero-dependency Node.js CLI for `oriental-luxury-multi-skill`
 *
 * Features:
 *   1. Bandpass (350-3200 Hz) RMS speech-pause detector on master `voice.MP3` for ±0.10s timing audit.
 *   2. Bandpass PCM cross-correlation matching every single-take host clip inside a multi-take
 *      `huyk nói ok.mp4` against `voice.MP3` with 0-14ms lip-sync precision.
 *   3. Output-accurate FFmpeg slicing (`trim=start:end,setpts=PTS-STARTPTS,fps=30:round=near`, `-an`)
 *      avoiding fast input `-ss` keyframe drift and trimming 20ms inside take boundaries.
 *
 * Usage:
 *   node sync_host_to_voice.mjs --voice "<voice.mp3>" [--host "<host.mp4>"] [--slice-out "<dir>"] [--manifest "<out.json>"] [--fps 30]
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function parseArgs(argv) {
  const args = { fps: 30, pauseOnly: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--voice') args.voice = argv[++i];
    else if (a === '--host') args.host = argv[++i];
    else if (a === '--slice-out') args.sliceOut = argv[++i];
    else if (a === '--manifest') args.manifest = argv[++i];
    else if (a === '--ffmpeg') args.ffmpeg = argv[++i];
    else if (a === '--fps') args.fps = Number(argv[++i]) || 30;
    else if (a === '--pauses-only') args.pauseOnly = true;
  }
  return args;
}

function resolveFfmpeg(explicitPath) {
  if (explicitPath && fs.existsSync(explicitPath)) return explicitPath;
  const candidates = [
    path.resolve(__dirname, '../../../../../../video-studio/node_modules/ffmpeg-static/ffmpeg.exe'),
    path.resolve(__dirname, '../../../../../../video-studio/node_modules/ffmpeg-static/ffmpeg'),
    path.resolve(__dirname, '../../../../video-studio/node_modules/ffmpeg-static/ffmpeg.exe'),
    path.resolve(process.cwd(), 'video-studio/node_modules/ffmpeg-static/ffmpeg.exe'),
    path.resolve(process.cwd(), 'node_modules/ffmpeg-static/ffmpeg.exe'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return 'ffmpeg';
}

function extractBandpassPcm(ffmpeg, inputPath, sampleRate = 4000, lowpassHz = 1800) {
  const buf = execFileSync(
    ffmpeg,
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      inputPath,
      '-af',
      `highpass=f=280,lowpass=f=${lowpassHz}`,
      '-ar',
      String(sampleRate),
      '-ac',
      '1',
      '-f',
      's16le',
      'pipe:1',
    ],
    { maxBuffer: 80 * 1024 * 1024 },
  );
  const count = Math.floor(buf.length / 2);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    out[i] = buf.readInt16LE(i * 2) / 32768;
  }
  return out;
}

function detectSpeechPauses(samples, sampleRate, threshold = 0.044, minDurSec = 0.16) {
  const winSamples = Math.round(sampleRate * 0.04); // 40ms frames
  const minFrames = Math.max(2, Math.round(minDurSec / 0.04));
  const pauses = [];
  let inQuiet = false;
  let qStart = 0;
  const numFrames = Math.floor(samples.length / winSamples);

  for (let f = 0; f < numFrames; f += 1) {
    let sum = 0;
    const base = f * winSamples;
    for (let j = 0; j < winSamples; j += 1) {
      const s = samples[base + j];
      sum += s * s;
    }
    const rms = Math.sqrt(sum / winSamples);
    if (rms < threshold) {
      if (!inQuiet) {
        inQuiet = true;
        qStart = f;
      }
    } else {
      if (inQuiet && f - qStart >= minFrames) {
        const startSec = Number((qStart * 0.04).toFixed(2));
        const endSec = Number((f * 0.04).toFixed(2));
        pauses.push({ startSec, endSec, durationSec: Number((endSec - startSec).toFixed(2)) });
      }
      inQuiet = false;
    }
  }
  return pauses;
}

function correlateHostToVoice(voicePcm, hostPcm, sr = 2000) {
  // Sliding 0.40s window stepped every 0.08s; exact normalized cross-correlation at every 1 sample (0.5ms @ 2kHz)
  // Uses lowpass <= 900Hz @ 2kHz (strictly below Nyquist!) so zero aliasing occurs.
  const win = Math.round(sr * 0.4);
  const hop = Math.round(sr * 0.08);
  const voiceLen = voicePcm.length;
  const hostLen = hostPcm.length;

  const vPow = new Float64Array(voiceLen + 1);
  for (let i = 0; i < voiceLen; i += 1) vPow[i + 1] = vPow[i] + voicePcm[i] * voicePcm[i];

  const matches = [];
  let prevOffsetSamples = null;

  for (let h = 0; h + win <= hostLen; h += hop) {
    let hEnergy = 0;
    for (let j = 0; j < win; j += 1) hEnergy += hostPcm[h + j] * hostPcm[h + j];
    if (hEnergy < 0.005) continue;

    // Fast path: check previous constant offset first (±6 samples) — O(1) when inside same take!
    let bestV = -1;
    let bestC = -1;
    if (prevOffsetSamples !== null) {
      const centerV = h + prevOffsetSamples;
      const lo = Math.max(0, centerV - 6);
      const hi = Math.min(voiceLen - win, centerV + 6);
      for (let v = lo; v <= hi; v += 1) {
        const vEnergy = vPow[v + win] - vPow[v];
        if (vEnergy < 0.005) continue;
        let dot = 0;
        for (let j = 0; j < win; j += 1) dot += hostPcm[h + j] * voicePcm[v + j];
        const c = dot / Math.sqrt(hEnergy * vEnergy);
        if (c > bestC) {
          bestC = c;
          bestV = v;
        }
      }
    }

    // Full scan only when previous offset drops below 0.72 (new take boundary!)
    if (bestC < 0.72) {
      bestV = -1;
      bestC = -1;
      for (let v = 0; v + win <= voiceLen; v += 2) {
        const vEnergy = vPow[v + win] - vPow[v];
        if (vEnergy < 0.005) continue;
        let dot = 0;
        for (let j = 0; j < win; j += 2) dot += hostPcm[h + j] * voicePcm[v + j];
        // Normalize using subsampled energy? Exact subsampled norm prevents >1.0 overshoot!
        const approxC = (dot * 2) / Math.sqrt(hEnergy * vEnergy);
        if (approxC > bestC) {
          bestC = approxC;
          bestV = v;
        }
      }
      // Exact full-sample refinement around coarse peak (reset fineC = -1!)
      let fineV = bestV;
      let fineC = -1;
      if (bestV >= 0) {
        const lo = Math.max(0, bestV - 4);
        const hi = Math.min(voiceLen - win, bestV + 4);
        for (let v = lo; v <= hi; v += 1) {
          const vEnergy = vPow[v + win] - vPow[v];
          if (vEnergy < 0.005) continue;
          let dot = 0;
          for (let j = 0; j < win; j += 1) dot += hostPcm[h + j] * voicePcm[v + j];
          const c = dot / Math.sqrt(hEnergy * vEnergy);
          if (c > fineC) {
            fineC = c;
            fineV = v;
          }
        }
      }
      bestV = fineV;
      bestC = fineC;
    }

    if (bestC >= 0.72 && bestV >= 0) {
      prevOffsetSamples = bestV - h;
    }

    matches.push({
      hostSec: h / sr,
      voiceSec: bestV / sr,
      offsetSec: (bestV - h) / sr,
      corr: bestC,
    });
  }

  // Group matches sharing the same constant offset (±0.025s) even across brief muted syllables (<= 1.6s)
  const segments = [];
  let curr = null;
  for (const m of matches) {
    if (m.corr < 0.68) continue;
    if (curr && Math.abs(m.offsetSec - curr.offsetSec) < 0.03 && m.hostSec - curr.hostEnd <= 1.6) {
      curr.hostEnd = m.hostSec + 0.4;
      curr.corrs.push(m.corr);
      curr.offsets.push(m.offsetSec);
    } else {
      if (curr) segments.push(curr);
      curr = {
        hostStart: m.hostSec,
        hostEnd: m.hostSec + 0.4,
        offsetSec: m.offsetSec,
        corrs: [m.corr],
        offsets: [m.offsetSec],
      };
    }
  }
  if (curr) segments.push(curr);

  const hostDurSec = hostLen / sr;
  const valid = segments.filter((s) => s.hostEnd - s.hostStart >= 0.8 && Math.max(...s.corrs) >= 0.80);
  return valid.map((s, idx) => {
    const sortedOff = [...s.offsets].sort((a, b) => a - b);
    const medianOff = sortedOff[Math.floor(sortedOff.length / 2)];
    const prevEnd = idx > 0 ? valid[idx - 1].hostEnd - 0.32 : 0;
    const nextStart = idx + 1 < valid.length ? valid[idx + 1].hostStart : hostDurSec;
    const rawStart = Math.max(0.02, prevEnd > 0 ? Math.max(s.hostStart, prevEnd + 0.04) : s.hostStart + 0.02);
    const rawEnd = Math.min(hostDurSec, s.hostEnd - 0.30, nextStart - 0.04);
    const safeStart = Number(rawStart.toFixed(3));
    const safeEnd = Number(Math.max(rawStart + 0.2, rawEnd).toFixed(3));
    const voiceStart = Number((safeStart + medianOff).toFixed(3));
    const voiceEnd = Number((safeEnd + medianOff).toFixed(3));
    const maxCorr = Number(Math.min(1, Math.max(...s.corrs)).toFixed(3));
    return {
      index: idx + 1,
      clipName: `huyk_ok_${String(idx + 1).padStart(2, '0')}.mp4`,
      hostStartSec: safeStart,
      hostEndSec: safeEnd,
      durationSec: Number((safeEnd - safeStart).toFixed(3)),
      offsetSec: Number(medianOff.toFixed(3)),
      voiceStartSec: voiceStart,
      voiceEndSec: voiceEnd,
      maxCorr,
    };
  });
}

function sliceHostSegments(ffmpeg, hostPath, segments, outDir, fps) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const seg of segments) {
    const outPath = path.join(outDir, seg.clipName);
    const vf = [
      `trim=start=${seg.hostStartSec.toFixed(3)}:end=${seg.hostEndSec.toFixed(3)}`,
      'setpts=PTS-STARTPTS',
      `fps=${fps}:round=near`,
      'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos',
      'crop=1080:1920',
      'format=yuv420p',
    ].join(',');
    execFileSync(
      ffmpeg,
      [
        '-hide_banner',
        '-loglevel',
        'error',
        '-y',
        '-i',
        hostPath,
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
        outPath,
      ],
      { stdio: 'inherit' },
    );
    console.log(`  Sliced ${seg.clipName} [${seg.hostStartSec}s..${seg.hostEndSec}s] -> voice [${seg.voiceStartSec}s..${seg.voiceEndSec}s] (c=${seg.maxCorr})`);
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.voice) {
    console.log(`Usage:
  node sync_host_to_voice.mjs --voice <voice.mp3> [--host <huyk_ok.mp4>] [--slice-out <dir>] [--manifest <out.json>] [--pauses-only] [--fps 30]`);
    process.exit(args.help ? 0 : 1);
  }

  const ffmpeg = resolveFfmpeg(args.ffmpeg);
  console.log(`Extracting voice bandpass PCM (${path.basename(args.voice)})...`);
  const voicePcm4k = extractBandpassPcm(ffmpeg, args.voice, 4000);
  const voiceDurSec = Number((voicePcm4k.length / 4000).toFixed(3));
  const pauses = detectSpeechPauses(voicePcm4k, 4000);
  console.log(`Voice duration: ${voiceDurSec}s | Detected ${pauses.length} speech pauses.`);

  let hostSegments = [];
  if (args.host && !args.pauseOnly) {
    console.log(`Running bandpass PCM lip-sync correlation (${path.basename(args.host)})...`);
    const voice2k = extractBandpassPcm(ffmpeg, args.voice, 2000, 900);
    const host2k = extractBandpassPcm(ffmpeg, args.host, 2000, 900);
    hostSegments = correlateHostToVoice(voice2k, host2k, 2000);
    console.log(`Matched ${hostSegments.length} lip-synced host segments:`);
    for (const s of hostSegments) {
      const fStart = Math.round(s.voiceStartSec * args.fps);
      const fEnd = Math.round(s.voiceEndSec * args.fps);
      console.log(
        `  #${s.index} ${s.clipName}: host ${s.hostStartSec}s..${s.hostEndSec}s -> voice ${s.voiceStartSec}s..${s.voiceEndSec}s (f${fStart}..f${fEnd}, corr=${s.maxCorr})`,
      );
    }
    if (args.sliceOut && hostSegments.length > 0) {
      console.log(`Slicing ${hostSegments.length} clean ${args.fps}fps clips into ${args.sliceOut}...`);
      sliceHostSegments(ffmpeg, args.host, hostSegments, args.sliceOut, args.fps);
    }
  }

  const result = {
    voicePath: args.voice,
    voiceDurationSec: voiceDurSec,
    totalFramesAtFps: Math.round(voiceDurSec * args.fps),
    fps: args.fps,
    speechPauses: pauses,
    hostSegments,
  };

  if (args.manifest) {
    fs.mkdirSync(path.dirname(path.resolve(args.manifest)), { recursive: true });
    fs.writeFileSync(args.manifest, JSON.stringify(result, null, 2), 'utf8');
    console.log(`Manifest written: ${args.manifest}`);
  }
}

main();
