import fs from 'node:fs';
import path from 'node:path';

const dir = 'C:/Users/dochu/.gemini/antigravity/brain/0b33684c-359f-480f-88c3-4332ffba3197/scratch/candidates';
const H = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0' };

async function dl(url, name, timeoutMs = 25000) {
  try {
    const r = await fetch(url, { headers: H, redirect: 'follow', signal: AbortSignal.timeout(timeoutMs) });
    if (!r.ok) { console.log('FAIL', name, r.status); return; }
    const ct = r.headers.get('content-type') || '';
    if (!ct.includes('image')) { console.log('NOTIMG', name, ct); return; }
    const b = Buffer.from(await r.arrayBuffer());
    fs.writeFileSync(path.join(dir, name), b);
    console.log('OK', name, b.length);
  } catch (e) { console.log('ERR', name, e.message); }
}

async function run() {
  // 1. VCA Zip Card & Phillips Zip photo
  await dl('https://www.vancleefarpels.com/content/dam/vancleefarpels/collections/high-jewelry/signature-collections/zip/2025/HJ_ZIP_2025_CARD.jpg', '25a_vca_card.jpg');
  await dl('https://dist.phillips.com/website/articles/656_005-0db322c8-5b60-4a7d-8662-ae861625b7fb_s600x0.jpg?fit=cover&optimize=medium&width=960', '25b_phillips_zip.jpg');

  // 2. Check VCA histoires-zip chapter images (they often show open necklace + closed bracelet side by side!)
  const zipSiteUrls = [
    'https://www.vancleefarpels.com/us/en/la-maison/spirits-and-inspirations/savoir-faire/zip-necklace.html',
    'https://www.vancleefarpels.com/etc.clientlibs/richemont-vca-nanosites/ui/clientlibs/nanosites/histoires-zip/resources/medias/zip/chapter-1/carousel/1-1500x1000.jpg',
  ];
  // Check VCA histoires-zip bundle JS/JSON or search for zip bracelet images via met/sothebys/vca
  const histRes = await fetch('https://www.vancleefarpels.com/content/dam/vancleefarpels/La-Maison/articles/zip/van-cleef-arpels-zip-article-01.jpg', { headers: H }).catch(() => null);
  console.log('hist01:', histRes?.status);

  // 3. Met Victorian Lady oil portraits wearing conspicuous jewelry (16b, 16c, 16d)
  await dl('https://images.metmuseum.org/CRDImages/ad/web-large/ap40.144.jpg', '16b_met_andrews.jpg');
  await dl('https://images.metmuseum.org/CRDImages/ep/web-large/DT241927.jpg', '16c_met_manet.jpg');
  await dl('https://images.metmuseum.org/CRDImages/ep/web-large/DT221017.jpg', '16d_met_delabigne.jpg');

  // 4. Met Coach Covers FULL original resolution (longer 35s timeout!)
  await dl('https://images.metmuseum.org/CRDImages/ad/original/DT4969.jpg', '17a_met_coach_1_full.jpg', 35000);
  await dl('https://images.metmuseum.org/CRDImages/ad/original/DP167074.jpg', '17b_met_coach_2_full.jpg', 35000);

  // 5. Try to find goldsmith hands & zip bracelet via Wikimedia Commons search on thumb (3000px or 1200px thumb API avoids original 429 sometimes? Wait no, Wikimedia returned 403 on ?utm_source=... let's test plain upload URL WITHOUT utm_source query!)
  const wikiPlain = [
    ['22e_jewelers_hands_test.jpg', 'File:Gold_Workers,_Madagascar_(24177289521).jpg'],
    ['25c_vca_zip_wiki.jpg', 'File:Van_Cleef_&_Arpels_Zip_necklace.jpg'],
    ['04b_open_poison_ring.jpg', 'File:Poison_ring.jpg'],
  ];
  for (const [name, title] of wikiPlain) {
    const j = await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&iiurlwidth=1280&format=json`, {
      headers: { 'User-Agent': 'HuyKStudio/1.0 (https://example.org)' },
    })).json();
    const pages = Object.values(j?.query?.pages || {});
    const thumb = pages[0]?.imageinfo?.[0]?.thumburl || pages[0]?.imageinfo?.[0]?.url;
    if (thumb) {
      await new Promise(r => setTimeout(r, 1500));
      await dl(thumb, name);
    }
  }
}
run();
