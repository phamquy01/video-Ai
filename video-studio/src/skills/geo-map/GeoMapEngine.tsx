import React from 'react';
import { Img, staticFile } from 'remotion';
import type {
  CameraKeyframe,
  GeoJsonGeometry,
  GeoStoryboard,
  LonLat,
  PolygonGeoJsonMap,
} from './types';

const TILE_SIZE = 256;
const MIN_TILE_ZOOM = 1;
const MAX_TILE_ZOOM = 9;
const FONT_FAMILY = '"Montserrat", sans-serif';

export interface CameraState {
  lon: number;
  lat: number;
  zoom: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeInOutSine(u: number): number {
  const t = clamp(u, 0, 1);
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

function clampLat(lat: number): number {
  return clamp(lat, -85.05112878, 85.05112878);
}

export function lonLatToWorldPx(
  lon: number,
  lat: number,
  zoom: number,
): { worldX: number; worldY: number; worldSize: number } {
  const worldSize = TILE_SIZE * Math.pow(2, zoom);
  const worldX = ((lon + 180) / 360) * worldSize;
  const latRad = (clampLat(lat) * Math.PI) / 180;
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  const worldY = (0.5 - mercN / (2 * Math.PI)) * worldSize;
  return { worldX, worldY, worldSize };
}

export function interpolateCamera(
  keyframes: CameraKeyframe[],
  timeSec: number,
): CameraState {
  if (keyframes.length === 0) {
    return { lon: 0, lat: 0, zoom: 2 };
  }
  const sorted = [...keyframes].sort((a, b) => a.timeSec - b.timeSec);
  if (timeSec <= sorted[0].timeSec || sorted.length === 1) {
    return { lon: sorted[0].lon, lat: sorted[0].lat, zoom: sorted[0].zoom };
  }
  const last = sorted[sorted.length - 1];
  if (timeSec >= last.timeSec) {
    return { lon: last.lon, lat: last.lat, zoom: last.zoom };
  }

  let segIdx = 0;
  for (let i = 0; i < sorted.length - 1; i += 1) {
    if (timeSec >= sorted[i].timeSec && timeSec <= sorted[i + 1].timeSec) {
      segIdx = i;
      break;
    }
  }
  const a = sorted[segIdx];
  const b = sorted[segIdx + 1];
  const span = Math.max(0.0001, b.timeSec - a.timeSec);
  const rawT = (timeSec - a.timeSec) / span;
  const e = a.easing === 'linear' ? rawT : easeInOutSine(rawT);

  return {
    lon: a.lon + (b.lon - a.lon) * e,
    lat: a.lat + (b.lat - a.lat) * e,
    zoom: a.zoom + (b.zoom - a.zoom) * e,
  };
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0');
  const num = parseInt(full.slice(0, 6), 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerpHexColor(hexA: string, hexB: string, t: number): string {
  const u = clamp(t, 0, 1);
  const [r1, g1, b1] = parseHexRgb(hexA);
  const [r2, g2, b2] = parseHexRgb(hexB);
  const r = Math.round(r1 + (r2 - r1) * u);
  const g = Math.round(g1 + (g2 - g1) * u);
  const b = Math.round(b1 + (b2 - b1) * u);
  return `rgb(${r}, ${g}, ${b})`;
}

function envelopeOpacity(
  timeSec: number,
  startSec: number,
  endSec: number,
  fadeInSec = 0.35,
  fadeOutSec = 0.35,
): number {
  if (timeSec < startSec || timeSec > endSec) return 0;
  const inAlpha = fadeInSec > 0 ? clamp((timeSec - startSec) / fadeInSec, 0, 1) : 1;
  const outAlpha = fadeOutSec > 0 ? clamp((endSec - timeSec) / fadeOutSec, 0, 1) : 1;
  return Math.min(inAlpha, outAlpha);
}

function extractRings(geom: GeoJsonGeometry): LonLat[][][] {
  if (geom.type === 'Polygon') {
    return [geom.coordinates as LonLat[][]];
  }
  return geom.coordinates as LonLat[][][];
}

interface ScreenPt {
  x: number;
  y: number;
}

function sampleSmoothSpline(pts: ScreenPt[], samplesPerSeg = 12): ScreenPt[] {
  if (pts.length <= 2) return pts;
  const out: ScreenPt[] = [pts[0]];
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 1; s <= samplesPerSeg; s += 1) {
      const t = s / samplesPerSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      out.push({ x, y });
    }
  }
  return out;
}

function polylineLength(pts: ScreenPt[]): number {
  let total = 0;
  for (let i = 1; i < pts.length; i += 1) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return total;
}

export interface GeoMapEngineProps {
  storyboard: GeoStoryboard;
  polygonGeoJson?: PolygonGeoJsonMap;
  timeSec: number;
}

export const GeoMapEngine: React.FC<GeoMapEngineProps> = ({
  storyboard,
  polygonGeoJson = {},
  timeSec,
}) => {
  const width = storyboard.meta.width ?? 1080;
  const height = storyboard.meta.height ?? 1920;
  const tileBasePath = (storyboard.meta.tileBasePath ?? 'geo-assets/tiles').replace(/\/+$/, '');

  const camera = interpolateCamera(storyboard.cameraKeyframes, timeSec);
  const { worldX: camPxX, worldY: camPxY, worldSize } = lonLatToWorldPx(
    camera.lon,
    camera.lat,
    camera.zoom,
  );

  const projectLonLat = (lon: number, lat: number, worldCopy = 0): ScreenPt => {
    const p = lonLatToWorldPx(lon, lat, camera.zoom);
    return {
      x: width / 2 + (p.worldX + worldCopy * worldSize - camPxX),
      y: height / 2 + (p.worldY - camPxY),
    };
  };

  // Slippy tile layer computation
  const tileZoom = clamp(Math.round(camera.zoom), MIN_TILE_ZOOM, MAX_TILE_ZOOM);
  const tilesPerSide = Math.pow(2, tileZoom);
  const tileDisplaySize = TILE_SIZE * Math.pow(2, camera.zoom - tileZoom);

  const minTileX = Math.floor((camPxX - width / 2) / tileDisplaySize) - 1;
  const maxTileX = Math.floor((camPxX + width / 2) / tileDisplaySize) + 1;
  const minTileY = Math.max(0, Math.floor((camPxY - height / 2) / tileDisplaySize) - 1);
  const maxTileY = Math.min(
    tilesPerSide - 1,
    Math.floor((camPxY + height / 2) / tileDisplaySize) + 1,
  );

  const visibleTiles: Array<{ key: string; src: string; left: number; top: number }> = [];
  for (let ty = minTileY; ty <= maxTileY; ty += 1) {
    for (let tx = minTileX; tx <= maxTileX; tx += 1) {
      const wrappedX = ((tx % tilesPerSide) + tilesPerSide) % tilesPerSide;
      const left = width / 2 + (tx * tileDisplaySize - camPxX);
      const top = height / 2 + (ty * tileDisplaySize - camPxY);
      visibleTiles.push({
        key: `${tileZoom}-${ty}-${tx}`,
        src: staticFile(`${tileBasePath}/${tileZoom}/${ty}/${wrappedX}.jpg`),
        left,
        top,
      });
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#091C3B',
        overflow: 'hidden',
      }}
    >
      {/* Satellite tile base layer with cool documentary grade */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: 'brightness(0.84) saturate(0.88) contrast(1.08)',
        }}
      >
        {visibleTiles.map((tile) => (
          <Img
            key={tile.key}
            src={tile.src}
            style={{
              position: 'absolute',
              left: tile.left,
              top: tile.top,
              width: tileDisplaySize + 0.8,
              height: tileDisplaySize + 0.8,
              display: 'block',
              pointerEvents: 'none',
            }}
          />
        ))}
      </div>

      {/* Subtle ocean atmosphere vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 48%, rgba(9, 28, 59, 0.06) 35%, rgba(6, 17, 38, 0.52) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Crisp SVG Vector Layer */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        <defs>
          <filter id="geo-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Polygons (countries & local water bodies, supporting morphing & world copies) */}
        {(storyboard.polygons ?? []).map((poly) => {
          const alpha = envelopeOpacity(
            timeSec,
            poly.startSec,
            poly.endSec,
            poly.fadeInSec ?? 0.4,
            poly.fadeOutSec ?? 0.4,
          );
          if (alpha <= 0) return null;

          const multiPolys: LonLat[][][] = poly.isoA3 && polygonGeoJson[poly.isoA3]
            ? extractRings(polygonGeoJson[poly.isoA3])
            : poly.coordinates
              ? [poly.coordinates]
              : [];

          if (multiPolys.length === 0) return null;

          let activeColor = poly.color;
          if (
            poly.morphToColor &&
            typeof poly.morphStartSec === 'number' &&
            typeof poly.morphEndSec === 'number'
          ) {
            const mT =
              (timeSec - poly.morphStartSec) /
              Math.max(0.001, poly.morphEndSec - poly.morphStartSec);
            activeColor = lerpHexColor(poly.color, poly.morphToColor, mT);
          }

          const fillOp = (poly.fillOpacity ?? 0.34) * alpha;
          const strokeCol = poly.strokeColor ?? activeColor;
          const strokeW = poly.strokeWidth ?? 2.5;

          return [-1, 0, 1].map((copy) => {
            const pathParts: string[] = [];
            let minX = Infinity;
            let maxX = -Infinity;

            for (const polyRings of multiPolys) {
              for (const ring of polyRings) {
                if (ring.length < 3) continue;
                const d = ring
                  .map((coord, idx) => {
                    const pt = projectLonLat(coord[0], coord[1], copy);
                    if (pt.x < minX) minX = pt.x;
                    if (pt.x > maxX) maxX = pt.x;
                    return `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
                  })
                  .join(' ');
                pathParts.push(`${d} Z`);
              }
            }

            if (pathParts.length === 0 || maxX < -150 || minX > width + 150) {
              return null;
            }

            return (
              <path
                key={`${poly.id}-copy-${copy}`}
                d={pathParts.join(' ')}
                fill={activeColor}
                fillOpacity={fillOp}
                stroke={strokeCol}
                strokeOpacity={alpha * 0.92}
                strokeWidth={strokeW}
                strokeLinejoin="round"
              />
            );
          });
        })}

        {/* 2. Routes (Glowing Trade Arcs & Dashed Measurement Lines) */}
        {(storyboard.routes ?? []).map((route) => {
          const alpha = envelopeOpacity(
            timeSec,
            route.startSec,
            route.endSec,
            0.15,
            route.fadeOutSec ?? 0.35,
          );
          if (alpha <= 0 || route.waypoints.length < 2) return null;

          const drawProgress = easeInOutSine(
            (timeSec - route.startSec) / Math.max(0.05, route.drawDurationSec),
          );

          const rawPts = route.waypoints.map((w) => projectLonLat(w[0], w[1], 0));
          const strokeW = route.strokeWidth ?? 5;

          if (route.style === 'dashed_measure') {
            const pA = rawPts[0];
            const pB = rawPts[rawPts.length - 1];
            const curX = pA.x + (pB.x - pA.x) * drawProgress;
            const curY = pA.y + (pB.y - pA.y) * drawProgress;
            const midX = (pA.x + pB.x) / 2 + (route.labelOffsetPx?.[0] ?? 48);
            const midY = (pA.y + pB.y) / 2 + (route.labelOffsetPx?.[1] ?? -14);
            const labelAlpha = alpha * clamp((drawProgress - 0.35) / 0.4, 0, 1);

            return (
              <g key={route.id} opacity={alpha}>
                <line
                  x1={pA.x}
                  y1={pA.y}
                  x2={curX}
                  y2={curY}
                  stroke={route.color}
                  strokeWidth={strokeW}
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                />
                <circle cx={pA.x} cy={pA.y} r={7} fill={route.color} />
                <circle cx={curX} cy={curY} r={7} fill={route.color} />
                {route.label && labelAlpha > 0 && (
                  <text
                    x={midX}
                    y={midY}
                    fill={route.color}
                    opacity={labelAlpha}
                    fontFamily={FONT_FAMILY}
                    fontWeight={800}
                    fontSize={28}
                    textAnchor="middle"
                    style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}
                  >
                    {route.label}
                  </text>
                )}
              </g>
            );
          }

          // glow_arc
          const smoothPts = sampleSmoothSpline(rawPts, 14);
          const d = smoothPts
            .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
            .join(' ');
          const totalLen = Math.max(1, polylineLength(smoothPts));
          const dashOffset = totalLen * (1 - drawProgress);

          return (
            <g key={route.id} opacity={alpha}>
              <path
                d={d}
                fill="none"
                stroke={route.color}
                strokeOpacity={0.35}
                strokeWidth={strokeW * 2.5}
                strokeLinecap="round"
                strokeDasharray={totalLen}
                strokeDashoffset={dashOffset}
                filter="url(#geo-glow)"
              />
              <path
                d={d}
                fill="none"
                stroke={route.color}
                strokeWidth={strokeW}
                strokeLinecap="round"
                strokeDasharray={totalLen}
                strokeDashoffset={dashOffset}
              />
            </g>
          );
        })}

        {/* 3. Concentric Red Crisis Radars */}
        {(storyboard.radars ?? []).map((radar) => {
          const alpha = envelopeOpacity(timeSec, radar.startSec, radar.endSec, 0.25, 0.35);
          if (alpha <= 0) return null;
          const pt = projectLonLat(radar.lon, radar.lat, 0);
          const rings = radar.ringCount ?? 3;
          const maxR = radar.maxRadiusPx ?? 160;
          const period = radar.periodSec ?? 1.2;

          return (
            <g key={radar.id} opacity={alpha}>
              {Array.from({ length: rings }).map((_, idx) => {
                const phase = ((timeSec - radar.startSec) / period + idx / rings) % 1;
                const r = 12 + phase * maxR;
                const ringOpacity = (1 - phase) * 0.88;
                return (
                  <circle
                    key={`${radar.id}-r-${idx}`}
                    cx={pt.x}
                    cy={pt.y}
                    r={r}
                    fill="none"
                    stroke={radar.color}
                    strokeWidth={3}
                    strokeOpacity={ringOpacity}
                  />
                );
              })}
            </g>
          );
        })}

        {/* 4. Sequential Ship / Bottleneck Queue Dots */}
        {(storyboard.queues ?? []).map((q) => {
          const alpha = envelopeOpacity(timeSec, q.startSec, q.endSec, 0.1, 0.35);
          if (alpha <= 0 || q.count < 2) return null;

          const startPt = projectLonLat(q.from[0], q.from[1], 0);
          const endPt = projectLonLat(q.to[0], q.to[1], 0);
          const radius = q.dotRadiusPx ?? 8;
          const cPrimary = q.primaryColor ?? '#FACC15';
          const cAlt = q.alternateColor ?? '#FFFFFF';

          return (
            <g key={q.id} opacity={alpha}>
              {Array.from({ length: q.count }).map((_, idx) => {
                const appearAt = q.startSec + idx * q.intervalSec;
                if (timeSec < appearAt) return null;
                const popT = clamp((timeSec - appearAt) / 0.18, 0, 1);
                const scale = easeInOutSine(popT);
                const u = idx / (q.count - 1);
                const x = startPt.x + (endPt.x - startPt.x) * u;
                const y = startPt.y + (endPt.y - startPt.y) * u;
                const fill = idx % 2 === 0 ? cPrimary : cAlt;
                return (
                  <circle
                    key={`${q.id}-d-${idx}`}
                    cx={x}
                    cy={y}
                    r={radius * scale}
                    fill={fill}
                    opacity={popT}
                    filter={idx % 2 === 0 ? 'url(#geo-glow)' : undefined}
                  />
                );
              })}
            </g>
          );
        })}

        {/* 5. Map Geographic & Alert Labels */}
        {(storyboard.labels ?? []).map((lbl) => {
          const alpha = envelopeOpacity(timeSec, lbl.startSec, lbl.endSec, 0.28, 0.28);
          if (alpha <= 0) return null;

          // Pick nearest horizontal copy relative to screen center
          const candidates = [-1, 0, 1].map((copy) => projectLonLat(lbl.lon, lbl.lat, copy));
          const pt = candidates.reduce((best, cur) =>
            Math.abs(cur.x - width / 2) < Math.abs(best.x - width / 2) ? cur : best,
          );
          if (pt.x < -200 || pt.x > width + 200) return null;

          const pulseAlpha = lbl.pulse
            ? 0.72 + 0.28 * Math.sin((timeSec - lbl.startSec) * Math.PI * 3.2)
            : 1;
          const x = pt.x + (lbl.offsetPx?.[0] ?? 0);
          const y = pt.y + (lbl.offsetPx?.[1] ?? 0);

          return (
            <text
              key={lbl.id}
              x={x}
              y={y}
              fill={lbl.color ?? '#FFFFFF'}
              opacity={alpha * pulseAlpha}
              fontFamily={FONT_FAMILY}
              fontWeight={800}
              fontSize={lbl.fontSizePx ?? 28}
              textAnchor="middle"
              dominantBaseline="central"
              stroke="rgba(5, 12, 28, 0.85)"
              strokeWidth={6}
              paintOrder="stroke fill"
              letterSpacing="0.03em"
            >
              {lbl.text}
            </text>
          );
        })}
      </svg>
    </div>
  );
};
