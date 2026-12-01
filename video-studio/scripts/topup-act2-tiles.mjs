#!/usr/bin/env node
/**
 * topup-act2-tiles.mjs
 * Computes the EXACT tile list required on every single rendered frame (0..504 @ 30fps)
 * matching GeoMapEngine.tsx 1:1, and downloads any missing ESRI World Imagery tiles.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');
const STORYBOARD_PATH = path.join(STUDIO_ROOT, 'public', 'diamond-video', 'act2-geo-storyboard.json');
const TILES_ROOT = path.join(STUDIO_ROOT, 'public', 'diamond-video', 'geo-assets', 'tiles');
const ESRI_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile';
const TILE_SIZE = 256;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const easeInOutSine = (u) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u, 0, 1));
const clampLat = (lat) => clamp(lat, -85.05112878, 85.05112878);

function lonLatToWorldPx(lon, lat, zoom) {
  const worldSize = TILE_SIZE * Math.pow(2, zoom);
  const worldX = ((lon + 180) / 360) * worldSize;
  const latRad = (clampLat(lat) * Math.PI) / 180;
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  const worldY = (0.5 - mercN / (2 * Math.PI)) * worldSize;
  return { worldX, worldY };
}

function interpolateCamera(keyframes, timeSec) {
  const sorted = [...keyframes].sort((a, b) => a.timeSec - b.timeSec);
  if (timeSec <= sorted[0].timeSec) return sorted[0];
  const last = sorted[sorted.length - 1];
  if (timeSec >= last.timeSec) return last;
  let segIdx = 0;
  for (let i = 0; i < sorted.length - 1; i++) {
    if (timeSec >= sorted[i].timeSec && timeSec <= sorted[i + 1].timeSec) {
      segIdx = i;
      break;
    }
  }
  const a = sorted[segIdx];
  const b = sorted[segIdx + 1];
  const span = Math.max(0.0001, b.timeSec - a.timeSec);
  const e = easeInOutSine((timeSec - a.timeSec) / span);
  return {
    lon: a.lon + (b.lon - a.lon) * e,
    lat: a.lat + (b.lat - a.lat) * e,
    zoom: a.zoom + (b.zoom - a.zoom) * e,
  };
}

async function main() {
  const sb = JSON.parse(fs.readFileSync(STORYBOARD_PATH, 'utf8'));
  const width = 1080;
  const height = 1920;
  const fps = 30;
  const totalFrames = Math.ceil(sb.meta.durationSec * fps);

  const missing = [];
  const seen = new Set();

  for (let f = 0; f <= totalFrames; f++) {
    const cam = interpolateCamera(sb.cameraKeyframes, f / fps);
    const tileZoom = clamp(Math.round(cam.zoom), 1, 9);
    const tilesPerSide = Math.pow(2, tileZoom);
    const { worldX: camPxX, worldY: camPxY } = lonLatToWorldPx(cam.lon, cam.lat, cam.zoom);
    const tileDisplaySize = TILE_SIZE * Math.pow(2, cam.zoom - tileZoom);

    const minTileX = Math.floor((camPxX - width / 2) / tileDisplaySize) - 1;
    const maxTileX = Math.floor((camPxX + width / 2) / tileDisplaySize) + 1;
    const minTileY = Math.max(0, Math.floor((camPxY - height / 2) / tileDisplaySize) - 1);
    const maxTileY = Math.min(tilesPerSide - 1, Math.floor((camPxY + height / 2) / tileDisplaySize) + 1);

    for (let ty = minTileY; ty <= maxTileY; ty++) {
      for (let rawX = minTileX; rawX <= maxTileX; rawX++) {
        const tx = ((rawX % tilesPerSide) + tilesPerSide) % tilesPerSide;
        const key = `${tileZoom}/${ty}/${tx}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const filePath = path.join(TILES_ROOT, String(tileZoom), String(ty), `${tx}.jpg`);
        if (!fs.existsSync(filePath) || fs.statSync(filePath).size === 0) {
          missing.push({ z: tileZoom, y: ty, x: tx, key, filePath });
        }
      }
    }
  }

  console.log(`Total per-frame unique tiles=${seen.size}, missing=${missing.length}`);
  if (missing.length === 0) return;

  let cursor = 0;
  let downloaded = 0;
  async function worker() {
    while (cursor < missing.length) {
      const item = missing[cursor++];
      fs.mkdirSync(path.dirname(item.filePath), { recursive: true });
      const url = `${ESRI_URL}/${item.z}/${item.y}/${item.x}`;
      const res = await fetch(url, { headers: { 'User-Agent': 'HuyKVideoStudio/1.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${item.key}`);
      fs.writeFileSync(item.filePath, Buffer.from(await res.arrayBuffer()));
      downloaded++;
    }
  }
  await Promise.all(Array.from({ length: Math.min(6, missing.length) }, () => worker()));
  console.log(`Topped up ${downloaded} edge tiles cleanly.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
