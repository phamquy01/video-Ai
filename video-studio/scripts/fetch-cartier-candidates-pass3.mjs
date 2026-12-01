#!/usr/bin/env node
/**
 * fetch-cartier-candidates-pass3.mjs
 * Fetches ONLY the 5 slots that hit Wikimedia rate limits (`b20`, `b21`, `b22`, `b23`, `b24a`)
 * using polite Wikimedia User-Agent + 1.5s spacing + V&A / Met direct Open Access APIs.
 */

import fs from 'node:fs';
import path from 'node:path';

const CAND_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch\\cartier_candidates';
fs.mkdirSync(CAND_DIR, { recursive: true });

const H_WIKI = {
  'User-Agent': 'HuyKJewelryVideoStudio/1.0 (https://github.com/huyk-studio; contact@example.com)',
  Accept: 'application/json,image/*,*/*',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, headers = H_WIKI) {
  try {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    if (!r.ok) {
      console.log(`JSON ${r.status}: ${url.slice(0, 90)}`);
      return null;
    }
    return await r.json();
  } catch (e) {
    console.log(`JSON ERR: ${e.message}`);
    return null;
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
      console.log(`FAIL ${r.status}: ${path.basename(dest)}`);
      return null;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < minBytes) {
      console.log(`SMALL: ${path.basename(dest)}`);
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

async function searchVaMuseum(query, maxWanted = 2) {
  const j = await getJson(
    `https://api.vam.ac.uk/v2/objects/search?q=${encodeURIComponent(query)}&images_exist=true&page_size=6`,
  );
  const out = [];
  for (const rec of j?.records || []) {
    const imgId = rec?._primaryImageId;
    if (!imgId) continue;
    out.push({
      url: `https://framemark.vam.ac.uk/collections/${imgId}/full/!1400,1400/0/default.jpg`,
      ext: '.jpg',
    });
    if (out.length >= maxWanted) break;
  }
  return out;
}

async function searchWikiPolite(query, maxWanted = 3) {
  await sleep(1600);
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      list: 'search',
      srnamespace: '6',
      srsearch: query,
      srlimit: '5',
      format: 'json',
    }).toString();
  const data = await getJson(api);
  const titles = (data?.query?.search || [])
    .map((x) => x.title)
    .filter((t) => /\.(jpe?g|png)$/i.test(t));
  if (titles.length === 0) return [];
  await sleep(1400);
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
  const out = [];
  for (const p of Object.values(infoData?.query?.pages || {})) {
    const info = p?.imageinfo?.[0];
    if (!info || (info.width || 0) < 600) continue;
    out.push({
      url: info.url,
      thumburl: info.thumburl,
      ext: (info.mime || '').includes('png') ? '.png' : '.jpg',
    });
  }
  return out.slice(0, maxWanted);
}

async function main() {
  const specs = [
    { slot: 'b20_micrometer_precision', wiki: 'micrometer screw gauge', va: 'watchmaker caliper' },
    { slot: 'b21_obsidian_bench_sketch', wiki: 'jewelry design drawing', va: 'Cartier jewellery design' },
    { slot: 'b22_palace_hall_bright', wiki: 'Galerie des Glaces Versailles', va: null },
    { slot: 'b23_workbench_hands_bright', wiki: 'goldsmith workbench hands', va: 'goldsmith workshop' },
    { slot: 'b24a_finale_pearl_velvet', wiki: 'pearl necklace Cartier', va: 'pearl necklace' },
  ];

  for (const sp of specs) {
    console.log(`\n=== ${sp.slot} ===`);
    const items = [];
    if (sp.va) {
      const vaRes = await searchVaMuseum(sp.va, 2);
      items.push(...vaRes);
    }
    const wRes = await searchWikiPolite(sp.wiki, 2);
    items.push(...wRes);

    let idx = 1;
    for (const it of items.slice(0, 3)) {
      await sleep(1200);
      const dest = path.join(CAND_DIR, `${sp.slot}__p3_${idx}${it.ext}`);
      let res = await downloadBinary(it.thumburl || it.url, dest);
      if (!res && it.thumburl && it.url !== it.thumburl) {
        await sleep(1200);
        res = await downloadBinary(it.url, dest);
      }
      idx += 1;
    }
  }
  console.log('\nDONE PASS 3.');
}

main();
