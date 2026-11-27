import fs from 'node:fs';
import path from 'node:path';

const scratchDir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/candidates';
fs.mkdirSync(scratchDir, { recursive: true });

const H_DEFAULT = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
};
const H_WIKI = {
  'User-Agent': 'HuyKJewelryVideoStudio/1.0 (https://github.com/huyk-studio; contact@example.com)',
};

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function getJson(url, headers = H_DEFAULT) {
  try {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(12000) });
    if (!r.ok) return null;
    return await r.json();
  } catch { return null; }
}

async function download(url, outName, headers = H_DEFAULT) {
  const dest = path.join(scratchDir, outName);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) {
    console.log('SKIP (cached)', outName);
    return dest;
  }
  try {
    const r = await fetch(url, { headers, redirect: 'follow', signal: AbortSignal.timeout(15000) });
    if (!r.ok) {
      console.log('FAIL', outName, r.status, url);
      return null;
    }
    const ct = r.headers.get('content-type') || '';
    if (!ct.includes('image')) {
      console.log('NOT IMAGE', outName, ct, url);
      return null;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    fs.writeFileSync(dest, buf);
    console.log('OK', outName, buf.length, 'bytes');
    return dest;
  } catch (e) {
    console.log('ERR', outName, e.message);
    return null;
  }
}

async function run() {
  const direct = [
    // Met Coach Covers (#16828) - 3 angles!
    ['17a_met_coach_1.jpg', 'https://images.metmuseum.org/CRDImages/ad/original/DT4969.jpg'],
    ['17b_met_coach_2.jpg', 'https://images.metmuseum.org/CRDImages/ad/original/DP167074.jpg'],
    ['17c_met_coach_3.jpg', 'https://images.metmuseum.org/CRDImages/ad/original/269011.jpg'],
    // Met Court Parure (#198636 & #843259)
    ['20b_met_parure_1.jpg', 'https://images.metmuseum.org/CRDImages/es/original/DP-14793-007.jpg'],
    ['20c_met_parure_case.jpg', 'https://images.metmuseum.org/CRDImages/es/original/DP-20253-042.jpg'],
    ['20d_met_parure_detail.jpg', 'https://images.metmuseum.org/CRDImages/es/original/DP-20253-004.jpg'],
    // V&A Tiara + Necklace Parure
    ['20e_va_tiara.jpg', 'https://framemark.vam.ac.uk/collections/2020ML2051/full/!1600,1600/0/default.jpg'],
    ['20f_va_parure.jpg', 'https://framemark.vam.ac.uk/collections/2006AA5773/full/!1600,1600/0/default.jpg'],
    // V&A Locket / Georgian / Scent / Portrait rings
    ['07a_va_locket_1600.jpg', 'https://framemark.vam.ac.uk/collections/2006AM6173/full/!1600,1600/0/default.jpg'],
    ['07b_va_georgian_ring.jpg', 'https://framemark.vam.ac.uk/collections/2007BM4057/full/!1600,1600/0/default.jpg'],
    ['07c_va_locket_1840.jpg', 'https://framemark.vam.ac.uk/collections/2006BJ4506/full/!1600,1600/0/default.jpg'],
    ['10a_va_scent_case.jpg', 'https://framemark.vam.ac.uk/collections/2006BJ4327/full/!1600,1600/0/default.jpg'],
    ['10b_va_scent_flask.jpg', 'https://framemark.vam.ac.uk/collections/2019ME9873/full/!1600,1600/0/default.jpg'],
    ['12b_va_portrait_ring.jpg', 'https://framemark.vam.ac.uk/collections/2007BM5712/full/!1600,1600/0/default.jpg'],
    ['12c_va_portrait_ring2.jpg', 'https://framemark.vam.ac.uk/collections/2008BW3433/full/!1600,1600/0/default.jpg'],
    // V&A Art Deco
    ['21c_va_art_deco_bracelet.jpg', 'https://framemark.vam.ac.uk/collections/2007BR2892/full/!1600,1600/0/default.jpg'],
    ['21d_va_art_deco_brooch.jpg', 'https://framemark.vam.ac.uk/collections/2007BR2469/full/!1600,1600/0/default.jpg'],
    // VCA Zip Necklace official photos
    ['24a_vca_zip_2025.jpg', 'https://www.vancleefarpels.com/content/dam/vancleefarpels/collections/high-jewelry/signature-collections/zip/2025/HJ_ZIP_2025_COVER_DESK.jpg'],
    ['24b_vca_zip_2022.jpg', 'https://www.vancleefarpels.com/content/dam/vancleefarpels/collections/high-jewelry/signature-collections/2022/collections/zip/van-cleef-arpels-HJxCG-Collection-Zip-1120-1500.jpg'],
    ['24c_vca_zip_cover3x.jpg', 'https://www.vancleefarpels.com/content/dam/vancleefarpels/La-Maison/articles/zip/van-cleef-arpels-zip-cover-2000-833@3x.jpg'],
    ['24d_vca_zip_histoires.png', 'https://www.vancleefarpels.com/etc.clientlibs/richemont-vca-nanosites/ui/clientlibs/nanosites/histoires-zip/resources/medias/zip/chapter-0/multi-columns/cover-en-1500x1000.png'],
  ];

  // Fetch dynamic Met object primary + additional images
  for (const [name, id] of [
    ['16a_met_vic_1.jpg', 405840],
    ['16b_met_vic_2.jpg', 187225],
    ['21f_met_deco_1.jpg', 19083],
    ['21g_met_deco_2.jpg', 742529],
    ['10c_met_pomander.jpg', 196980],
    ['11a_met_locket_1.jpg', 16824],
    ['11b_met_locket_2.jpg', 16782],
    ['12d_met_portrait_ring.jpg', 193823],
  ]) {
    const o = await getJson(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
    if (o?.primaryImage) direct.push([name, o.primaryImage]);
  }

  for (const [name, url] of direct) {
    await download(url, name);
  }

  // Gentle Wikimedia fetches (1.2s delay between requests to respect rate limit)
  const wikiTitles = [
    ['04a_poison_ring_wiki.jpg', 'File:Poison_ring.jpg'],
    ['12a_portrait_ring_walters.jpg', 'File:Italian_-_Ring_with_Miniature_Portrait_-_Walters_571753_-_Group.jpg'],
    ['21a_art_deco_bracelet_wiki.jpg', 'File:Dirce_Repossi_Art_Déco_Bracelet_.jpg'],
    ['16w_victoria_earrings.jpg', 'File:Queen_Victoria_-Diamond_Jubilee_-1_cropped.JPG'],
  ];
  for (const [outName, title] of wikiTitles) {
    await sleep(1200);
    const j = await getJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`, H_WIKI);
    const pages = Object.values(j?.query?.pages || {});
    const url = pages[0]?.imageinfo?.[0]?.url;
    if (url) {
      await sleep(1200);
      await download(url, outName, H_WIKI);
    }
  }
}

run().catch(console.error);
