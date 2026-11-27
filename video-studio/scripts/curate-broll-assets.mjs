import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';

const candDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/candidates';
const outDir = 'D:/video AI/huyk-vien-chi-bao/assets/b-roll';
fs.mkdirSync(outDir, { recursive: true });

// Each entry: [sourceName, targetName, ffmpegVideoFilter]
const jobs = [
  // 04: Open antique gold poison ring on dark background -> crisp vertical 1080x1350 zoom
  ['04b_open_poison_ring.jpg', '04_roman_poison_ring_open_macro.png', 'crop=iw*0.92:ih*0.92:iw*0.04:ih*0.04,scale=1080:1080:flags=lanczos'],
  // 07: Renaissance/Georgian heart enamel & diamond locket
  ['07c_va_locket_1840.jpg', '07_renaissance_georgian_ring.png', 'crop=min(iw\\,ih):min(iw\\,ih):(iw-min(iw\\,ih))/2:(ih-min(iw\\,ih))/2,scale=1080:1080:flags=lanczos'],
  // 10: Met Renaissance perfume pomander
  ['10c_met_pomander.jpg', '10_secret_contents_perfume.png', 'crop=iw*0.76:iw*0.76:iw*0.12:ih*0.18,scale=1080:1080:flags=lanczos'],
  // 11: Met secret oval locket on gold chain -> focus crop on the locket pendant at lower half!
  ['11a_met_locket_1.jpg', '11_secret_contents_letter.png', 'crop=iw*0.52:iw*0.52:iw*0.24:ih*0.52,scale=1080:1080:flags=lanczos'],
  // 12: Met 18th-century miniature portrait in pearl/gold frame
  ['12d_met_portrait_ring.jpg', '12_secret_contents_portrait.png', 'crop=iw*0.72:iw*0.72:iw*0.14:ih*0.14,scale=1080:1080:flags=lanczos'],
  // 16: Met 1861-63 Mrs. William Loring Andrews (Victorian daytime parlor + earrings, 16:9 crop)
  ['16b_met_andrews.jpg', '16_victorian_parlor_diamonds.png', 'crop=iw*0.76:iw*0.76*9/16:iw*0.12:ih*0.14,scale=1280:720:flags=lanczos'],
  // 17: Met Victorian Coach Cover earrings CLOSED -> fill 9:16 tightly around the two closed spheres (zero seam box!)
  ['17b_met_coach_2_full.jpg', '17_coach_covers_closed_gold.png', 'crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=1080:1920:flags=lanczos'],
  // 18: Met Victorian Coach Cover earrings OPEN revealing diamonds + open gold shell -> fill 9:16 tightly!
  ['17a_met_coach_1_full.jpg', '18_coach_covers_open_diamonds.png', 'crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=1080:1920:flags=lanczos'],
  // 20a: Met Royal Convertible Parure in velvet presentation case
  ['20c_met_parure_case_wl.jpg', '20_court_parure_convertible.png', 'crop=iw*0.92:ih*0.92:iw*0.04:ih*0.04,scale=1080:1080:flags=lanczos'],
  // 20b: Met Modular detachable Parure pieces laid out
  ['20d_met_parure_detail.jpg', '20_court_parure_modular.png', 'crop=iw*0.90:iw*0.90:iw*0.05:ih*0.05,scale=1200:1200:flags=lanczos'],
  // 20c: V&A Royal Diamond Tiara
  ['20e_va_tiara.jpg', '20_court_tiara.png', 'scale=1200:-2:flags=lanczos'],
  // 21a: V&A Art Deco stepped geometric diamond brooch on pitch black
  ['21d_va_art_deco_brooch.jpg', '21_art_deco_jewelry_macro.png', 'scale=1040:1360:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=#000000'],
  // 21b: V&A Art Deco baguette diamond bracelet -> macro diagonal dramatic crop on center baguette links!
  ['21c_va_art_deco_bracelet.jpg', '21_art_deco_bracelet.png', 'crop=iw*0.42:iw*0.42*16/9:iw*0.29:0,scale=1080:1920:flags=lanczos'],
  // 22: Real Jeweler's Workbench cropped 9:16 focused on bench tools & warm work lamp
  ['22a_jewelers_workbench.jpg', '22_goldsmith_hands_micro_rails.png', 'crop=min(iw\\,ih*9/16):min(ih\\,iw*16/9):(iw-min(iw\\,ih*9/16))/2:(ih-min(ih\\,iw*16/9))/2,scale=1080:1920:flags=lanczos'],
  // 24a: VCA 18k gold & diamond Zip Necklace on pitch black
  ['24d_vca_zip_histoires.png', '24_zip_necklace_hero_pip.png', 'scale=1080:1080:force_original_aspect_ratio=decrease,pad=1080:1080:(ow-iw)/2:(oh-ih)/2:color=#000000'],
  // 24b: VCA 2025 High Jewelry Zip Necklace on teal studio
  ['24a_vca_zip_2025.jpg', '24_zip_necklace_teal.png', 'scale=1080:-2:flags=lanczos'],
  // 26: VCA Gold & Diamond Zip Necklace unzipped open (clean centered 16:9 card fit)
  ['24c_vca_zip_cover3x.jpg', '26_card_zip_necklace_isolated.png', 'crop=ih*1.4:ih:(iw-ih*1.4)/2:0,scale=1280:900:flags=lanczos'],
];

for (const [srcName, dstName, vf] of jobs) {
  const srcPath = path.join(candDir, srcName);
  const dstPath = path.join(outDir, dstName);
  if (!fs.existsSync(srcPath)) {
    console.error('MISSING SOURCE:', srcPath);
    continue;
  }
  const res = spawnSync(
    ffmpegPath,
    ['-y', '-hide_banner', '-loglevel', 'error', '-i', srcPath, '-vf', vf, '-frames:v', '1', '-update', '1', dstPath],
    { encoding: 'utf8' }
  );
  if (res.status !== 0) {
    console.error('ERR', dstName, res.stderr);
  } else {
    console.log('CURATED:', dstName, fs.statSync(dstPath).size, 'bytes');
  }
}
