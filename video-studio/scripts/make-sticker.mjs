import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');

const inputPath = process.argv[2] || path.join(projectRoot, 'assets', 'graphics', 'host_huyk_sticker_raw.png');
const outputPath = process.argv[3] || path.join(projectRoot, 'assets', 'graphics', 'host_huyk_sticker.png');

if (!fs.existsSync(inputPath)) {
  throw new Error(`Sticker raw PNG not found: ${inputPath}`);
}

const rawBuf = fs.readFileSync(inputPath);
const src = PNG.sync.read(rawBuf);
const { width: W, height: H, data: srcData } = src;

console.log(`Loaded raw sticker PNG: ${W}x${H}`);

// Sample outer perimeter to determine exact green-screen reference color
let bgR = 0, bgG = 0, bgB = 0, bgCount = 0;
for (let x = 0; x < W; x += 2) {
  for (const y of [2, 6, Math.floor(H * 0.25), Math.floor(H * 0.5)]) {
    if (x < 25 || x > W - 25 || y < 25) {
      const idx = (y * W + x) * 4;
      bgR += srcData[idx];
      bgG += srcData[idx + 1];
      bgB += srcData[idx + 2];
      bgCount++;
    }
  }
}
bgR /= bgCount;
bgG /= bgCount;
bgB /= bgCount;
console.log(`Estimated green screen RGB: (${bgR.toFixed(1)}, ${bgG.toFixed(1)}, ${bgB.toFixed(1)})`);

// Compute alpha matte and despill
const alpha = new Float32Array(W * H);
const rgbOut = new Uint8Array(W * H * 3);

for (let i = 0; i < W * H; i++) {
  const r = srcData[i * 4];
  const g = srcData[i * 4 + 1];
  const b = srcData[i * 4 + 2];

  // Green dominance metric (works robustly on #00FF00 and slight studio gradient)
  const maxRB = Math.max(r, b);
  const greenExcess = g - maxRB;

  // Color distance to measured backdrop
  const distBg = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);

  // Soft matte thresholds
  let a = 1.0;
  if (greenExcess > 38 && distBg < 175) {
    a = 0.0;
  } else if (greenExcess > 16 && distBg < 215) {
    // Feather edge smoothly
    const t1 = Math.max(0, Math.min(1, (greenExcess - 16) / 22));
    const t2 = Math.max(0, Math.min(1, (215 - distBg) / 40));
    a = 1.0 - t1 * t2;
  }

  alpha[i] = a;

  // Green spill suppression near edge / hair
  let outR = r;
  let outG = g;
  let outB = b;
  if (a > 0 && greenExcess > 4) {
    const clampedG = Math.min(g, maxRB + 6);
    const blend = a < 0.98 ? 0.92 : 0.45;
    outG = Math.round(g * (1 - blend) + clampedG * blend);
  }
  rgbOut[i * 3] = outR;
  rgbOut[i * 3 + 1] = outG;
  rgbOut[i * 3 + 2] = outB;
}

// Flood-fill background from corners so enclosed neutral tones stay solid and stray green specks vanish
const visited = new Uint8Array(W * H);
const queue = new Int32Array(W * H);
let qHead = 0, qTail = 0;

function tryPush(x, y) {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const idx = y * W + x;
  if (visited[idx]) return;
  if (alpha[idx] < 0.45) {
    visited[idx] = 1;
    queue[qTail++] = idx;
  }
}

for (let x = 0; x < W; x++) {
  tryPush(x, 0);
  tryPush(x, H - 1);
}
for (let y = 0; y < H; y++) {
  tryPush(0, y);
  tryPush(W - 1, y);
}

while (qHead < qTail) {
  const idx = queue[qHead++];
  const x = idx % W;
  const y = (idx - x) / W;
  tryPush(x - 1, y);
  tryPush(x + 1, y);
  tryPush(x, y - 1);
  tryPush(x, y + 1);
}

// Keep soft edge pixels directly adjacent to solid foreground; wipe disconnected exterior background
const cleanAlpha = new Float32Array(W * H);
for (let i = 0; i < W * H; i++) {
  cleanAlpha[i] = visited[i] ? 0.0 : alpha[i];
}

// Despeckle + 1px edge choke to remove thin dark anti-aliased fringe before white stroke dilation
let curAlpha = new Float32Array(cleanAlpha);
for (let pass = 0; pass < 2; pass++) {
  const nextAlpha = new Float32Array(curAlpha);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const idx = y * W + x;
      if (curAlpha[idx] > 0) {
        let solidNeighbors = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (curAlpha[(y + dy) * W + (x + dx)] > 0.65) solidNeighbors++;
          }
        }
        if (pass === 0 && solidNeighbors < 5) {
          nextAlpha[idx] = 0;
        } else if (pass === 1 && (curAlpha[idx] < 0.85 || solidNeighbors < 6)) {
          nextAlpha[idx] = 0;
        }
      }
    }
  }
  curAlpha = nextAlpha;
}
for (let i = 0; i < W * H; i++) {
  cleanAlpha[i] = curAlpha[i];
}

// Find bounding box of subject
let minX = W, minY = H, maxX = -1, maxY = -1;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (cleanAlpha[y * W + x] > 0.25) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

if (maxX <= minX || maxY <= minY) {
  throw new Error('Failed to detect Host foreground subject during chroma keying.');
}

const strokeRadius = 12;
const pad = 26;
const cropX0 = Math.max(0, minX - pad);
const cropY0 = Math.max(0, minY - pad);
const cropX1 = Math.min(W - 1, maxX + pad);
const cropY1 = Math.min(H - 1, maxY + pad);
const outW = cropX1 - cropX0 + 1;
const outH = cropY1 - cropY0 + 1;

// Precompute circular kernel offsets for white border dilation (radius = 12px)
const kernel = [];
for (let dy = -strokeRadius; dy <= strokeRadius; dy++) {
  for (let dx = -strokeRadius; dx <= strokeRadius; dx++) {
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist <= strokeRadius + 0.5) {
      kernel.push({ dx, dy, dist });
    }
  }
}

const outPng = new PNG({ width: outW, height: outH });

for (let oy = 0; oy < outH; oy++) {
  const sy = cropY0 + oy;
  for (let ox = 0; ox < outW; ox++) {
    const sx = cropX0 + ox;
    const sIdx = sy * W + sx;
    const oIdx = (oy * outW + ox) * 4;

    const fgA = cleanAlpha[sIdx];

    // Check max foreground alpha within strokeRadius (for crisp white border)
    let strokeMask = 0;
    if (fgA < 0.99) {
      let minDist = strokeRadius + 2;
      for (let k = 0; k < kernel.length; k++) {
        const nx = sx + kernel[k].dx;
        const ny = sy + kernel[k].dy;
        if (nx >= 0 && nx < W && ny >= 0 && ny < H) {
          if (cleanAlpha[ny * W + nx] > 0.65 && kernel[k].dist < minDist) {
            minDist = kernel[k].dist;
          }
        }
      }
      if (minDist <= strokeRadius) {
        // Anti-aliased outer rim of the 12px white stroke
        strokeMask = Math.min(1, Math.max(0, strokeRadius - minDist + 0.8));
      }
    }

    // Composite: pure white sticker border -> foreground subject (drop shadow handled cleanly in CSS)
    const bgLayerA = strokeMask;
    const outA = fgA + bgLayerA * (1 - fgA);

    if (outA < 0.01) {
      outPng.data[oIdx] = 0;
      outPng.data[oIdx + 1] = 0;
      outPng.data[oIdx + 2] = 0;
      outPng.data[oIdx + 3] = 0;
    } else {
      const fgR = rgbOut[sIdx * 3];
      const fgG = rgbOut[sIdx * 3 + 1];
      const fgB = rgbOut[sIdx * 3 + 2];

      const compR = (fgR * fgA + 255 * bgLayerA * (1 - fgA)) / outA;
      const compG = (fgG * fgA + 255 * bgLayerA * (1 - fgA)) / outA;
      const compB = (fgB * fgA + 255 * bgLayerA * (1 - fgA)) / outA;

      outPng.data[oIdx] = Math.round(compR);
      outPng.data[oIdx + 1] = Math.round(compG);
      outPng.data[oIdx + 2] = Math.round(compB);
      outPng.data[oIdx + 3] = Math.round(outA * 255);
    }
  }
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, PNG.sync.write(outPng));
console.log(`Saved cutout sticker PNG (${outW}x${outH}) to: ${outputPath}`);
