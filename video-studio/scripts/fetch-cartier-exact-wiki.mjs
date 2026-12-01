#!/usr/bin/env node
/**
 * fetch-cartier-exact-wiki.mjs
 *
 * Uses Wikipedia REST/Action API `prop=pageimages|images` on exact verified Wikipedia articles
 * (so we get the exact subject, zero generic search junk!) plus Mixkit stock pages for live craft/palace/pearl.
 */

import fs from 'node:fs';
import path from 'node:path';

const CAND_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch\\cartier_candidates\\pass4';
fs.mkdirSync(CAND_DIR, { recursive: true });

const H_WIKI = {
  'User-Agent': 'HuyKJewelryVideoStudio/1.0 (https://github.com/huyk-studio; contact@example.com)',
  Accept: 'application/json,image/*,*/*',
};

const H_BROWSER = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, headers = H_WIKI) {
  try {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    if (!r.ok) {
      console.log(`JSON ${r.status}: ${url.slice(0, 95)}`);
      return null;
    }
    return await r.json();
  } catch (e) {
    console.log(`JSON ERR: ${e.message}`);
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

async function downloadFile(url, dest, minBytes = 15000) {
  if (fs.existsSync(dest) && fs.statSync(dest).size >= minBytes) return dest;
  try {
    const r = await fetch(url, { headers: H_WIKI, redirect: 'follow', signal: AbortSignal.timeout(25000) });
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

async function fetchWikiArticleImages(lang, articleTitle, slotPrefix, maxImgs = 3) {
  await sleep(900);
  const api =
    `https://${lang}.wikipedia.org/w/api.php?` +
    new URLSearchParams({
      action: 'query',
      titles: articleTitle,
      prop: 'images|pageimages',
      pithumbsize: '1280',
      imlimit: '25',
      format: 'json',
    }).toString();

  const data = await getJson(api);
  const pages = Object.values(data?.query?.pages || {});
  const p = pages[0];
  if (!p) return;

  const candidates = [];
  if (p.thumbnail?.source) candidates.push({ title: 'thumb', url: p.thumbnail.source });

  const fileTitles = (p.images || [])
    .map((im) => im.title)
    .filter(
      (t) =>
        /\.(jpe?g|png)$/i.test(t) &&
        !/commons-logo|wiki|flag|icon|map|locator|symbol|button|arrow|signature/i.test(t),
    )
    .slice(0, 8);

  if (fileTitles.length > 0) {
    await sleep(900);
    const infoApi =
      `https://${lang}.wikipedia.org/w/api.php?` +
      new URLSearchParams({
        action: 'query',
        titles: fileTitles.join('|'),
        prop: 'imageinfo',
        iiprop: 'url|size|mime',
        iiurlwidth: '1280',
        format: 'json',
      }).toString();
    const infoData = await getJson(infoApi);
    for (const fp of Object.values(infoData?.query?.pages || {})) {
      const info = fp?.imageinfo?.[0];
      if (!info) continue;
      if ((info.width || 0) < 600 || (info.height || 0) < 480) continue;
      candidates.push({ title: fp.title, url: info.thumburl || info.url, fullUrl: info.url });
    }
  }

  let saved = 0;
  for (const c of candidates) {
    if (saved >= maxImgs) break;
    await sleep(900);
    const ext = c.url.toLowerCase().includes('.png') ? '.png' : '.jpg';
    const dest = path.join(CAND_DIR, `${slotPrefix}__w${saved + 1}${ext}`);
    let ok = await downloadFile(c.url, dest);
    if (!ok && c.fullUrl && c.fullUrl !== c.url) {
      await sleep(900);
      ok = await downloadFile(c.fullUrl, dest);
    }
    if (ok) saved += 1;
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
  // Exact authoritative Wikipedia pages for every missing slot!
  await fetchWikiArticleImages('en', 'Pierre_Cartier', 'b03_pierre', 3);
  await fetchWikiArticleImages('en', 'Louis-François_Cartier', 'b03b_louis', 2);
  await fetchWikiArticleImages('en', 'Goldsmith', 'b04_goldsmith', 3);
  await fetchWikiArticleImages('fr', 'Orfèvre', 'b04b_orfevre', 2);
  await fetchWikiArticleImages('en', 'Place_Vendôme', 'b06_paris_vendome', 3);
  await fetchWikiArticleImages('en', 'Rue_de_la_Paix', 'b06b_paris_paix', 2);
  await fetchWikiArticleImages('en', 'Pearl', 'b09_pearl', 4);
  await fetchWikiArticleImages('en', 'Cultured_pearl', 'b14_cultured', 3);
  await fetchWikiArticleImages('en', 'Akoya_pearl_oyster', 'b14b_akoya', 2);
  await fetchWikiArticleImages('en', 'Hall_of_Mirrors', 'b22_versailles', 3);
  await fetchWikiArticleImages('en', 'Cartier_Building', 'b24b_cartier_ny', 2);

  // Mixkit live-action pearl / jewelry-making / palace / workshop clips
  console.log('\n=== MIXKIT TARGETED PAGES ===');
  for (const [prefix, url] of [
    ['mk_pearl', 'https://mixkit.co/free-stock-video/pearl/'],
    ['mk_palace', 'https://mixkit.co/free-stock-video/palace/'],
    ['mk_goldsmith', 'https://mixkit.co/free-stock-video/jeweler/'],
    ['mk_workshop', 'https://mixkit.co/free-stock-video/workshop/'],
  ]) {
    const html = await fetchHtml(url);
    for (const v of scrapeMixkitVideos(html).slice(0, 3)) {
      await sleep(300);
      await downloadFile(v.url, path.join(CAND_DIR, `${prefix}_${v.id}.mp4`), 50000);
    }
  }
  console.log('\nDONE PASS 4.');
}

main();
