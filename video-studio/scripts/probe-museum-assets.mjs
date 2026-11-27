import fs from 'node:fs';
import path from 'node:path';

const H = { 'User-Agent': 'HuyKJewelryVideoBot/1.0 (https://vienchibao.com)' };

async function getJson(url) {
  try {
    const r = await fetch(url, { headers: H });
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

async function run() {
  console.log('=== 1. MET OBJECTS ===');
  const metIds = [
    16828, 650949, 157919, 10107,
    198636, 843259, 197157, 197160,
    19083, 742529, 715709,
    198291, 75826, 312367, 909986,
    909985, 909778, 245812,
  ];
  for (const id of metIds) {
    const o = await getJson(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
    if (o && o.primaryImage) {
      console.log(`MET#${id} | ${o.title} (${o.objectDate}) | primary: ${o.primaryImage} | extras: ${JSON.stringify(o.additionalImages || [])}`);
    }
  }

  console.log('\n=== 2. MET SEARCHES ===');
  const metQueries = [
    'earrings covers gold',
    'snap-on covers',
    'locket ring',
    'pomander ring',
    'miniature portrait ring',
    'parure diamond',
    'art deco diamond bracelet',
    'Victorian lady diamond earrings portrait',
  ];
  for (const q of metQueries) {
    const s = await getJson(`https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&q=${encodeURIComponent(q)}`);
    console.log(`MET SEARCH "${q}": total=${s?.total}, ids=${JSON.stringify((s?.objectIDs || []).slice(0, 8))}`);
  }

  console.log('\n=== 3. V&A MUSEUM SEARCHES ===');
  const vaQueries = [
    'locket ring',
    'portrait ring',
    'tiara parure',
    'art deco diamond',
    'earrings cover',
    'goldsmith workshop',
    'scent ring',
  ];
  for (const q of vaQueries) {
    const v = await getJson(`https://api.vam.ac.uk/v2/objects/search?images_exist=1&page_size=6&q=${encodeURIComponent(q)}`);
    const recs = (v?.records || []).map(r => ({
      sys: r.systemNumber,
      title: r._primaryTitle || r.objectType,
      date: r._primaryDate,
      img: r._primaryImageId,
      url: r._primaryImageId ? `https://framemark.vam.ac.uk/collections/${r._primaryImageId}/full/!1600,1600/0/default.jpg` : null,
    }));
    console.log(`V&A "${q}":`, JSON.stringify(recs));
  }

  console.log('\n=== 4. WIKIMEDIA COMMONS SEARCHES ===');
  const wikiQueries = [
    'goldsmith workbench hands',
    'jeweler bench ring',
    'Goldschmied Arbeit',
    'poison ring',
    'Van Cleef Arpels Zip',
    'diamond parure tiara',
    'Art Deco diamond bracelet',
    'locket ring',
    'portrait miniature ring',
    'Queen Victoria diamond earrings',
  ];
  for (const q of wikiQueries) {
    const w = await getJson(`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url|size|mime&format=json&gsrsearch=${encodeURIComponent(q)}`);
    const pages = Object.values(w?.query?.pages || {}).map(p => {
      const ii = p.imageinfo?.[0];
      return { title: p.title, w: ii?.width, h: ii?.height, mime: ii?.mime, url: ii?.url };
    });
    console.log(`WIKI "${q}":`, JSON.stringify(pages));
  }
}

run().catch(console.error);
