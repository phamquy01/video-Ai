import fs from 'node:fs';
const H = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0' };
async function run() {
  const pages = [
    'https://www.vancleefarpels.com/us/en/collections/high-jewelry/signature-collections/zip.html',
    'https://www.vancleefarpels.com/us/en/la-maison/spirits-and-inspirations/inspirations/couture/zip-necklace.html',
    'https://www.vancleefarpels.com/us/en/collections/high-jewelry/signature-collections/zip/zip-antique.html',
  ];
  for (const u of pages) {
    try {
      const r = await fetch(u, { headers: H, signal: AbortSignal.timeout(10000) });
      console.log('PAGE:', u, r.status);
      if (r.ok) {
        const html = await r.text();
        const matches = html.match(/\/content\/dam\/[^"'\s>]*zip[^"'\s>]+\.(?:jpg|jpeg|png|webp)/gi) || [];
        console.log('DAM ZIP:', [...new Set(matches)]);
      }
    } catch (e) { console.log(u, e.message); }
  }
  // Also search Met for 19th century portrait painting woman diamond earrings
  const ms = await (await fetch('https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&q=portrait+woman+diamond+earrings+1880', { headers: H })).json();
  for (const id of (ms?.objectIDs || []).slice(0, 8)) {
    const o = await (await fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects/' + id, { headers: H })).json();
    if (o?.primaryImageSmall) console.log('MET VIC:', id, o.title, o.objectDate, o.primaryImageSmall);
  }
}
run();
