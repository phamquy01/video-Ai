#!/usr/bin/env node
/**
 * fetch-cartier-candidates.mjs
 *
 * Fetches authentic historical archival photographs, Open-Access museum works
 * (Wikimedia Commons + Met Museum), and clean live-action Mixkit jewelry/craftsman
 * clips for the 19 remaining Cartier visual slots.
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

const H_BROWSER = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,image/*,video/*,*/*',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, headers = H_WIKI) {
  try {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

async function fetchHtml(url) {
  try {
    const r = await fetch(url, { headers: H_BROWSER, signal: AbortSignal.timeout(15000) });
    if (!r.ok) return '';
    return await r.text();
  } catch {
    return '';
  }
}

async function downloadBinary(url, dest, headers = H_WIKI, minBytes = 15000) {
  if (fs.existsSync(dest) && fs.statSync(dest).size >= minBytes) {
    console.log(`SKIP (cached): ${path.basename(dest)}`);
    return dest;
  }
  try {
    const r = await fetch(url, { headers, redirect: 'follow', signal: AbortSignal.timeout(25000) });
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

async function searchWikimedia(query, maxWanted = 3) {
  const api =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrnamespace: '6',
      gsrsearch: `${query} filetype:bitmap`,
      gsrlimit: '12',
      prop: 'imageinfo',
      iiprop: 'url|size|mime',
      iiurlwidth: '1400',
      format: 'json',
    }).toString();

  const data = await getJson(api, H_WIKI);
  const pages = Object.values(data?.query?.pages || {});
  const good = [];
  for (const p of pages) {
    const info = p?.imageinfo?.[0];
    if (!info) continue;
    const mime = (info.mime || '').toLowerCase();
    if (!mime.includes('jpeg') && !mime.includes('png')) continue;
    if ((info.width || 0) < 700 || (info.height || 0) < 600) continue;
    const url = info.thumburl || info.url;
    if (!url) continue;
    good.push({
      title: p.title,
      url,
      ext: mime.includes('png') ? '.png' : '.jpg',
      width: info.width,
      height: info.height,
    });
  }
  return good.slice(0, maxWanted);
}

async function searchMetMuseum(query, maxWanted = 2) {
  const s = await getJson(
    `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(query)}`,
    H_BROWSER,
  );
  const ids = (s?.objectIDs || []).slice(0, 8);
  const out = [];
  for (const id of ids) {
    await sleep(180);
    const obj = await getJson(
      `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`,
      H_BROWSER,
    );
    const imgUrl = obj?.primaryImageSmall || obj?.primaryImage;
    if (imgUrl && obj?.isPublicDomain) {
      out.push({ url: imgUrl, title: obj.title || `met_${id}`, ext: '.jpg' });
      if (out.length >= maxWanted) break;
    }
  }
  return out;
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

const SLOTS = [
  {
    slot: 'b03_pierre_cartier_portrait',
    wiki: ['"Pierre Cartier"', '"Louis Cartier"', 'French gentleman portrait 1910'],
  },
  {
    slot: 'b04_paris_apprentice_bench',
    wiki: ['goldsmith workshop painting', 'jeweler workshop 19th century painting'],
  },
  {
    slot: 'b05_vintage_jeweler_tools',
    wiki: ['goldsmith tools workbench', 'jeweler tools hammer loupe'],
  },
  {
    slot: 'b06_paris_atelier_1847',
    wiki: ['Place Vendome Paris facade', 'Rue de la Paix Paris architecture'],
  },
  {
    slot: 'b07_empress_eugenie_court',
    wiki: ['"Empress Eugenie" Winterhalter', '"Eugenie de Montijo" portrait painting'],
  },
  {
    slot: 'b08_gilded_lady_pearls',
    wiki: ['John Singer Sargent pearl necklace portrait', 'Giovanni Boldini pearl necklace portrait'],
    met: 'pearl necklace portrait woman',
  },
  {
    slot: 'b09_pearl_double_strand_macro',
    wiki: ['natural pearl necklace Cartier', 'double strand pearl necklace'],
    met: 'pearl necklace Cartier',
  },
  {
    slot: 'b13_obsidian_natural_oyster_pearl',
    wiki: ['Pinctada pearl oyster shell', 'natural pearl in oyster shell'],
  },
  {
    slot: 'b14_cultured_pearl_harvest',
    wiki: ['Akoya cultured pearls', 'pearl farm harvest oysters'],
  },
  {
    slot: 'b15_cultured_pearls_abundance',
    wiki: ['pearl strands necklace display', 'white pearl necklaces pile'],
  },
  {
    slot: 'b16_santos_1904_biplane',
    wiki: ['Alberto Santos-Dumont 14-bis', 'Alberto Santos-Dumont Demoiselle flight'],
  },
  {
    slot: 'b17_santos_wristwatch_macro',
    wiki: ['Cartier Santos wristwatch', 'Cartier Santos-Dumont watch'],
    met: 'Cartier wristwatch',
  },
  {
    slot: 'b19_love_screw_macro',
    wiki: ['Cartier Love bracelet', 'gold bangle bracelet screw'],
  },
  {
    slot: 'b20_micrometer_precision',
    wiki: ['micrometer caliper closeup', 'vernier caliper watchmaker jeweler'],
  },
  {
    slot: 'b21_obsidian_bench_sketch',
    wiki: ['Cartier jewelry design drawing', 'jewelry design sketch gouache'],
    met: 'Cartier jewelry drawing',
  },
  {
    slot: 'b22_palace_hall_bright',
    wiki: ['Galerie des Glaces Versailles daylight', 'Hall of Mirrors Versailles'],
  },
  {
    slot: 'b23_workbench_hands_bright',
    wiki: ['goldsmith hands crafting ring', 'jeweler hands workbench gold'],
  },
  {
    slot: 'b24a_finale_pearl_velvet',
    wiki: ['pearl necklace museum exhibition', 'white pearl necklace clasp'],
    met: 'natural pearl necklace',
  },
  {
    slot: 'b24b_cartier_ny_split',
    wiki: ['Cartier Building 653 Fifth Avenue', 'Morton F. Plant House Cartier'],
  },
];

async function main() {
  const index = {};
  for (const spec of SLOTS) {
    console.log(`\n=== SLOT: ${spec.slot} ===`);
    const found = [];
    for (const q of spec.wiki) {
      await sleep(380);
      const items = await searchWikimedia(q, 2);
      for (const it of items) {
        if (!found.some((x) => x.url === it.url)) {
          found.push(it);
        }
      }
      if (found.length >= 3) break;
    }
    if (found.length < 2 && spec.met) {
      const mItems = await searchMetMuseum(spec.met, 2);
      found.push(...mItems);
    }

    const saved = [];
    let idx = 1;
    for (const item of found.slice(0, 3)) {
      await sleep(360);
      const outName = `${spec.slot}__c${idx}${item.ext}`;
      const res = await downloadBinary(item.url, path.join(CAND_DIR, outName), H_WIKI);
      if (res) saved.push(outName);
      idx += 1;
    }
    index[spec.slot] = saved;
  }

  // Also fetch 4 live-action Mixkit jewelry / goldsmith workbench videos
  console.log('\n=== MIXKIT LIVE-ACTION JEWELRY / CRAFTSMAN CLIPS ===');
  const mixkitPages = [
    { prefix: 'mk_craft', url: 'https://mixkit.co/free-stock-video/craftsman/' },
    { prefix: 'mk_jewel', url: 'https://mixkit.co/free-stock-video/jewelry/' },
  ];
  for (const mp of mixkitPages) {
    const html = await fetchHtml(mp.url);
    const vids = scrapeMixkitVideos(html).slice(0, 3);
    for (const v of vids) {
      await sleep(350);
      await downloadBinary(
        v.url,
        path.join(CAND_DIR, `${mp.prefix}_${v.id}.mp4`),
        H_BROWSER,
        50000,
      );
    }
  }

  fs.writeFileSync(path.join(CAND_DIR, 'candidates_index.json'), JSON.stringify(index, null, 2));
  console.log('\nDONE fetching candidates.');
}

main();
