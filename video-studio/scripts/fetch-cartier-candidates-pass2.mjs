#!/usr/bin/env node
/**
 * fetch-cartier-candidates-pass2.mjs
 *
 * Uses Wikimedia `list=search` (which works without `filetype:bitmap` blocking) +
 * Met Museum Collection API + direct Wikimedia titles + additional Mixkit jewelry/watch/gold/paris clips.
 */

import fs from 'node:fs';
import path from 'node:path';

const CAND_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch\\cartier_candidates';
fs.mkdirSync(CAND_DIR, { recursive: true });

const H_WIKI = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Referer: 'https://commons.wikimedia.org/',
  Accept: 'application/json,image/*,*/*',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, headers = H_WIKI) {
  try {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    if (!r.ok) {
      console.log(`JSON ${r.status} for ${url}`);
      return null;
    }
    return await r.json();
  } catch (e) {
    console.log(`JSON ERR ${e.message}`);
    return null;
  }
}

async function fetchHtml(url) {
  try {
    const r = await fetch(url, { headers: H_WIKI, signal: AbortSignal.timeout(15000) });
    return r.ok ? await r.text() : '';
  } catch {
    return '';
  }
}

async function downloadBinary(url, dest, minBytes = 15000) {
  if (fs.existsSync(dest) && fs.statSync(dest).size >= minBytes) {
    console.log(`SKIP cached: ${path.basename(dest)}`);
    return dest;
  }
  try {
    const r = await fetch(url, { headers: H_WIKI, redirect: 'follow', signal: AbortSignal.timeout(25000) });
    if (!r.ok) {
      console.log(`FAIL ${r.status}: ${path.basename(dest)} <- ${url}`);
      return null;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < minBytes) {
      console.log(`SMALL (${buf.length}B): ${path.basename(dest)}`);
      return null;
    }
    fs.writeFileSync(dest, buf);
    console.log(`OK ${path.basename(dest)} (${(buf.length / 1024).toFixed(0)} KB)`);
    return dest;
  } catch (e) {
    console.log(`ERR ${path.basename(dest)}: ${e.message}`);
    return null;
  }
}

async function searchWikimediaTitles(query, limit = 6) {
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      list: 'search',
      srnamespace: '6',
      srsearch: query,
      srlimit: String(limit),
      format: 'json',
    }).toString();
  const data = await getJson(api);
  const titles = (data?.query?.search || [])
    .map((x) => x.title)
    .filter((t) => /\.(jpe?g|png)$/i.test(t));
  if (titles.length === 0) return [];

  await sleep(300);
  const infoApi =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      titles: titles.join('|'),
      prop: 'imageinfo',
      iiprop: 'url|size|mime',
      iiurlwidth: '1280',
      format: 'json',
    }).toString();
  const infoData = await getJson(infoApi);
  const pages = Object.values(infoData?.query?.pages || {});
  const out = [];
  for (const p of pages) {
    const info = p?.imageinfo?.[0];
    if (!info) continue;
    if ((info.width || 0) < 600 || (info.height || 0) < 500) continue;
    // Note: use original `info.url` without utm query if thumb fails, prefer url or thumburl
    out.push({
      title: p.title,
      url: info.url,
      thumburl: info.thumburl,
      ext: (info.mime || '').includes('png') ? '.png' : '.jpg',
    });
  }
  return out;
}

async function searchMet(query, maxWanted = 2) {
  const s = await getJson(
    `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(query)}`,
  );
  const ids = (s?.objectIDs || []).slice(0, 10);
  const out = [];
  for (const id of ids) {
    await sleep(160);
    const obj = await getJson(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
    const url = obj?.primaryImageSmall || obj?.primaryImage;
    if (url && obj?.isPublicDomain) {
      out.push({ title: obj.title || `met_${id}`, url, ext: '.jpg' });
      if (out.length >= maxWanted) break;
    }
  }
  return out;
}

const SLOTS = [
  { slot: 'b03_pierre_cartier_portrait', wiki: ['Pierre Cartier', 'Louis Cartier'], met: 'man portrait 1910 studio' },
  { slot: 'b04_paris_apprentice_bench', wiki: ['goldsmith workshop painting', 'atelier bijoutier'], met: 'goldsmith workshop' },
  { slot: 'b05_vintage_jeweler_tools', wiki: ['goldsmith tools', 'watchmaker bench tools'], met: 'goldsmith hammer' },
  { slot: 'b06_paris_atelier_1847', wiki: ['Place Vendôme Paris', 'Rue de la Paix Paris'], met: 'Paris street 1850' },
  { slot: 'b08_gilded_lady_pearls', wiki: ['Franz Xaver Winterhalter pearl', 'John Singer Sargent pearl necklace'], met: 'portrait pearl necklace' },
  { slot: 'b09_pearl_double_strand_macro', wiki: ['pearl necklace Cartier', 'double strand pearl necklace'], met: 'pearl necklace' },
  { slot: 'b16_santos_1904_biplane', wiki: ['Alberto Santos-Dumont 14-bis', 'Santos-Dumont Demoiselle'] },
  { slot: 'b17_santos_wristwatch_macro', wiki: ['Cartier Santos watch', 'Cartier Tank wristwatch'], met: 'square wristwatch gold' },
  { slot: 'b19_love_screw_macro', wiki: ['Cartier Love bracelet', 'gold bangle bracelet'], met: 'gold bracelet bangle' },
  { slot: 'b20_micrometer_precision', wiki: ['micrometer screw gauge', 'vernier caliper'] },
  { slot: 'b21_obsidian_bench_sketch', wiki: ['Cartier design drawing', 'jewelry design gouache'], met: 'Cartier jewelry design' },
  { slot: 'b22_palace_hall_bright', wiki: ['Galerie des Glaces Versailles', 'Hall of Mirrors Versailles'] },
  { slot: 'b23_workbench_hands_bright', wiki: ['goldsmith bench crafting', 'jeweler hands soldering'], met: 'goldsmith hands' },
  { slot: 'b24a_finale_pearl_velvet', wiki: ['natural pearl necklace', 'white pearl necklace clasp'], met: 'Cartier pearl necklace' },
  { slot: 'b24b_cartier_ny_split', wiki: ['Cartier Building 653 Fifth Avenue', 'Morton F. Plant House'] },
];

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
  for (const spec of SLOTS) {
    console.log(`\n=== SLOT: ${spec.slot} ===`);
    const found = [];
    for (const q of spec.wiki) {
      await sleep(500);
      const items = await searchWikimediaTitles(q, 5);
      for (const it of items) {
        if (!found.some((x) => x.url === it.url)) found.push(it);
      }
      if (found.length >= 2) break;
    }
    if (found.length < 2 && spec.met) {
      const mItems = await searchMet(spec.met, 2);
      found.push(...mItems);
    }

    let idx = 1;
    for (const item of found.slice(0, 3)) {
      await sleep(700);
      const dest = path.join(CAND_DIR, `${spec.slot}__p2_${idx}${item.ext}`);
      let res = await downloadBinary(item.thumburl || item.url, dest);
      if (!res && item.thumburl && item.url !== item.thumburl) {
        await sleep(700);
        res = await downloadBinary(item.url, dest);
      }
      idx += 1;
    }
  }

  console.log('\n=== MIXKIT GOLD / WATCH / PARIS ===');
  for (const [prefix, url] of [
    ['mk_watch', 'https://mixkit.co/free-stock-video/watch/'],
    ['mk_paris', 'https://mixkit.co/free-stock-video/paris/'],
    ['mk_gold', 'https://mixkit.co/free-stock-video/gold/'],
  ]) {
    const html = await fetchHtml(url);
    for (const v of scrapeMixkitVideos(html).slice(0, 3)) {
      await sleep(300);
      await downloadBinary(v.url, path.join(CAND_DIR, `${prefix}_${v.id}.mp4`), 50000);
    }
  }
  console.log('\nDONE PASS 2.');
}

main();
