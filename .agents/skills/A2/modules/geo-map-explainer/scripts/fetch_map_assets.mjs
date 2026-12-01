#!/usr/bin/env node
/**
 * fetch_map_assets.mjs
 * Zero-dependency ESRI World Imagery slippy tile & Natural Earth GeoJSON fetcher
 * for the `geo-map-explainer` Remotion skill.
 *
 * Usage:
 *   node fetch_map_assets.mjs --storyboard <path> --out <dir> [--dry-run] [--skip-geojson] [--concurrency 4]
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ESRI_TILE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile';
const NATURAL_EARTH_COUNTRIES_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson';
const TILE_SIZE = 256;
const MIN_TILE_ZOOM = 1;
const MAX_TILE_ZOOM = 9;

function parseArgs(argv) {
  const args = {
    storyboard: '',
    out: '',
    dryRun: false,
    skipGeojson: false,
    concurrency: 4,
  };
  for (let i = 2; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === '--storyboard' && argv[i + 1]) {
      args.storyboard = argv[++i];
    } else if (flag === '--out' && argv[i + 1]) {
      args.out = argv[++i];
    } else if (flag === '--dry-run') {
      args.dryRun = true;
    } else if (flag === '--skip-geojson') {
      args.skipGeojson = true;
    } else if (flag === '--concurrency' && argv[i + 1]) {
      args.concurrency = Math.max(1, Math.min(12, Number(argv[++i]) || 4));
    } else if (flag === '--help' || flag === '-h') {
      console.log(
        'Usage: node fetch_map_assets.mjs --storyboard <path> --out <dir> [--dry-run] [--skip-geojson] [--concurrency 4]',
      );
      process.exit(0);
    }
  }
  if (!args.storyboard || !args.out) {
    console.error('Error: --storyboard and --out are required.');
    process.exit(1);
  }
  return args;
}

function easeInOutSine(u) {
  const clamped = Math.max(0, Math.min(1, u));
  return 0.5 - 0.5 * Math.cos(Math.PI * clamped);
}

function clampLat(lat) {
  return Math.max(-85.05112878, Math.min(85.05112878, lat));
}

function lonLatToWorldPx(lon, lat, zoom) {
  const worldSize = TILE_SIZE * Math.pow(2, zoom);
  const worldX = ((lon + 180) / 360) * worldSize;
  const latRad = (clampLat(lat) * Math.PI) / 180;
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  const worldY = (0.5 - mercN / (2 * Math.PI)) * worldSize;
  return { worldX, worldY };
}

function interpolateCameraAt(keyframes, timeSec) {
  if (keyframes.length === 0) {
    return { lon: 0, lat: 0, zoom: 2 };
  }
  if (timeSec <= keyframes[0].timeSec || keyframes.length === 1) {
    return { lon: keyframes[0].lon, lat: keyframes[0].lat, zoom: keyframes[0].zoom };
  }
  const last = keyframes[keyframes.length - 1];
  if (timeSec >= last.timeSec) {
    return { lon: last.lon, lat: last.lat, zoom: last.zoom };
  }

  let segIdx = 0;
  for (let i = 0; i < keyframes.length - 1; i += 1) {
    if (timeSec >= keyframes[i].timeSec && timeSec <= keyframes[i + 1].timeSec) {
      segIdx = i;
      break;
    }
  }
  const a = keyframes[segIdx];
  const b = keyframes[segIdx + 1];
  const span = Math.max(0.0001, b.timeSec - a.timeSec);
  const rawT = (timeSec - a.timeSec) / span;
  const e = a.easing === 'linear' ? rawT : easeInOutSine(rawT);

  return {
    lon: a.lon + (b.lon - a.lon) * e,
    lat: a.lat + (b.lat - a.lat) * e,
    zoom: a.zoom + (b.zoom - a.zoom) * e,
  };
}

function collectRequiredTiles(storyboard) {
  const width = storyboard.meta?.width ?? 1080;
  const height = storyboard.meta?.height ?? 1920;
  const durationSec = storyboard.meta?.durationSec ?? 45;
  const keyframes = [...(storyboard.cameraKeyframes ?? [])].sort(
    (a, b) => a.timeSec - b.timeSec,
  );

  // Sample every 0.2s plus exact keyframe timestamps so every intermediate zoom level is covered
  const sampleTimes = new Set(keyframes.map((k) => k.timeSec));
  for (let t = 0; t <= durationSec; t += 0.2) {
    sampleTimes.add(Number(t.toFixed(2)));
  }

  const tileMap = new Map();

  for (const t of sampleTimes) {
    const cam = interpolateCameraAt(keyframes, t);
    const tileZoom = Math.max(
      MIN_TILE_ZOOM,
      Math.min(MAX_TILE_ZOOM, Math.round(cam.zoom)),
    );
    const tilesPerSide = Math.pow(2, tileZoom);
    const { worldX: camPxX, worldY: camPxY } = lonLatToWorldPx(
      cam.lon,
      cam.lat,
      cam.zoom,
    );
    const tileDisplaySize = TILE_SIZE * Math.pow(2, cam.zoom - tileZoom);

    const minWorldX = camPxX - width / 2;
    const maxWorldX = camPxX + width / 2;
    const minWorldY = camPxY - height / 2;
    const maxWorldY = camPxY + height / 2;

    const minTileX = Math.floor(minWorldX / tileDisplaySize) - 1;
    const maxTileX = Math.floor(maxWorldX / tileDisplaySize) + 1;
    const minTileY = Math.max(0, Math.floor(minWorldY / tileDisplaySize) - 1);
    const maxTileY = Math.min(
      tilesPerSide - 1,
      Math.floor(maxWorldY / tileDisplaySize) + 1,
    );

    // If camera is super zoomed out so viewport exceeds entire planet width, cap span cleanly
    const xCount = Math.min(tilesPerSide, maxTileX - minTileX + 1);
    const startX = xCount >= tilesPerSide ? 0 : minTileX;
    const endX = startX + xCount - 1;

    for (let ty = minTileY; ty <= maxTileY; ty += 1) {
      for (let rawX = startX; rawX <= endX; rawX += 1) {
        const tx = ((rawX % tilesPerSide) + tilesPerSide) % tilesPerSide;
        const key = `${tileZoom}/${ty}/${tx}`;
        if (!tileMap.has(key)) {
          tileMap.set(key, { z: tileZoom, y: ty, x: tx, key });
        }
      }
    }
  }

  return [...tileMap.values()].sort(
    (a, b) => a.z - b.z || a.y - b.y || a.x - b.x,
  );
}

async function fetchWithRetry(url, attempts = 3) {
  let lastErr = null;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'GeoMapExplainerSkill/1.0 (+https://github.com)',
        },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${url}`);
      }
      return res;
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 350 * (i + 1)));
    }
  }
  throw lastErr;
}

async function downloadTiles(tiles, tilesRoot, concurrency) {
  let downloaded = 0;
  let cached = 0;
  let failed = 0;
  let cursor = 0;

  async function worker() {
    while (cursor < tiles.length) {
      const idx = cursor++;
      const tile = tiles[idx];
      const outPath = path.join(tilesRoot, String(tile.z), String(tile.y), `${tile.x}.jpg`);
      if (fs.existsSync(outPath) && fs.statSync(outPath).size > 0) {
        cached += 1;
        continue;
      }
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const url = `${ESRI_TILE_URL}/${tile.z}/${tile.y}/${tile.x}`;
      try {
        const res = await fetchWithRetry(url, 3);
        const buf = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(outPath, buf);
        downloaded += 1;
      } catch (err) {
        failed += 1;
        console.warn(`Warning: failed tile ${tile.key}: ${err.message}`);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, Math.max(1, tiles.length)) }, () =>
      worker(),
    ),
  );
  return { downloaded, cached, failed };
}

function getFeatureIso(props = {}) {
  const candidates = [props.ISO_A3, props.ADM0_A3, props.ISO_A3_EH, props.BRK_A3];
  for (const val of candidates) {
    if (typeof val === 'string' && val.trim() && val !== '-99') {
      return val.trim().toUpperCase();
    }
  }
  return '';
}

async function fetchCountryPolygons(isoCodes, outDir) {
  const cachePath = path.join(outDir, 'countries_110m.geojson');
  let rawJson;
  if (fs.existsSync(cachePath) && fs.statSync(cachePath).size > 0) {
    rawJson = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
  } else {
    console.log(`Downloading Natural Earth 110m countries GeoJSON...`);
    const res = await fetchWithRetry(NATURAL_EARTH_COUNTRIES_URL, 3);
    const text = await res.text();
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(cachePath, text, 'utf8');
    rawJson = JSON.parse(text);
  }

  const wanted = new Set(isoCodes.map((c) => c.toUpperCase()));
  const extracted = {};
  for (const feat of rawJson.features ?? []) {
    const props = feat.properties ?? {};
    const candidates = [props.ISO_A3, props.ADM0_A3, props.ISO_A3_EH]
      .filter((v) => typeof v === 'string' && v !== '-99')
      .map((v) => v.toUpperCase());
    const matchedIso = candidates.find((c) => wanted.has(c)) || getFeatureIso(props);
    if (wanted.has(matchedIso) && !extracted[matchedIso] && feat.geometry) {
      extracted[matchedIso] = feat.geometry;
    }
  }

  const missing = [...wanted].filter((code) => !extracted[code]);
  const polygonsOutPath = path.join(outDir, 'polygons.json');
  fs.writeFileSync(polygonsOutPath, JSON.stringify(extracted, null, 2), 'utf8');
  return {
    extractedCount: Object.keys(extracted).length,
    missing,
    polygonsOutPath,
  };
}

async function main() {
  const args = parseArgs(process.argv);
  const storyboardPath = path.resolve(args.storyboard);
  const outDir = path.resolve(args.out);
  const storyboard = JSON.parse(fs.readFileSync(storyboardPath, 'utf8'));

  const tiles = collectRequiredTiles(storyboard);
  const tilesByZoom = {};
  for (const t of tiles) {
    tilesByZoom[t.z] = (tilesByZoom[t.z] ?? 0) + 1;
  }

  const isoCodes = [
    ...new Set(
      (storyboard.polygons ?? [])
        .map((p) => p.isoA3)
        .filter((v) => typeof v === 'string' && v.trim().length > 0)
        .map((v) => v.trim().toUpperCase()),
    ),
  ];
  const customPolygonCount = (storyboard.polygons ?? []).filter(
    (p) => !p.isoA3 && Array.isArray(p.coordinates),
  ).length;

  const summary = {
    storyboard: storyboardPath,
    outDir,
    dryRun: args.dryRun,
    zoomLevels: Object.keys(tilesByZoom).map(Number),
    tilesByZoom,
    totalUniqueTiles: tiles.length,
    isoCodes,
    customPolygonCount,
  };

  if (args.dryRun) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  fs.mkdirSync(outDir, { recursive: true });
  const tilesRoot = path.join(outDir, 'tiles');
  console.log(
    `Fetching ${tiles.length} ESRI World Imagery tiles across zoom levels [${summary.zoomLevels.join(', ')}]...`,
  );
  const tileStats = await downloadTiles(tiles, tilesRoot, args.concurrency);
  console.log(
    `Tiles ready: downloaded=${tileStats.downloaded}, cached=${tileStats.cached}, failed=${tileStats.failed}`,
  );

  if (!args.skipGeojson && isoCodes.length > 0) {
    const polyStats = await fetchCountryPolygons(isoCodes, outDir);
    console.log(
      `Extracted ${polyStats.extractedCount}/${isoCodes.length} country geometries -> ${polyStats.polygonsOutPath}`,
    );
    if (polyStats.missing.length > 0) {
      console.warn(`Missing ISO A3 geometries: ${polyStats.missing.join(', ')}`);
    }
  } else if (!args.skipGeojson) {
    fs.writeFileSync(path.join(outDir, 'polygons.json'), '{}\n', 'utf8');
  }

  if (tileStats.failed > 0) {
    process.exitCode = 2;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
