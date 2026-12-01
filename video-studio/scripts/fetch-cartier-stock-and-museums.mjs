#!/usr/bin/env node
/**
 * fetch-cartier-stock-and-museums.mjs
 *
 * Zero Wikimedia rate limits! Uses:
 *   1. Victoria & Albert Museum public Open-Access API (api.vam.ac.uk) — tested working at high speed!
 *   2. Cleveland Museum of Art Open-Access API (openaccess-api.clevelandart.org) — CC0 high-res artwork!
 *   3. Art Institute of Chicago Open-Access API (api.artic.edu) — CC0 high-res paintings & jewelry!
 *   4. Mixkit curated stock video pages (gold, pearl, palace, paris, workshop, clock, diamond, ring)
 */

import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch\\cartier_candidates\\pass5';
fs.mkdirSync(OUT_DIR, { recursive: true });

const H_BROWSER = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'application/json,text/html,image/*,video/*,*/*',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url) {
  try {
    const r = await fetch(url, { headers: H_BROWSER, signal: AbortSignal.timeout(15000) });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

async function fetchHtml(url) {
  try {
    const r = await fetch(url, { headers: H_BROWSER, signal: AbortSignal.timeout(15000) });
    return r.ok ? await r.text() : '';
  } catch {
    return '';
  }
}

async function download(url, dest, minBytes = 15000) {
  if (fs.existsSync(dest) && fs.statSync(dest).size >= minBytes) return dest;
  try {
    const r = await fetch(url, { headers: H_BROWSER, redirect: 'follow', signal: AbortSignal.timeout(25000) });
    if (!r.ok) {
      console.log(`FAIL ${r.status}: ${path.basename(dest)}`);
      return null;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < minBytes) return null;
    fs.writeFileSync(dest, buf);
    console.log(`OK ${path.basename(dest)} (${(buf.length / 1024).toFixed(0)} KB)`);
    return dest;
  } catch (e) {
    console.log(`ERR ${path.basename(dest)}: ${e.message}`);
    return null;
  }
}

async function fetchArtic(query, prefix, max = 3) {
  const j = await getJson(
    `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(query)}&query[term][is_public_domain]=true&fields=id,title,image_id&limit=10`,
  );
  let idx = 1;
  for (const row of j?.data || []) {
    if (!row.image_id) continue;
    const url = `https://www.artic.edu/iiif/2/${row.image_id}/full/1200,/0/default.jpg`;
    const ok = await download(url, path.join(OUT_DIR, `${prefix}__aic_${idx}.jpg`));
    if (ok) idx += 1;
    if (idx > max) break;
  }
}

async function fetchCleveland(query, prefix, max = 3) {
  const j = await getJson(
    `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(query)}&cc0=1&has_image=1&limit=10`,
  );
  let idx = 1;
  for (const row of j?.data || []) {
    const url = row?.images?.web?.url || row?.images?.print?.url;
    if (!url) continue;
    const ok = await download(url, path.join(OUT_DIR, `${prefix}__cma_${idx}.jpg`));
    if (ok) idx += 1;
    if (idx > max) break;
  }
}

async function fetchVa(query, prefix, max = 3) {
  const j = await getJson(
    `https://api.vam.ac.uk/v2/objects/search?q=${encodeURIComponent(query)}&images_exist=true&page_size=10`,
  );
  let idx = 1;
  for (const rec of j?.records || []) {
    const imgId = rec?._primaryImageId;
    if (!imgId) continue;
    const url = `https://framemark.vam.ac.uk/collections/${imgId}/full/!1200,1200/0/default.jpg`;
    const ok = await download(url, path.join(OUT_DIR, `${prefix}__va_${idx}.jpg`));
    if (ok) idx += 1;
    if (idx > max) break;
  }
}

function scrapeMixkitVideos(html) {
  const re = /https:\/\/assets\.mixkit\.co\/videos\/(\d+)\/\1-(?:1080|720)\.mp4/g;
  const seen = new Set();
  const out = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    out.push({ id: m[1], url: m[0] });
  }
  return out;
}

async function main() {
  console.log('=== 1. ARTIC & CLEVELAND & V&A OPEN ACCESS ===');
  await fetchCleveland('gentleman portrait 1910', 'b03_man', 3);
  await fetchArtic('Cartier', 'b09_cartier', 3);
  await fetchCleveland('pearl necklace', 'b09_pearl_cma', 3);
  await fetchArtic('goldsmith workshop', 'b04_workshop_aic', 3);
  await fetchCleveland('Paris street painting 19th century', 'b06_paris_cma', 3);
  await fetchArtic('Paris boulevard 19th century', 'b06_paris_aic', 3);
  await fetchCleveland('Palace Versailles hall interior', 'b22_palace_cma', 3);
  await fetchArtic('Versailles palace interior', 'b22_palace_aic', 3);
  await fetchVa('Cartier necklace', 'b24a_cartier_va', 3);
  await fetchVa('pearl strand necklace', 'b15_pearls_va', 3);
  await fetchVa('pocket watch gold', 'b20_watch_va', 2);

  console.log('\n=== 2. MIXKIT STOCK VIDEOS ===');
  for (const [prefix, url] of [
    ['mk_pearl_ring', 'https://mixkit.co/free-stock-video/pearl/'],
    ['mk_architecture', 'https://mixkit.co/free-stock-video/architecture/'],
    ['mk_chandeliers', 'https://mixkit.co/free-stock-video/chandelier/'],
    ['mk_jewelry_gold', 'https://mixkit.co/free-stock-video/gold-jewelry/'],
    ['mk_watchmaker', 'https://mixkit.co/free-stock-video/clockwork/'],
  ]) {
    const html = await fetchHtml(url);
    for (const v of scrapeMixkitVideos(html).slice(0, 3)) {
      await sleep(250);
      await download(v.url, path.join(OUT_DIR, `${prefix}_${v.id}.mp4`), 50000);
    }
  }
  console.log('\nDONE PASS 5.');
}

main();
