import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SCRATCH_DIR =
  'C:/Users/dochu/.gemini/antigravity/brain/85e27e87-2d77-4ab0-9047-0d83658be22b/scratch';
const ORIG_DIR = `${SCRATCH_DIR}/orig_1214_2`;
const OUT_DIR = `${SCRATCH_DIR}/build_1214_2_modelA`;
const QC_GRID_PATH = `${SCRATCH_DIR}/qc_1214_2_modelA_all26.jpg`;
const QC_EDGES_A_PATH = `${SCRATCH_DIR}/qc_1214_2_modelA_edges_A.jpg`;
const QC_EDGES_B_PATH = `${SCRATCH_DIR}/qc_1214_2_modelA_edges_B.jpg`;

const TARGET_DURATION_US = 62900000;
const CHUNK_MAX_BYTES = 14500;
const SEED_LABEL = '1214-2-hoa-anh-dao-modelA-v4';
const MASK_EFFECT_PATH =
  'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/1068046536/4c6a0ef5de6a844342d40330e00c59eb';

const FFMPEG_BIN =
  'd:/video AI/huyk-vien-chi-bao/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const FFPROBE_BIN =
  'D:/video AI/huyk-vien-chi-bao/video-studio/node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';

// Exact verified paths (15 unique 100% Model A fresh Douyin videos + 22 unique E: craft/HuyK videos + 5 RGBA PNG dividers)
// Model A = Yellow gold + 5 hearts with pale baby-pink upper lobe + clear white teardrop lower tip + white pavé rim + hollow center + 5 gold beads
const MEDIA_PATHS = {
  // 15 Fresh Douyin Model A downloads (100% verified exact match, zero text)
  DY05: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_fresh/dy05_7506701760799575333_zds_macro.mp4',
  DY02: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_fresh/dy02_7526169125229759770_box_hand.mp4',
  MA01: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma01_7528353139070602506.mp4',
  MA03: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma03_7633060354301398291.mp4',
  MA04: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma04_7645956837723868467.mp4',
  MA05: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma05_7652592684334468392.mp4',
  MA06: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma06_7669688438521695498.mp4',
  MA07: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma07_7689937368652758184.mp4',
  MA08: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma08_7691251826334747954.mp4',
  MA09: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma09_7695687011390278975.mp4',
  MA10: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma10_7677300254966482530.mp4',
  MA11: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma11_7644059196786248996.mp4',
  MA12: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma12_7696782665286028544.mp4',
  MA13: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma13_7694971659891084584.mp4',
  MA14: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/douyin_modelA/ma14_7696060042251947302.mp4',

  // E: Gold Craft, Gemstone Setting & HuyK Workshop/Showroom (strict chronological goldsmith flow)
  DT_05: 'E:/Stock huyk/xem điện thoại/260826_ST_HK_HuyK-xem-dien-thoai_MDA04_05.mov',
  DT_02: 'E:/Stock huyk/xem điện thoại/260826_ST_HK_HuyK-xem-dien-thoai_MDA04_02.mov',
  HK_3D_3: 'E:/Chế tác có Huyk/ONLY HUYK/1. Thiet ke 3D/261010_ST_HK_Thiet-ke-3D_DTA01_11.mp4',
  DOVANG_4: 'E:/Chế tác có Huyk/STOCK ALL/2. Do vang/261010_ST_Do-vang_DTA01_12.mp4',
  NUNG_4: 'E:/Chế tác có Huyk/STOCK ALL/3. Nung/261010_ST_Nung_DTA01_12.mp4',
  HK_NUNG_1: 'E:/Chế tác có Huyk/ONLY HUYK/5. Nung/261010_ST_HK_Nung_DTA01_1.mp4',
  D400_4_KHO: 'E:/Chế tác VCB VN/Dây chuyền/D400544-V_Dây chuyền Bạc S925 đính Moissanite/260603_CT_D400544-V_Dây chuyền Bạc S925 đính Moissanite_DTA01/4. Khò đập/260603_CTX_D400544-V_Day-chuyen-bac-S925-Moissanite_Kho-dap_DTA01_1.mp4',
  D400_5_UON: 'E:/Chế tác VCB VN/Dây chuyền/D400544-V_Dây chuyền Bạc S925 đính Moissanite/260603_CT_D400544-V_Dây chuyền Bạc S925 đính Moissanite_DTA01/5. Uốn hàn mặt đá/260603_CTX_D400544-V_Day-chuyen-bac-S925-Moissanite_Uon-han-mat-da_DTA01_1.mp4',
  D400_6_VIEN: 'E:/Chế tác VCB VN/Dây chuyền/D400544-V_Dây chuyền Bạc S925 đính Moissanite/260603_CT_D400544-V_Dây chuyền Bạc S925 đính Moissanite_DTA01/6. Uốn viền/260603_CTX_D400544-V_Day-chuyen-bac-S925-Moissanite_Uon-vien_DTA01_1.mp4',
  D400_7_CUA: 'E:/Chế tác VCB VN/Dây chuyền/D400544-V_Dây chuyền Bạc S925 đính Moissanite/260603_CT_D400544-V_Dây chuyền Bạc S925 đính Moissanite_DTA01/7. Cưa bạc thừa/260603_CTX_D400544-V_Day-chuyen-bac-S925-Moissanite_Cua-bac-thua_DTA01_1.mp4',
  D400_8_HAN: 'E:/Chế tác VCB VN/Dây chuyền/D400544-V_Dây chuyền Bạc S925 đính Moissanite/260603_CT_D400544-V_Dây chuyền Bạc S925 đính Moissanite_DTA01/8. Định hình/260603_CTX_D400544-V_Day-chuyen-bac-S925-Moissanite_Han-dap-dinh-hinh_DTA01_1.mp4',
  HK_HAN_2: 'E:/Chế tác có Huyk/ONLY HUYK/33. Han/261030_ST_HK_Han_DTA01_2.mov',
  LASER_1: 'E:/Chế tác có Huyk/STOCK ALL/35. May han laser/261010_ST_May-han-laser_DTA01_1.mov',
  HK_DUA_2: 'E:/Chế tác có Huyk/ONLY HUYK/18. Dua/261010_ST_HK_Dua_DTA01_10.mp4',
  GAPDA_2: 'E:/Chế tác có Huyk/STOCK ALL/20. Gap da/261010_ST_Gap-da_DTA01_10.mp4',
  GAPDA_4: 'E:/Chế tác có Huyk/STOCK ALL/20. Gap da/261010_ST_Gap-da_DTA01_12.mp4',
  HK_GANDA_2: 'E:/Chế tác có Huyk/ONLY HUYK/15. Gan da/261010_ST_HK_Gan-da_DTA01_10.mp4',
  HK_BONG_1: 'E:/Chế tác có Huyk/ONLY HUYK/10. Danh bong tay/261010_ST_HK_Danh-bong-tay_DTA01_1.mp4',
  ST_LAU_1: 'E:/Stock huyk/260826_ST_HK_HuyK-cam-khan-lau-trang-suc/260826_ST_HK_HuyK-cam-khan-lau-trang-suc_MDA04_01.mov',
  HK_NGAM_2: 'E:/Chế tác có Huyk/ONLY HUYK/4. Ngam san pham/261010_ST_HK_Ngam-san-pham_DTA01_10.mov',
  HK_NGAM_1: 'E:/Chế tác có Huyk/ONLY HUYK/4. Ngam san pham/261010_ST_HK_Ngam-san-pham_DTA01_1.mov',
  ST_TV_1: 'E:/Stock huyk/260628_ST_HK_HuyK-cam-san-pham-tu-van-cho-khach-tai-quay/260628_ST_HK_HuyK-cam-san-pham-tu-van-cho-khach-tai-quay_MDA04_01.mp4',

  // Custom RGBA 1080x1920 Luxury Champagne-Gold Divider PNGs (Track 4)
  OV_2DANG_50: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/overlays/divider_2dang_50.png',
  OV_CHETAC_45: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/overlays/divider_chetac_45.png',
  OV_GOLD_50: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/overlays/divider_gold_50.png',
  OV_GOLD_45: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/overlays/divider_gold_45.png',
  OV_TRIPTYCH: 'D:/K4/T12/14/A4 - dây chuyền hoa anh đào 2 dáng/overlays/divider_gold_triptych.png',
};

// 26 Storytelling Beats totaling EXACTLY 62,900,000 us (62.900s)
// Every video source key is used AT MOST ONCE across the entire project (<= 1 use per file)!
const BEATS = [
  // ACT I — 2-IN-1 HERO HOOK (0.000s -> 4.133s)
  {
    label: 'Hero Sakura 1080p',
    durUs: 2000000,
    layout: 'full',
    t1: { key: 'DY05', srcStartUs: 100000, scale: 1.06, ty: 0.0, flipH: false },
  },
  {
    label: 'SPLIT1 2in1 Dual',
    durUs: 2133333,
    layout: 'split50',
    t1: { key: 'MA03', srcStartUs: 2050000, scale: 1.06, ty: -0.46, flipH: false }, // Bottom: 720p unfolded 5 Model A hearts across fingers
    t2: { key: 'DY02', srcStartUs: 7500000, scale: 1.04, ty: 0.46, flipH: false, mask: { seamFrac: 0.50, feather: 0.006 } }, // Top: 1080p folded Model A sakura draped on palm
    t4: 'OV_2DANG_50',
  },

  // ACT II — CUSTOMER STORY + CHRONOLOGICAL GOLD CRAFTING (4.133s -> 24.300s)
  {
    label: 'HuyK Phone Msg 4K',
    durUs: 2066667,
    layout: 'full',
    t1: { key: 'DT_05', srcStartUs: 3000000, scale: 1.04, ty: 0.0, flipH: false },
  },
  {
    label: 'SPLIT2 Gold+3D',
    durUs: 2300000,
    layout: 'split45',
    t1: { key: 'HK_3D_3', srcStartUs: 11000000, scale: 1.04, ty: -0.36, flipH: false }, // Bottom: HuyK 3D floral CAD
    t2: { key: 'DOVANG_4', srcStartUs: 1600000, scale: 1.04, ty: 0.50, flipH: false, mask: { seamFrac: 0.45, feather: 0.006 } }, // Top: Pour yellow gold nuggets
    t4: 'OV_CHETAC_45',
  },
  {
    label: 'Molten Gold VCB',
    durUs: 2400000,
    layout: 'full',
    t1: { key: 'NUNG_4', srcStartUs: 15000000, scale: 1.04, ty: 0.0, flipH: false },
  },
  {
    label: 'SPLIT3 Torch Duo',
    durUs: 2400000,
    layout: 'split45',
    t1: { key: 'HK_NUNG_1', srcStartUs: 2200000, scale: 1.04, ty: -0.36, flipH: false }, // Bottom: HuyK torching
    t2: { key: 'D400_4_KHO', srcStartUs: 7000000, scale: 1.06, ty: 0.44, flipH: false, mask: { seamFrac: 0.45, feather: 0.006 } }, // Top: Annealing gold strips
    t4: 'OV_GOLD_45',
  },
  {
    label: 'Gold Bend Macro',
    durUs: 2100000,
    layout: 'full',
    t1: { key: 'D400_5_UON', srcStartUs: 2500000, scale: 1.06, ty: 0.0, flipH: false },
  },
  {
    label: 'Gold Bezel Shape',
    durUs: 2100000,
    layout: 'full',
    t1: { key: 'D400_6_VIEN', srcStartUs: 6200000, scale: 1.06, ty: 0.0, flipH: true },
  },
  {
    label: 'SPLIT4 Saw+HuyK',
    durUs: 2100000,
    layout: 'split50',
    t1: { key: 'HK_HAN_2', srcStartUs: 5000000, scale: 1.04, ty: -0.42, flipH: false }, // Bottom: 4K HuyK crafting side-profile
    t2: { key: 'D400_7_CUA', srcStartUs: 2000000, scale: 1.06, ty: 0.46, flipH: false, mask: { seamFrac: 0.50, feather: 0.006 } }, // Top: Sawing gold mount
    t4: 'OV_GOLD_50',
  },
  {
    label: 'Gold Torch Solder',
    durUs: 2300000,
    layout: 'full',
    t1: { key: 'D400_8_HAN', srcStartUs: 3500000, scale: 1.05, ty: 0.0, flipH: false },
  },
  {
    label: 'SPLIT5 Laser+File',
    durUs: 2400000,
    layout: 'split45',
    t1: { key: 'HK_DUA_2', srcStartUs: 12000000, scale: 1.04, ty: -0.38, flipH: false }, // Bottom: 2K HuyK filing
    t2: { key: 'LASER_1', srcStartUs: 12000000, scale: 1.05, ty: 0.50, flipH: false, mask: { seamFrac: 0.45, feather: 0.006 } }, // Top: 4K Laser microscope gold
    t4: 'OV_GOLD_45',
  },

  // ACT III — GIFT REVEAL & GEMSTONE SPARKLE CLIMAX (24.300s -> 44.600s) — 100% MODEL A!
  {
    label: 'Black Velvet 1080p',
    durUs: 2500000,
    layout: 'full',
    t1: { key: 'MA11', srcStartUs: 4100000, scale: 1.04, ty: 0.0, flipH: false }, // 1080p Model A gleaming on jet-black background
  },
  {
    label: 'Neck 2in1 Live',
    durUs: 3300000,
    layout: 'full',
    t1: { key: 'MA05', srcStartUs: 5550000, scale: 1.05, ty: 0.0, flipH: false }, // 720p collarbone flower -> 5 unfolded hearts
  },
  {
    label: 'Wrist & Neck Linen',
    durUs: 3300000,
    layout: 'full',
    t1: { key: 'MA09', srcStartUs: 2950000, scale: 1.05, ty: 0.0, flipH: true }, // 720p wrist -> cream linen collarbone -> macro
  },
  {
    label: 'SPLIT6 Gem+Set',
    durUs: 2100000,
    layout: 'split50',
    t1: { key: 'HK_GANDA_2', srcStartUs: 10000000, scale: 1.04, ty: -0.42, flipH: false }, // Bottom: 2K HuyK setting stones
    t2: { key: 'GAPDA_2', srcStartUs: 17200000, scale: 1.04, ty: 0.54, flipH: false, mask: { seamFrac: 0.50, feather: 0.006 } }, // Top: 2K Tweezers pink faceted stone
    t4: 'OV_GOLD_50',
  },
  {
    label: 'White Pave Gem 2K',
    durUs: 2000000,
    layout: 'full',
    t1: { key: 'GAPDA_4', srcStartUs: 13500000, scale: 1.05, ty: 0.0, flipH: false },
  },
  {
    label: 'TRIPTYCH 3-Band',
    durUs: 2400000,
    layout: 'triptych',
    t1: { key: 'MA07', srcStartUs: 4850000, scale: 1.04, ty: -0.64, flipH: false }, // Bottom 33%: Collarbone Model A flower -> 5 hearts
    t2: { key: 'MA13', srcStartUs: 5100000, scale: 1.06, ty: 0.02, flipH: false, mask: { seamFrac: 0.667, feather: 0.006 } }, // Middle 34%: 720p 5 unfolded Model A hearts on hand
    t3: { key: 'MA12', srcStartUs: 5100000, scale: 1.06, ty: 0.65, flipH: false, mask: { seamFrac: 0.333, feather: 0.006 } }, // Top 33%: 720p sparkling Model A flower on fingers
    t4: 'OV_TRIPTYCH',
  },
  {
    label: 'Starlight Box 720p',
    durUs: 2500000,
    layout: 'full',
    t1: { key: 'MA04', srcStartUs: 1500000, scale: 1.06, ty: 0.0, flipH: false }, // 720p starburst sparkles in black luxury box ("như ngàn vì sao")
  },
  {
    label: 'Wrist Glow Macro',
    durUs: 2200000,
    layout: 'full',
    t1: { key: 'MA06', srcStartUs: 5650000, scale: 1.06, ty: 0.0, flipH: false }, // 720p sharp Model A macro on wrist
  },

  // ACT IV — EMOTIONAL PEAK, FINISHING & FINALE (44.600s -> 62.900s) — 100% MODEL A!
  {
    label: 'SPLIT7 Feather',
    durUs: 2800000,
    layout: 'feather50',
    t1: { key: 'HK_BONG_1', srcStartUs: 18000000, scale: 1.02, ty: -0.34, flipH: false }, // Bottom: 2K HuyK hand-polishing
    t2: { key: 'MA10', srcStartUs: 5050000, scale: 1.06, ty: 0.42, flipH: false, mask: { seamFrac: 0.50, feather: 0.26 } }, // Top: Pastel ribbon collarbone Model A (feathered!)
  },
  {
    label: 'SPLIT8 Hearts+Wipe',
    durUs: 2800000,
    layout: 'split50',
    t1: { key: 'ST_LAU_1', srcStartUs: 4000000, scale: 1.04, ty: -0.42, flipH: false }, // Bottom: 4K HuyK wiping finished jewelry
    t2: { key: 'MA01', srcStartUs: 12400000, scale: 1.06, ty: 0.46, flipH: false, mask: { seamFrac: 0.50, feather: 0.006 } }, // Top: Steady collarbone wearing 5 unfolded Model A hearts
    t4: 'OV_GOLD_50',
  },
  {
    label: 'HuyK Admire 4K',
    durUs: 2800000,
    layout: 'full',
    t1: { key: 'HK_NGAM_2', srcStartUs: 6000000, scale: 1.04, ty: 0.0, flipH: false },
  },
  {
    label: 'Macro Fingers MA',
    durUs: 1600000,
    layout: 'full',
    t1: { key: 'MA08', srcStartUs: 1300000, scale: 1.06, ty: 0.0, flipH: false }, // Crisp Model A flower on fingers
  },
  {
    label: 'VCB Showroom 4K',
    durUs: 3000000,
    layout: 'full',
    t1: { key: 'ST_TV_1', srcStartUs: 5000000, scale: 1.04, ty: 0.0, flipH: false },
  },
  {
    label: 'Light on Hand 2in1',
    durUs: 2600000,
    layout: 'full',
    t1: { key: 'MA14', srcStartUs: 5900000, scale: 1.06, ty: 0.0, flipH: false }, // 720p glowing Model A on palm -> 5 hearts on hand ("một ánh sáng trên tay")
  },
  {
    label: 'SPLIT9 Finale CTA',
    durUs: 2700000,
    layout: 'split50',
    t1: { key: 'DT_02', srcStartUs: 3000000, scale: 1.04, ty: -0.44, flipH: false }, // Bottom: 4K HuyK black polo checking messages at VCB glass counter (distinct outfit & setting!)
    t2: { key: 'HK_NGAM_1', srcStartUs: 4000000, scale: 1.06, ty: 0.56, flipH: false, mask: { seamFrac: 0.50, feather: 0.006 } }, // Top: 4K HuyK warm studio admire (hands cleanly raised above gold seam!)
    t4: 'OV_GOLD_50',
  },
];

function maskCenterY(seamFrac, transformY, scale) {
  return -((2 * seamFrac - (1 - transformY)) / scale);
}

function probeMedia(filePath) {
  const isPhoto = /\.(png|jpg|jpeg|webp)$/i.test(filePath);
  const j = JSON.parse(
    execFileSync(
      FFPROBE_BIN,
      ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', filePath],
      { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] },
    ),
  );
  const vs = j.streams.find((s) => s.codec_type === 'video');
  const as = j.streams.find((s) => s.codec_type === 'audio');
  return {
    path: filePath,
    isPhoto,
    width: vs.width,
    height: vs.height,
    durUs: isPhoto ? 10800000000 : Math.floor(parseFloat(j.format.duration) * 1_000_000),
    hasAudio: Boolean(as),
  };
}

function createUuidGenerator(seedLabel, existingIds) {
  let counter = 1;
  return () => {
    while (true) {
      const hash = crypto
        .createHash('sha256')
        .update(`${seedLabel}:${counter++}`)
        .digest('hex')
        .toUpperCase();
      const uuid = `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16).toLowerCase()}-A${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
      if (!existingIds.has(uuid)) {
        existingIds.add(uuid);
        return uuid;
      }
    }
  };
}

function collectAllIds(obj, out = new Set()) {
  if (!obj || typeof obj !== 'object') return out;
  if (Array.isArray(obj)) {
    for (const item of obj) collectAllIds(item, out);
    return out;
  }
  if (typeof obj.id === 'string' && obj.id) out.add(obj.id);
  for (const val of Object.values(obj)) {
    if (val && typeof val === 'object') collectAllIds(val, out);
  }
  return out;
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function md5Hex(str) {
  return crypto.createHash('md5').update(str).digest('hex');
}

function normPath(p) {
  return String(p || '').replace(/\\/g, '/').toLowerCase();
}

function splitJsonAtSafeCommas(jsonStr, maxBytes) {
  const chunks = [];
  let start = 0;
  let lastSafeSplit = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < jsonStr.length; i++) {
    const ch = jsonStr[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\' && inString) {
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (!inString && ch === ',') {
      const candidateLen = Buffer.byteLength(jsonStr.slice(start, i + 1), 'utf8');
      if (candidateLen <= maxBytes) {
        lastSafeSplit = i + 1;
      } else {
        if (lastSafeSplit <= start) {
          throw new Error(`Single JSON token exceeds maxBytes=${maxBytes} near offset ${start}`);
        }
        chunks.push(jsonStr.slice(start, lastSafeSplit));
        start = lastSafeSplit;
        lastSafeSplit = Buffer.byteLength(jsonStr.slice(start, i + 1), 'utf8') <= maxBytes ? i + 1 : -1;
      }
    }
  }
  if (start < jsonStr.length) {
    const tail = jsonStr.slice(start);
    if (Buffer.byteLength(tail, 'utf8') > maxBytes) {
      if (lastSafeSplit > start) {
        chunks.push(jsonStr.slice(start, lastSafeSplit));
        chunks.push(jsonStr.slice(lastSafeSplit));
      } else {
        throw new Error(`Final chunk exceeds maxBytes=${maxBytes}`);
      }
    } else {
      chunks.push(tail);
    }
  }
  return chunks;
}

function buildCapCutLayerFilter(inputIdx, cfg, w, h) {
  const s = cfg.scale ?? 1.0;
  const ty = cfg.ty ?? 0.0;
  const flipStr = cfg.flipH ? 'hflip,' : '';
  // Scale to fit width/height preserving aspect ratio, matching CapCut default fit-to-canvas
  // In CapCut, a portrait clip fits canvas width w (1080) or height h (1920) via cover/contain.
  // For 3:4 clip (720x960) in 1080x1920, CapCut fits width=w (1080x1440), scaled by s.
  const sw = Math.max(w, Math.round(w * s));
  const sh = Math.max(h, Math.round(h * s));
  // CapCut transform.y > 0 shifts image UP by (ty * h / 2); ty < 0 shifts image DOWN.
  const shiftY = Math.round((-ty * h) / 2);
  // Pad onto a larger canvas or place centered at (w-sw)/2, (h-sh)/2 + shiftY
  return {
    flipStr,
    sw,
    sh,
    shiftY,
  };
}

function renderQcGrids(catalog) {
  const tmpDir = path.join(OUT_DIR, 'qc_frames');
  fs.mkdirSync(tmpDir, { recursive: true });
  const W = 270;
  const H = 480;

  let cursorUs = 0;
  const beatFrames = [];
  const edgeFrames = [];

  for (let i = 0; i < BEATS.length; i++) {
    const b = BEATS[i];
    const tlStart = (cursorUs / 1_000_000).toFixed(1);
    const tlEnd = ((cursorUs + b.durUs) / 1_000_000).toFixed(1);
    cursorUs += b.durUs;

    const tag = `#${String(i + 1).padStart(2, '0')} ${b.label} (${tlStart}-${tlEnd}s)`.replace(/[:'\\]/g, '');
    const framePath = path.join(tmpDir, `beat_${String(i + 1).padStart(2, '0')}.jpg`);

    // Build FFmpeg composite accurately mimicking CapCut Track 1 + Track 2 + Track 3 + Track 4
    const inputs = ['-f', 'lavfi', '-i', `color=c=black:s=${W}x${H}:d=1`];
    const filters = ['[0:v]format=rgba[c0]'];
    let curLabel = '[c0]';
    let inIdx = 1;

    const layers = [b.t1, b.t2, b.t3].filter(Boolean);
    for (let li = 0; li < layers.length; li++) {
      const cfg = layers[li];
      const m = catalog[cfg.key];
      const midSec = (cfg.srcStartUs + b.durUs / 2) / 1_000_000;
      inputs.push('-ss', midSec.toFixed(3), '-i', m.path);

      const s = cfg.scale ?? 1.0;
      const ty = cfg.ty ?? 0.0;
      const flipStr = cfg.flipH ? 'hflip,' : '';
      // Match CapCut fit-to-frame dimensions
      const ar = m.width / m.height;
      const canvasAr = W / H;
      let fitW, fitH;
      if (ar >= canvasAr) {
        fitW = Math.round(W * s);
        fitH = Math.round((W / ar) * s);
      } else {
        fitH = Math.round(H * s);
        fitW = Math.round(H * ar * s);
      }
      fitW = Math.max(2, fitW - (fitW % 2));
      fitH = Math.max(2, fitH - (fitH % 2));
      const ox = Math.round((W - fitW) / 2);
      const oy = Math.round((H - fitH) / 2 - (ty * H) / 2);

      // Composite layer onto transparent WxH canvas, apply Tách mask if present (reset PTS to 0 so all layers align at t=0!)
      const layerRaw = `[lr${li}]`;
      const layerCanvas = `[lc${li}]`;
      filters.push(`[${inIdx}:v]setpts=PTS-STARTPTS,${flipStr}scale=${fitW}:${fitH},format=rgba${layerRaw}`);
      inputs.push('-f', 'lavfi', '-i', `color=c=black@0.0:s=${W}x${H}:d=1,format=rgba`);
      const blankIdx = inIdx + 1;
      if (cfg.mask) {
        const seamPx = Math.round(cfg.mask.seamFrac * H);
        const featherPx = Math.max(1, Math.round(cfg.mask.feather * H * 0.25));
        filters.push(
          `[${blankIdx}:v]${layerRaw}overlay=x=${ox}:y=${oy}:format=auto:shortest=1,` +
            `geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='alpha(X,Y)*clip((${seamPx + featherPx}-Y)/${Math.max(1, 2 * featherPx)},0,1)'${layerCanvas}`,
        );
      } else {
        filters.push(`[${blankIdx}:v]${layerRaw}overlay=x=${ox}:y=${oy}:format=auto:shortest=1${layerCanvas}`);
      }
      const nextLabel = `[m${li}]`;
      filters.push(`${curLabel}${layerCanvas}overlay=0:0:format=auto:shortest=1${nextLabel}`);
      curLabel = nextLabel;
      inIdx += 2;
    }

    if (b.t4) {
      inputs.push('-i', catalog[b.t4].path);
      filters.push(`[${inIdx}:v]scale=${W}:${H},format=rgba[ov]`);
      filters.push(`${curLabel}[ov]overlay=0:0:format=auto[mov]`);
      curLabel = '[mov]';
      inIdx += 1;
    }

    filters.push(
      `${curLabel}format=yuv420p,drawbox=x=0:y=0:w=${W}:h=28:color=black@0.82:t=fill,` +
        `drawtext=text='${tag}':fontcolor=yellow:fontsize=12:x=5:y=8[out]`,
    );

    execFileSync(
      FFMPEG_BIN,
      ['-y', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-frames:v', '1', '-q:v', '3', framePath],
      { stdio: 'pipe' },
    );
    beatFrames.push(framePath);

    // Also audit Start & End frames of every video layer in this beat
    for (const cfg of layers) {
      const m = catalog[cfg.key];
      for (const [kind, sec] of [
        ['S', (cfg.srcStartUs + 60000) / 1_000_000],
        ['E', (cfg.srcStartUs + b.durUs - 80000) / 1_000_000],
      ]) {
        const ef = path.join(tmpDir, `edge_${edgeFrames.length}_${cfg.key}_${kind}.jpg`);
        const eTag = `B${String(i + 1).padStart(2, '0')} ${cfg.key} ${kind} ${sec.toFixed(1)}s`;
        const flipStr = cfg.flipH ? 'hflip,' : '';
        execFileSync(
          FFMPEG_BIN,
          [
            '-y', '-ss', sec.toFixed(3), '-i', m.path, '-frames:v', '1',
            '-vf', `${flipStr}scale=160:284:force_original_aspect_ratio=increase,crop=160:284,format=yuv420p,drawbox=x=0:y=0:w=160:h=22:color=black@0.82:t=fill,drawtext=text='${eTag}':fontcolor=cyan:fontsize=11:x=3:y=5`,
            '-q:v', '4', ef,
          ],
          { stdio: 'pipe' },
        );
        edgeFrames.push(ef);
      }
    }
  }

  function tileImages(list, cols, outFile) {
    const rows = Math.ceil(list.length / cols);
    const ins = [];
    list.forEach((fp) => ins.push('-i', fp));
    const norm = list.map((_, idx) => `[${idx}:v]format=yuv420p,setsar=1[v${idx}];`).join('');
    const cat = list.map((_, idx) => `[v${idx}]`).join('');
    execFileSync(
      FFMPEG_BIN,
      ['-y', ...ins, '-filter_complex', `${norm}${cat}concat=n=${list.length}:v=1:a=0,tile=${cols}x${rows}:padding=5:color=151515[out]`, '-map', '[out]', '-q:v', '3', outFile],
      { stdio: 'pipe' },
    );
  }

  tileImages(beatFrames, 7, QC_GRID_PATH);
  const half = Math.ceil(edgeFrames.length / 2);
  tileImages(edgeFrames.slice(0, half), 8, QC_EDGES_A_PATH);
  tileImages(edgeFrames.slice(half), 8, QC_EDGES_B_PATH);
  console.log(`Rendered QC grids:\n  ${QC_GRID_PATH} (${beatFrames.length} beats)\n  ${QC_EDGES_A_PATH}\n  ${QC_EDGES_B_PATH} (${edgeFrames.length} edge frames)`);
}

function main() {
  const wantQc = process.argv.includes('--qc');
  const origDraft = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_content.json'), 'utf8'));
  const origMeta = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_meta_info.json'), 'utf8'));
  const origVirtual = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_virtual_store.json'), 'utf8'));

  // 1. Probe all media with exact ffprobe durations & verify existence
  const catalog = {};
  for (const [key, p] of Object.entries(MEDIA_PATHS)) {
    if (!fs.existsSync(p)) throw new Error(`Missing media file for ${key}: ${p}`);
    catalog[key] = probeMedia(p);
  }

  // 2. Strict validation: sumUs === TARGET_DURATION_US, bounds safe, ZERO video file reuse (<= 1 use!)
  let sumUs = 0;
  const usedVideoKeys = new Set();
  for (let i = 0; i < BEATS.length; i++) {
    const b = BEATS[i];
    sumUs += b.durUs;
    for (const layerName of ['t1', 't2', 't3']) {
      const cfg = b[layerName];
      if (!cfg) continue;
      const m = catalog[cfg.key];
      if (!m) throw new Error(`Unknown key ${cfg.key} at beat ${i + 1}`);
      if (usedVideoKeys.has(cfg.key)) {
        throw new Error(`DUPLICATE VIDEO SOURCE VIOLATION: ${cfg.key} used more than once (beat ${i + 1})`);
      }
      usedVideoKeys.add(cfg.key);
      if (cfg.srcStartUs < 0 || cfg.srcStartUs + b.durUs > m.durUs) {
        throw new Error(
          `Out of bounds on beat #${i + 1} (${cfg.key}): [${cfg.srcStartUs}, ${cfg.srcStartUs + b.durUs}] > ${m.durUs}`,
        );
      }
    }
  }
  if (sumUs !== TARGET_DURATION_US) {
    throw new Error(`Beat sum mismatch: ${sumUs} !== ${TARGET_DURATION_US}`);
  }
  if (origDraft.duration !== TARGET_DURATION_US || origDraft.tracks.length !== 1) {
    throw new Error(`Unexpected orig_1214_2 structure: dur=${origDraft.duration}, tracks=${origDraft.tracks.length}`);
  }

  // 3. Collect all existing IDs so brand-new IDs never collide
  const existingIds = collectAllIds(origDraft);
  collectAllIds(origMeta, existingIds);
  const nextUuid = createUuidGenerator(SEED_LABEL, existingIds);

  const nextDraft = deepClone(origDraft);
  const nextMeta = deepClone(origMeta);
  const nextVirtual = deepClone(origVirtual);

  const tplSeg = origDraft.tracks[0].segments[0];
  const tplMat = origDraft.materials.videos[0];

  // 4. Register all new videos & PNG overlays in draft_meta_info.json (type=0) & draft_virtual_store.json (type=1)
  const metaPoolBlock = nextMeta.draft_materials.find((b) => b.type === 0);
  const block6 = nextMeta.draft_materials.find((b) => b.type === 6);
  if (block6) block6.value = [];
  if (!nextMeta.draft_materials.find((b) => b.type === 8)) {
    nextMeta.draft_materials.push({ type: 8, value: [] });
  }
  const tplMetaEntry = metaPoolBlock.value.find((e) => e.metetype === 'video') || metaPoolBlock.value[1];
  const vsType1 = nextVirtual.draft_virtual_store.find((b) => b.type === 1);
  const existingVsIds = new Set((vsType1?.value || []).map((v) => v.child_id));
  const poolIdByPath = new Map();
  for (const entry of metaPoolBlock.value) {
    if (entry.file_Path) poolIdByPath.set(normPath(entry.file_Path), entry.id);
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const nowUs = Date.now() * 1000;

  // Gather all keys actually referenced
  const usedKeys = new Set();
  for (const b of BEATS) {
    if (b.t1) usedKeys.add(b.t1.key);
    if (b.t2) usedKeys.add(b.t2.key);
    if (b.t3) usedKeys.add(b.t3.key);
    if (b.t4) usedKeys.add(b.t4);
  }

  for (const key of usedKeys) {
    const m = catalog[key];
    const norm = normPath(m.path);
    let poolId = poolIdByPath.get(norm);
    if (!poolId) {
      poolId = crypto.randomUUID();
      while (existingIds.has(poolId)) poolId = crypto.randomUUID();
      existingIds.add(poolId);

      const entry = deepClone(tplMetaEntry);
      entry.id = poolId;
      entry.file_Path = m.path;
      entry.extra_info = path.basename(m.path);
      entry.duration = m.isPhoto ? 5000000 : m.durUs;
      entry.width = m.width;
      entry.height = m.height;
      entry.metetype = m.isPhoto ? 'photo' : 'video';
      entry.type = 0;
      entry.create_time = nowSec;
      entry.import_time = nowSec;
      entry.import_time_ms = nowUs;
      entry.roughcut_time_range = m.isPhoto
        ? { duration: -1, start: -1 }
        : { duration: m.durUs, start: 0 };
      entry.sub_time_range = { duration: -1, start: -1 };
      metaPoolBlock.value.push(entry);
      poolIdByPath.set(norm, poolId);
    }
    if (vsType1 && !existingVsIds.has(poolId)) {
      vsType1.value.push({ child_id: poolId, parent_id: '' });
      existingVsIds.add(poolId);
    }
  }

  if (!Array.isArray(nextMeta.draft_segment_extra_info)) {
    nextMeta.draft_segment_extra_info = [];
  }

  // Helper to construct a CapCut v9.9.0 / v10.0.0 compliant video or photo segment + all 7 helpers + optional Tách mask
  function makeSegment(cfg, tgtStartUs, durUs, renderIndex) {
    const m = catalog[cfg.key];
    const poolId = poolIdByPath.get(normPath(m.path));
    const matId = nextUuid();
    const segId = nextUuid();

    const mat = deepClone(tplMat);
    mat.id = matId;
    mat.unique_id = m.isPhoto ? '' : md5Hex(m.path);
    mat.type = m.isPhoto ? 'photo' : 'video';
    mat.local_material_id = poolId || '';
    mat.path = m.path;
    mat.material_name = path.basename(m.path);
    mat.width = m.width;
    mat.height = m.height;
    mat.duration = m.durUs;
    mat.has_audio = m.isPhoto ? false : m.hasAudio;
    mat.extra_type_option = m.isPhoto ? 0 : 8;
    mat.crop = {
      upper_left_x: 0.0, upper_left_y: 0.0,
      upper_right_x: 1.0, upper_right_y: 0.0,
      lower_left_x: 0.0, lower_left_y: 1.0,
      lower_right_x: 1.0, lower_right_y: 1.0,
    };
    nextDraft.materials.videos.push(mat);

    const speedId = nextUuid();
    nextDraft.materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });
    const placeholderId = nextUuid();
    nextDraft.materials.placeholder_infos.push({
      id: placeholderId, type: 'placeholder_info', meta_type: 'none',
      res_path: '', res_text: '', error_path: '', error_text: '',
    });
    const canvasId = nextUuid();
    nextDraft.materials.canvases.push({
      id: canvasId, type: 'canvas_color', color: '', blur: 0.0,
      image: '', album_image: '', image_id: '', image_name: '', source_platform: 0, team_id: '',
    });
    const soundMapId = nextUuid();
    nextDraft.materials.sound_channel_mappings.push({
      id: soundMapId, type: 'none', audio_channel_mapping: 0, is_config_open: false,
    });
    const colorId = nextUuid();
    nextDraft.materials.material_colors.push({
      id: colorId, is_color_clip: false, is_gradient: false, solid_color: '',
      gradient_colors: [], gradient_percents: [], gradient_angle: 90.0, width: 0.0, height: 0.0,
    });
    const loudnessId = nextUuid();
    nextDraft.materials.loudnesses.push({
      id: loudnessId, enable: false, time_range: null, file_id: '', target_loudness: 0.0, loudness_param: null,
    });
    const vocalSepId = nextUuid();
    nextDraft.materials.vocal_separations.push({
      id: vocalSepId, type: 'vocal_separation', choice: 0, removed_sounds: [],
      time_range: null, production_path: '', final_algorithm: '', enter_from: '',
    });

    const extraRefs = [speedId, placeholderId, canvasId, soundMapId, colorId, loudnessId, vocalSepId];
    const scale = cfg.scale ?? 1.0;
    const tx = cfg.tx ?? 0.0;
    const ty = cfg.ty ?? 0.0;

    if (cfg.mask) {
      const maskId = nextUuid();
      const cY = maskCenterY(cfg.mask.seamFrac, ty, scale);
      nextDraft.materials.common_mask.push({
        id: maskId,
        type: 'mask',
        category: 'video',
        category_name: '',
        category_id: '',
        panel: '',
        is_old_version: false,
        resource_id: '7374020197990011409',
        constant_material_id: nextUuid(),
        name: 'T\u00e1ch',
        resource_type: 'line',
        path: MASK_EFFECT_PATH,
        position_info: '',
        config: {
          width: 0.28,
          height: 0.0,
          centerX: 0.0,
          centerY: cY,
          rotation: 0.0,
          feather: cfg.mask.feather,
          expansion: 0.0,
          roundCorner: 0.0,
          invert: false,
          aspectRatio: 1.0,
        },
        text_config: {
          content: '', font_name: '', font_path: '', font_resource_id: '',
          font_size: 15.0, bold_width: 0.0, italic_degree: 0, has_underline: false,
          line_gap: 0.0, char_spacing: 0.0, align_type: 15, scale: 1.0,
        },
        platform: 'all',
        loader_work_space: '',
        track_segment: '',
        contour_path: null,
        source_platform: 0,
      });
      extraRefs.push(maskId);
      nextMeta.draft_segment_extra_info.push({
        extra_mask_aspect_ratio_locked: false,
        extra_segmend_id: segId,
      });
    }

    const seg = deepClone(tplSeg);
    seg.id = segId;
    seg.material_id = matId;
    seg.extra_material_refs = extraRefs;
    seg.source_timerange = { start: m.isPhoto ? 0 : cfg.srcStartUs, duration: durUs };
    seg.target_timerange = { start: tgtStartUs, duration: durUs };
    seg.volume = 0.0;
    seg.last_nonzero_volume = 1.0;
    seg.speed = 1.0;
    seg.reverse = false;
    seg.visible = true;
    seg.render_index = renderIndex;
    seg.track_render_index = renderIndex;
    seg.common_keyframes = [];
    seg.keyframe_refs = [];
    seg.clip = {
      scale: { x: scale, y: scale },
      rotation: 0.0,
      rotation3d: [],
      transform: { x: tx, y: ty },
      flip: { vertical: false, horizontal: Boolean(cfg.flipH) },
      alpha: 1.0,
    };
    seg.uniform_scale = { on: true, value: 1.0 };
    return seg;
  }

  // 5. Build Tracks 1, 2, 3, and 4 cleanly above untouched Track 0
  const track1Segs = [];
  const track2Segs = [];
  const track3Segs = [];
  const track4Segs = [];

  let cursorUs = 0;
  for (const b of BEATS) {
    track1Segs.push(makeSegment(b.t1, cursorUs, b.durUs, 1));
    if (b.t2) track2Segs.push(makeSegment(b.t2, cursorUs, b.durUs, 2));
    if (b.t3) track3Segs.push(makeSegment(b.t3, cursorUs, b.durUs, 3));
    if (b.t4) track4Segs.push(makeSegment({ key: b.t4, srcStartUs: 0, scale: 1.0, ty: 0.0, flipH: false }, cursorUs, b.durUs, 4));
    cursorUs += b.durUs;
  }

  const makeTrack = (segs) => ({
    id: nextUuid(),
    type: 'video',
    segments: segs,
    flag: 2,
    attribute: 0,
    name: '',
    is_default_name: true,
    track_color_tag: '',
  });

  nextDraft.tracks.push(makeTrack(track1Segs));
  nextDraft.tracks.push(makeTrack(track2Segs));
  nextDraft.tracks.push(makeTrack(track3Segs));
  nextDraft.tracks.push(makeTrack(track4Segs));
  nextDraft.render_index_track_mode_on = true;
  nextDraft.duration = TARGET_DURATION_US;

  nextMeta.tm_duration = TARGET_DURATION_US;
  nextMeta.tm_draft_modified = nowUs;

  // 6. Write outputs + <= 14.5 KB safe comma chunks
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (/^dc_part_\d+\.txt$/.test(f)) fs.unlinkSync(path.join(OUT_DIR, f));
  }
  const draftStr = JSON.stringify(nextDraft);
  const metaStr = JSON.stringify(nextMeta);
  const virtualStr = JSON.stringify(nextVirtual);
  const chunks = splitJsonAtSafeCommas(draftStr, CHUNK_MAX_BYTES);

  fs.writeFileSync(path.join(OUT_DIR, 'draft_content.json'), draftStr, 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'draft_meta_info.json'), metaStr, 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'draft_virtual_store.json'), virtualStr, 'utf8');
  chunks.forEach((chunk, idx) => {
    fs.writeFileSync(path.join(OUT_DIR, `dc_part_${idx + 1}.txt`), chunk, 'utf8');
  });

  // 7. Strict JSON & Referential Integrity Verification on joined chunks
  const parsed = JSON.parse(chunks.join('\n'));
  const t0End = parsed.tracks[0].segments.reduce((acc, s) => s.target_timerange.start + s.target_timerange.duration, 0);
  const t1End = parsed.tracks[1].segments.reduce((acc, s) => s.target_timerange.start + s.target_timerange.duration, 0);
  if (t0End !== TARGET_DURATION_US || t1End !== TARGET_DURATION_US) {
    throw new Error(`Track end parity failed: t0=${t0End}, t1=${t1End}`);
  }
  if (JSON.stringify(parsed.tracks[0]) !== JSON.stringify(origDraft.tracks[0])) {
    throw new Error('Track 0 was modified! Aborting.');
  }
  const allVideoIds = new Set(parsed.materials.videos.map((v) => v.id));
  const allHelperIds = new Set();
  for (const [k, arr] of Object.entries(parsed.materials)) {
    if (k === 'videos' || !Array.isArray(arr)) continue;
    for (const item of arr) if (item && item.id) allHelperIds.add(item.id);
  }
  for (const tr of parsed.tracks) {
    for (const s of tr.segments) {
      if (!allVideoIds.has(s.material_id)) throw new Error(`Broken video material_id: ${s.material_id}`);
      for (const r of s.extra_material_refs || []) {
        if (!allHelperIds.has(r)) throw new Error(`Broken extra_material_ref: ${r}`);
      }
    }
  }

  console.log(
    JSON.stringify(
      {
        status: 'ok',
        draftBytes: Buffer.byteLength(draftStr, 'utf8'),
        metaBytes: Buffer.byteLength(metaStr, 'utf8'),
        virtualBytes: Buffer.byteLength(virtualStr, 'utf8'),
        chunkCount: chunks.length,
        maxChunkBytes: Math.max(...chunks.map((c) => Buffer.byteLength(c, 'utf8'))),
        uniqueVideoSources: usedVideoKeys.size,
        track0Untouched: true,
        track0Segs: parsed.tracks[0].segments.length,
        track1Segs: parsed.tracks[1].segments.length,
        track2Segs: parsed.tracks[2].segments.length,
        track3Segs: parsed.tracks[3].segments.length,
        track4Segs: parsed.tracks[4].segments.length,
        maskedSegments: nextMeta.draft_segment_extra_info.length,
        mediaPoolCount: metaPoolBlock.value.length,
        virtualStoreCount: vsType1?.value.length || 0,
        endsWithFps: draftStr.endsWith('"fps":{"num":0,"den":1}}}'),
      },
      null,
      2,
    ),
  );

  if (wantQc) renderQcGrids(catalog);
}

main();
