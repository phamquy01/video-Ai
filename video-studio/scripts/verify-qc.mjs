import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';
import ffprobeStatic from 'ffprobe-static';

const projectRoot = 'D:/video AI/huyk-vien-chi-bao';
const mainMp4 = path.join(projectRoot, 'exports', 'huyk-bi-mat-trang-suc-an-quy-toc-chau-au.mp4');
const outroMp4 = path.join(projectRoot, 'assets', 'outro', 'signature_outro_2.8s.mp4');
const qcDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/qc_frames';

fs.mkdirSync(qcDir, { recursive: true });

function probe(file) {
  const res = spawnSync(ffprobeStatic.path, [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    file,
  ], { encoding: 'utf8' });
  if (res.status !== 0) throw new Error(res.stderr);
  return JSON.parse(res.stdout);
}

console.log('=== 1. FFPROBE TECHNICAL VERIFICATION ===');
for (const [label, file] of [['OUTRO_2_8S', outroMp4], ['MAIN_VIDEO', mainMp4]]) {
  const info = probe(file);
  const v = info.streams.find((s) => s.codec_type === 'video');
  const a = info.streams.find((s) => s.codec_type === 'audio');
  console.log(label, {
    file,
    sizeMB: +(fs.statSync(file).size / (1024 * 1024)).toFixed(2),
    durationSec: +parseFloat(info.format.duration).toFixed(3),
    bitrateKbps: Math.round(parseFloat(info.format.bit_rate) / 1000),
    video: {
      codec: v?.codec_name,
      profile: v?.profile,
      width: v?.width,
      height: v?.height,
      fps: v?.r_frame_rate,
      pix_fmt: v?.pix_fmt,
      nb_frames: v?.nb_frames,
    },
    audio: {
      codec: a?.codec_name,
      sample_rate: a?.sample_rate,
      channels: a?.channels,
    },
  });
}

console.log('\n=== 2. EXTRACTING 15 REPRESENTATIVE QC KEYFRAMES ===');
const checkpoints = [
  ['f01_hook_nhip1.png', 2.2],
  ['f02_hook_nhip2_host.png', 6.5],
  ['f03_hook_open_ring_alert.png', 11.2],
  ['f04_title_card_anchor.png', 16.4],
  ['f05_split_typewriter_roman.png', 20.5],
  ['f06_center_banner_roman.png', 28.2],
  ['f07_medieval_sticker_callout.png', 36.4],
  ['f08_stacked_cards_reality.png', 49.8],
  ['f09_three_item_grid.png', 55.2],
  ['f10_emergency_cash_callout.png', 62.2],
  ['f11_coach_open_diamonds.png', 92.5],
  ['f12_coach_3d_cutaway_blink.png', 96.8],
  ['f13_art_deco_3d_rails.png', 133.5],
  ['f14_zip_comparison_cards.png', 142.4],
  ['f15_closing_host_cta.png', 161.5],
  ['f16_signature_outro_2_8s.png', 165.8],
];

for (const [name, sec] of checkpoints) {
  const outPng = path.join(qcDir, name);
  const res = spawnSync(ffmpegPath, [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-ss', String(sec),
    '-i', mainMp4,
    '-frames:v', '1',
    '-update', '1',
    outPng,
  ], { encoding: 'utf8' });
  if (res.status !== 0) {
    console.error('Failed extracting', name, res.stderr);
  } else {
    console.log('Extracted', name, 'at', sec + 's');
  }
}

// Build 2 visual 4x2 QC contact sheets for ultra-fast full visual review + also inspect key full-res frames!
for (const [sheetName, slice] of [
  ['qc_sheet_1.jpg', checkpoints.slice(0, 8)],
  ['qc_sheet_2.jpg', checkpoints.slice(8, 16)],
]) {
  const inputs = [];
  const filters = [];
  slice.forEach(([f], i) => {
    inputs.push('-i', path.join(qcDir, f));
    filters.push(`[${i}:v]scale=405:720:flags=lanczos[v${i}]`);
  });
  const refs = slice.map((_, i) => `[v${i}]`).join('');
  filters.push(`${refs}xstack=inputs=8:layout=0_0|405_0|810_0|1215_0|0_720|405_720|810_720|1215_720[out]`);
  const outSheet = path.join(qcDir, sheetName);
  spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-frames:v', '1', outSheet]);
  console.log('Built QC sheet:', outSheet);
}
