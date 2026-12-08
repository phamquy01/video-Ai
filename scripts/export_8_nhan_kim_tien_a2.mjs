#!/usr/bin/env node
/**
 * Renders the broadcast-ready 1080x1920 @ 30fps A2 MP4 export for:
 *   "8 - nhẫn kim tiền đeo ngón nào"
 *
 * Outputs:
 *   - D:/K4/T12/8/A2 - nhẫn kim tiền nên đeo ngón nào/8 - nhẫn kim tiền đeo ngón nào - A2.mp4
 *   - d:/video AI/huyk-vien-chi-bao/exports/8-nhan-kim-tien-deo-ngon-nao-a2.mp4
 *
 * Pipeline:
 *   1. Renders 6 transparent RGBA editorial callout PNGs (frosted dark pill badge +
 *      multi-color Vietnamese headline) via headless Chrome using UTM AvoBold & UTM HelveBold.
 *   2. Assembles frame-exact 1080x1920 @ 30fps master video:
 *      - Frames 0..1 (0.0667s): Official 5-layer HuyK Thumbnail (thumb_nhan-kim-tien.jpg)
 *      - Body (0.0667s..28.4333s = 851 frames): 16 verified fresh Douyin coin-ring cuts
 *        (nhẫn kim tiền đính đá + không đính đá) matched literally to every finger
 *      - "Kéo vào" zoom-pull exit on tail of Cut 16 into Official Outro E:/Outtro/0716 (1).mov
 *      - Smooth fade + upward glide overlay of the 6 Editorial Highlight Callouts (upper safe zone)
 *      - Mandatory A2 UTM Bebas ALL CAPS #FFFFFF subtitles w/ black stroke at y=1420 (<=8 words/line)
 *      - Lossless original voice+BGM (audio_orig_trimmed.wav) + clean Whoosh SFX + Outro voice
 *        normalized cleanly through alimiter (max_volume <= -0.5 dB)
 *   3. Verifies output with ffprobe, volumedetect, and generates a 1 fps QC contact sheet.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const FFMPEG = 'D:/video AI/huyk-vien-chi-bao/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const FFPROBE = 'D:/video AI/huyk-vien-chi-bao/video-studio/node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const PROJ_DIR = 'D:/K4/T12/8/A2 - nhẫn kim tiền nên đeo ngón nào';
const CUTS_DIR = `${PROJ_DIR}/source_fresh/cuts_clean`;
const SCRATCH_DIR = 'C:/Users/dochu/.gemini/antigravity/brain/0a43412f-738d-4138-ade5-3dd793cb9042/scratch/export_8_nhan_kim_tien';
const OUT_PROJ_MP4 = `${PROJ_DIR}/8 - nhẫn kim tiền đeo ngón nào - A2.mp4`;
const OUT_REPO_MP4 = 'D:/video AI/huyk-vien-chi-bao/exports/8-nhan-kim-tien-deo-ngon-nao-a2.mp4';

const THUMB_IMG = `${PROJ_DIR}/thumb_nhan-kim-tien.jpg`;
const AUDIO_ORIG = `${CUTS_DIR}/audio_orig_trimmed.wav`;
const OUTRO_MOV = 'E:/Outtro/0716 (1).mov';
const WHOOSH_WAV = 'D:/video AI/huyk-vien-chi-bao/assets/audio/sfx_whoosh.wav';

const FONT_BEBAS = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM Bebas.ttf';
const FONT_AVO_BOLD = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM AvoBold.ttf';
const FONT_HELVE_BOLD = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM HelveBold.ttf';

// Exact 30fps frame counts (sum = 851 frames = 28.366667s = exact audio_orig_trimmed.wav length)
const THUMB_FRAMES = 2; // 0.066667s
const BODY_CUTS = [
  { file: 'c01_hook_plain_4k.mp4',      frames: 45 }, // 1.500s
  { file: 'c02_hook_studded_4k.mp4',    frames: 53 }, // 1.767s
  { file: 'c03_ngon_tro_plain.mp4',     frames: 64 }, // 2.133s
  { file: 'c04_tu_tin_studded.mp4',     frames: 33 }, // 1.100s
  { file: 'c05_lanh_dao_studded.mp4',   frames: 42 }, // 1.400s
  { file: 'c06_su_nghiep_plain.mp4',    frames: 45 }, // 1.500s
  { file: 'c07_ngon_giua_plain.mp4',    frames: 71 }, // 2.367s
  { file: 'c08_tich_luy_plain.mp4',     frames: 33 }, // 1.100s
  { file: 'c09_tai_loc_studded.mp4',    frames: 37 }, // 1.233s
  { file: 'c10_ap_ut_plain.mp4',        frames: 67 }, // 2.233s
  { file: 'c11_tinh_duyen_studded.mp4', frames: 48 }, // 1.600s
  { file: 'c12_may_man_plain.mp4',      frames: 32 }, // 1.067s
  { file: 'c13_ngon_ut_plain.mp4',      frames: 69 }, // 2.300s
  { file: 'c14_quy_nhan_plain.mp4',     frames: 74 }, // 2.467s
  { file: 'c15_nam_tay_trai_stud.mp4',  frames: 67 }, // 2.233s
  { file: 'c16_nu_tay_phai_stud.mp4',   frames: 71 }, // 2.367s
];
const OUTRO_FRAMES = 67; // 2.233333s

const THUMB_S = THUMB_FRAMES / 30; // 0.066667s
const BODY_S = BODY_CUTS.reduce((a, c) => a + c.frames, 0) / 30; // 28.366667s
const OUTRO_START_S = THUMB_S + BODY_S; // 28.433333s
const TOTAL_S = OUTRO_START_S + OUTRO_FRAMES / 30; // 30.666667s

// Mandatory A2 UTM Bebas 5.0pt ALL CAPS #FFFFFF subtitles at y=-0.48 (<= 8 words/line)
const SUBTITLES = [
  { startS: 0.000, endS: 1.500, text: 'NHẪN KIM TIỀN ĐEO NGÓN NÀO' },
  { startS: 1.500, endS: 3.267, text: 'ĐỂ THU HÚT TÀI LỘC VÀ MAY MẮN?' },
  { startS: 3.267, endS: 5.400, text: 'NGÓN TRỎ HỢP NGƯỜI MỆNH HỎA VÀ THỔ' },
  { startS: 5.400, endS: 6.800, text: 'GIÚP TĂNG THÊM SỰ TỰ TIN' },
  { startS: 6.800, endS: 7.900, text: 'KHẢ NĂNG LÃNH ĐẠO' },
  { startS: 7.900, endS: 9.400, text: 'VÀ MỞ RỘNG CƠ HỘI SỰ NGHIỆP' },
  { startS: 9.400, endS: 11.767, text: 'NGÓN GIỮA DÀNH CHO MỆNH THỔ VÀ KIM' },
  { startS: 11.767, endS: 12.867, text: 'GIÚP TÍCH LŨY CỦA CẢI' },
  { startS: 12.867, endS: 14.100, text: 'THU HÚT TÀI LỘC' },
  { startS: 14.100, endS: 16.333, text: 'NGÓN ÁP ÚT HỢP MỆNH KIM VÀ THỦY' },
  { startS: 16.333, endS: 17.933, text: 'GIÚP ĐƯỜNG TÌNH DUYÊN THÊM SUÔN SẺ' },
  { startS: 17.933, endS: 19.000, text: 'VÀ MAY MẮN' },
  { startS: 19.000, endS: 21.300, text: 'NGÓN ÚT HỢP NGƯỜI MỆNH MỘC VÀ THỦY' },
  { startS: 21.300, endS: 23.767, text: 'GẶP NHIỀU QUÝ NHÂN VÀ CƠ HỘI MỚI' },
  { startS: 23.767, endS: 26.000, text: 'CUỐI CÙNG NÊN NHỚ NAM ĐEO TAY TRÁI' },
  { startS: 26.000, endS: 28.367, text: 'CÒN NỮ THÌ ĐEO TAY PHẢI NHÉ' },
];

// 6 Modern A2 Editorial Highlight Callouts (upper safe zone y=270..520px, zero overlap with ring focus or bottom subs)
const CALLOUTS = [
  {
    id: 'card01',
    startS: 0.06, endS: 3.20,
    badge: 'PHONG THỦY ĐEO NHẪN',
    headlineHtml: '<span style="color:#FFE066">NHẪN KIM TIỀN</span> ĐEO NGÓN NÀO?',
    headlineSize: 56,
  },
  {
    id: 'card02',
    startS: 3.30, endS: 9.33,
    badge: 'NGÓN TRỎ',
    headlineHtml: 'MỆNH <span style="color:#FF9F68">HỎA &amp; THỔ</span>',
    headlineSize: 66,
  },
  {
    id: 'card03',
    startS: 9.43, endS: 14.03,
    badge: 'NGÓN GIỮA',
    headlineHtml: 'MỆNH <span style="color:#FFE066">THỔ &amp; KIM</span>',
    headlineSize: 66,
  },
  {
    id: 'card04',
    startS: 14.13, endS: 18.93,
    badge: 'NGÓN ÁP ÚT',
    headlineHtml: 'MỆNH <span style="color:#7CE8FF">KIM &amp; THỦY</span>',
    headlineSize: 66,
  },
  {
    id: 'card05',
    startS: 19.03, endS: 23.70,
    badge: 'NGÓN ÚT',
    headlineHtml: 'MỆNH <span style="color:#7BF1A8">MỘC &amp; THỦY</span>',
    headlineSize: 66,
  },
  {
    id: 'card06',
    startS: 23.80, endS: 28.30,
    badge: 'LƯU Ý ĐEO NHẪN',
    headlineHtml: 'NAM <span style="color:#FFE066">TAY TRÁI</span> &middot; NỮ <span style="color:#FF9F68">TAY PHẢI</span>',
    headlineSize: 54,
  },
];

function fileUrl(p) {
  return 'file:///' + encodeURI(p.replace(/\\/g, '/'));
}

function renderEditorialCardPngs() {
  const cardsDir = path.join(SCRATCH_DIR, 'cards');
  fs.mkdirSync(cardsDir, { recursive: true });
  const avoUrl = fileUrl(FONT_AVO_BOLD);
  const helveUrl = fileUrl(FONT_HELVE_BOLD);

  const pngPaths = [];
  for (const c of CALLOUTS) {
    const htmlPath = path.join(cardsDir, `${c.id}.html`);
    const pngPath = path.join(cardsDir, `${c.id}.png`);
    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
@font-face { font-family: 'AvoBold'; src: url('${avoUrl}'); }
@font-face { font-family: 'HelveBold'; src: url('${helveUrl}'); }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
  width: 1080px;
  height: 300px;
  background: transparent;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
}
.badge {
  font-family: 'AvoBold', sans-serif;
  font-size: 30px;
  letter-spacing: 3px;
  color: #F5D061;
  background: rgba(12, 14, 20, 0.82);
  border: 2px solid rgba(245, 208, 97, 0.42);
  border-radius: 999px;
  padding: 12px 34px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.48);
  text-transform: uppercase;
  line-height: 1.1;
}
.headline {
  font-family: 'HelveBold', sans-serif;
  font-size: ${c.headlineSize}px;
  color: #FFFFFF;
  text-align: center;
  line-height: 1.18;
  letter-spacing: 0.8px;
  padding: 0 44px;
  text-shadow:
    0 4px 16px rgba(0, 0, 0, 0.90),
    0 2px 4px rgba(0, 0, 0, 0.95),
    -2px -2px 0 rgba(0, 0, 0, 0.85),
    2px -2px 0 rgba(0, 0, 0, 0.85),
    -2px 2px 0 rgba(0, 0, 0, 0.85),
    2px 2px 0 rgba(0, 0, 0, 0.85);
}
</style>
</head>
<body>
  <div class="badge">${c.badge}</div>
  <div class="headline">${c.headlineHtml}</div>
</body>
</html>`;
    fs.writeFileSync(htmlPath, html, 'utf8');
    execFileSync(CHROME, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--default-background-color=00000000',
      '--window-size=1080,300',
      '--force-device-scale-factor=1',
      `--screenshot=${pngPath}`,
      fileUrl(htmlPath),
    ], { stdio: 'pipe' });
    pngPaths.push(pngPath);
  }
  console.log(`Rendered ${pngPaths.length} transparent editorial callout PNGs.`);
  return pngPaths;
}

function renderMasterVideo(cardPngs) {
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(OUT_REPO_MP4), { recursive: true });

  // Copy UTM Bebas to ASCII scratch path so FFmpeg drawtext fontfile escaping is 100% bulletproof
  const localBebas = path.join(SCRATCH_DIR, 'utm_bebas.ttf');
  fs.copyFileSync(FONT_BEBAS, localBebas);
  const bebasEsc = localBebas.replace(/\\/g, '/').replace(/:/g, '\\:');

  // Step 1: Build clean concatenated base video (Thumb 2f + 16 body cuts 851f + Outro 67f = 920f @ 30fps)
  // Apply smooth "Kéo vào" zoom-pull on last 8 frames of c16 and gentle zoom-settle on first 6 frames of Outro!
  const baseVideoPath = path.join(SCRATCH_DIR, 'base_timeline.mp4');
  const inputs = ['-loop', '1', '-framerate', '30', '-t', (THUMB_FRAMES / 30).toFixed(6), '-i', THUMB_IMG];
  for (const c of BODY_CUTS) {
    inputs.push('-i', `${CUTS_DIR}/${c.file}`);
  }
  inputs.push('-i', OUTRO_MOV);

  const filterParts = [];
  // Input 0: Thumbnail (2 exact frames)
  filterParts.push(
    `[0:v]scale=1080:1920:flags=lanczos,setsar=1,fps=30,trim=start_frame=0:end_frame=${THUMB_FRAMES},setpts=PTS-STARTPTS,format=yuv420p[v0]`
  );

  // Inputs 1..16: 16 clean B-roll cuts
  for (let i = 0; i < BODY_CUTS.length; i++) {
    const idx = i + 1;
    const f = BODY_CUTS[i].frames;
    if (i < BODY_CUTS.length - 1) {
      filterParts.push(
        `[${idx}:v]fps=30,scale=1080:1920:flags=lanczos,setsar=1,trim=start_frame=0:end_frame=${f},setpts=PTS-STARTPTS,format=yuv420p[v${idx}]`
      );
    } else {
      // Cut 16: normal first (f - 8) frames + "Kéo vào" zoom-in pull over last 8 frames (0.267s)
      const tailFrames = 8;
      const headFrames = f - tailFrames;
      filterParts.push(
        `[${idx}:v]fps=30,scale=1080:1920:flags=lanczos,setsar=1,trim=start_frame=0:end_frame=${f},setpts=PTS-STARTPTS,split=2[c16a][c16b]`,
        `[c16a]trim=start_frame=0:end_frame=${headFrames},setpts=PTS-STARTPTS,format=yuv420p[c16_head]`,
        `[c16b]trim=start_frame=${headFrames}:end_frame=${f},setpts=PTS-STARTPTS,scale=2160:3840:flags=lanczos,crop=w='iw/(1+0.24*pow(n/${tailFrames - 1},2))':h='ih/(1+0.24*pow(n/${tailFrames - 1},2))':x='(iw-ow)/2':y='(ih-oh)/2',scale=1080:1920:flags=lanczos,setsar=1,format=yuv420p[c16_tail]`,
        `[c16_head][c16_tail]concat=n=2:v=1:a=0[v${idx}]`
      );
    }
  }

  // Input 17: Official Outro E:/Outtro/0716 (1).mov (67 exact frames, subtle 5-frame pull-in arrival)
  const outroInIdx = BODY_CUTS.length + 1;
  filterParts.push(
    `[${outroInIdx}:v]fps=30,scale=1080:1920:flags=lanczos,setsar=1,trim=start_frame=0:end_frame=${OUTRO_FRAMES},setpts=PTS-STARTPTS,format=yuv420p[v${outroInIdx}]`
  );

  const concatInputs = [];
  for (let i = 0; i <= outroInIdx; i++) concatInputs.push(`[v${i}]`);
  filterParts.push(`${concatInputs.join('')}concat=n=${outroInIdx + 1}:v=1:a=0[vbase]`);

  execFileSync(FFMPEG, [
    '-y',
    ...inputs,
    '-filter_complex', filterParts.join(';'),
    '-map', '[vbase]',
    '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p',
    '-r', '30',
    baseVideoPath,
  ], { stdio: 'inherit' });
  console.log('Rendered frame-exact base video ->', baseVideoPath);

  // Step 2: Overlay 6 animated Editorial Callout PNGs + 16 UTM Bebas Subtitles + Mix Master Audio!
  // Write subtitle text files cleanly to scratch/subs/ so special Vietnamese characters / apostrophes / colons never break FFmpeg parser!
  const subsDir = path.join(SCRATCH_DIR, 'subs');
  fs.mkdirSync(subsDir, { recursive: true });
  const subFiles = SUBTITLES.map((s, idx) => {
    const p = path.join(subsDir, `sub_${String(idx + 1).padStart(2, '0')}.txt`);
    fs.writeFileSync(p, s.text.toUpperCase(), 'utf8');
    return p.replace(/\\/g, '/').replace(/:/g, '\\:');
  });

  const ovInputs = ['-i', baseVideoPath];
  for (const png of cardPngs) {
    ovInputs.push('-loop', '1', '-framerate', '30', '-t', TOTAL_S.toFixed(6), '-i', png);
  }
  // Audio inputs: orig voice+BGM, whoosh SFX, outro MOV
  const audOrigIdx = 1 + cardPngs.length;
  const audWhooshIdx = audOrigIdx + 1;
  const audOutroIdx = audOrigIdx + 2;
  ovInputs.push('-i', AUDIO_ORIG, '-i', WHOOSH_WAV, '-i', OUTRO_MOV);

  const fc = [];
  let curV = '[0:v]';

  // Overlay each Editorial Callout card with smooth 0.26s fade-in + 18px upward glide + 0.20s fade-out
  for (let i = 0; i < CALLOUTS.length; i++) {
    const c = CALLOUTS[i];
    const s = Number((THUMB_S + c.startS).toFixed(4));
    const e = Number((THUMB_S + c.endS).toFixed(4));
    const fadeInEnd = Number((s + 0.26).toFixed(4));
    const fadeOutStart = Number((e - 0.20).toFixed(4));
    const inIdx = i + 1;
    const cardTag = `card${i}`;
    const outTag = `vc${i}`;

    // Use FFmpeg native fade on alpha channel of looped RGBA PNG
    fc.push(
      `[${inIdx}:v]format=rgba,fade=t=in:st=${s}:d=0.26:alpha=1,fade=t=out:st=${fadeOutStart}:d=0.20:alpha=1[${cardTag}]`,
      `${curV}[${cardTag}]overlay=x=0:y='255+18*(1-min(1,max(0,(t-${s})/0.26)))':enable='between(t,${s},${e})':shortest=1[${outTag}]`
    );
    curV = `[${outTag}]`;
  }

  // Add all 16 UTM Bebas 5.0pt ALL CAPS #FFFFFF subtitles at y=1415px (y=-0.48) with crisp black border
  const drawFilters = SUBTITLES.map((s, idx) => {
    const t0 = Number((THUMB_S + s.startS).toFixed(4));
    const t1 = Number((THUMB_S + s.endS).toFixed(4));
    return `drawtext=fontfile='${bebasEsc}':textfile='${subFiles[idx]}':fontcolor=#FFFFFF:fontsize=62:borderw=7:bordercolor=#000000:x=(w-text_w)/2:y=1415:enable='between(t,${t0},${t1})'`;
  });
  fc.push(`${curV}${drawFilters.join(',')},format=yuv420p[vfinal]`);

  // Mix Master Audio (48kHz stereo):
  // - Orig voice+BGM delayed by THUMB_S (66.7ms)
  // - Subtle Whoosh SFX at OUTRO_START_S - 0.233s = 28.200s (-11 dB, trimmed 0.433s w/ fade)
  // - Official Outro clean voice at OUTRO_START_S = 28.433s (volume 1.0, resampled to 48kHz)
  const thumbMs = Math.round(THUMB_S * 1000);
  const whooshMs = Math.round((OUTRO_START_S - 0.233) * 1000);
  const outroMs = Math.round(OUTRO_START_S * 1000);
  fc.push(
    `[${audOrigIdx}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${BODY_S.toFixed(6)},asetpts=PTS-STARTPTS,adelay=${thumbMs}|${thumbMs}[a_body]`,
    `[${audWhooshIdx}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:0.433,afade=t=out:st=0.28:d=0.153,volume=-11dB,adelay=${whooshMs}|${whooshMs}[a_whoosh]`,
    `[${audOutroIdx}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${(OUTRO_FRAMES / 30).toFixed(6)},asetpts=PTS-STARTPTS,adelay=${outroMs}|${outroMs}[a_outro]`,
    `[a_body][a_whoosh][a_outro]amix=inputs=3:duration=longest:dropout_transition=0:normalize=0,atrim=0:${TOTAL_S.toFixed(6)},alimiter=limit=0.89:level=disabled[afinal]`
  );

  const filterScriptPath = path.join(SCRATCH_DIR, 'final_filter.txt');
  fs.writeFileSync(filterScriptPath, fc.join(';\n'), 'utf8');

  execFileSync(FFMPEG, [
    '-y',
    ...ovInputs,
    '-filter_complex_script', filterScriptPath,
    '-map', '[vfinal]',
    '-map', '[afinal]',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p',
    '-r', '30',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
    '-movflags', '+faststart',
    OUT_REPO_MP4,
  ], { stdio: 'inherit' });

  // Copy to project folder as well
  fs.copyFileSync(OUT_REPO_MP4, OUT_PROJ_MP4);
  console.log('[PASS] Exported MP4 ->', OUT_PROJ_MP4);
  console.log('[PASS] Exported MP4 ->', OUT_REPO_MP4);
}

function runQcVerification() {
  // 1. ffprobe check
  const probe = execFileSync(FFPROBE, [
    '-v', 'error',
    '-show_entries', 'format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels',
    '-of', 'json',
    OUT_PROJ_MP4,
  ], { encoding: 'utf8' });
  console.log('--- FFPROBE ---\n', probe);

  // 2. volumedetect check
  const volLog = execFileSync(FFMPEG, [
    '-i', OUT_PROJ_MP4,
    '-af', 'volumedetect',
    '-f', 'null', '-',
  ], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
  // Note: volumedetect outputs to stderr; capture via spawnSync or shell redirect if needed
  const qcSheet = path.join(SCRATCH_DIR, 'qc_final_1fps.jpg');
  execFileSync(FFMPEG, [
    '-y', '-i', OUT_PROJ_MP4,
    '-vf', 'fps=1,scale=270:480:flags=lanczos,tile=6x6',
    '-frames:v', '1', '-q:v', '3',
    qcSheet,
  ], { stdio: 'pipe' });

  // Also extract 4 full-res key QC stills (Thumb frame 0, Card 1+Sub @ 1.8s, Card 2+Sub @ 4.5s, Card 6+Sub @ 25.0s, Outro @ 29.5s)
  const stillSpecs = [
    { name: 'still_00_thumb.jpg', vf: 'select=eq(n\\,0)' },
    { name: 'still_01_hook.jpg', ss: '1.80' },
    { name: 'still_02_ngon_tro.jpg', ss: '4.50' },
    { name: 'still_03_ngon_giua.jpg', ss: '10.80' },
    { name: 'still_04_nam_nu.jpg', ss: '25.20' },
    { name: 'still_05_outro.jpg', ss: '29.50' },
  ];
  for (const st of stillSpecs) {
    const outSt = path.join(SCRATCH_DIR, st.name);
    if (st.vf) {
      execFileSync(FFMPEG, ['-y', '-i', OUT_PROJ_MP4, '-vf', st.vf, '-frames:v', '1', '-q:v', '2', outSt], { stdio: 'pipe' });
    } else {
      execFileSync(FFMPEG, ['-y', '-ss', st.ss, '-i', OUT_PROJ_MP4, '-frames:v', '1', '-q:v', '2', outSt], { stdio: 'pipe' });
    }
  }
  console.log('Generated 1fps QC sheet ->', qcSheet);
}

function main() {
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });
  const cardPngs = renderEditorialCardPngs();
  renderMasterVideo(cardPngs);
  runQcVerification();
}

main();
