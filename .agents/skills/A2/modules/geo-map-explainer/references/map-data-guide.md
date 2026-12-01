# Map Tiles, Web Mercator Math & GeoJSON Guide

This engine is `100%` self-contained and offline-cached before rendering. Zero paid map API keys (no Mapbox, no Google Maps billing) are needed.

---

## 1. Free Satellite Imagery Source (ESRI World Imagery)

Use ArcGIS / ESRI World Imagery slippy tiles (`256 × 256` JPEG/PNG):

```text
https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}
```

- **Tile Order Note:** ArcGIS REST uses **`/{z}/{y}/{x}`** (`z` = zoom, `y` = tile row, `x` = tile column), unlike OSM `/{z}/{x}/{y}`. The bundled `scripts/fetch_map_assets.mjs` handles this order automatically and stores local tiles cleanly as `{out}/tiles/{z}/{y}/{x}.jpg`.
- **Recommended Zoom Range (`z: 1 .. 9`):**
  - `z = 1–2`: Whole continents / Pacific-wide shipping lanes (`4–16` tiles total).
  - `z = 5–6`: Regional country scale (`PAN`, `CHE`, `VNM`) (~`15–30` tiles per keyframe).
  - `z = 8–9`: Chokepoint / canal / city basin (`z = 8` shows Lake Gatun and both canal locks clearly without fetching thousands of tiles).
- **Attribution Hygiene:** Follow Esri Master License / World Imagery attribution guidelines when publishing commercially.

---

## 2. Web Mercator (`EPSG:3857`) Projection Formulas

Given `lon` (degrees, `-180..180`, extended seamlessly across worlds) and `lat` (degrees, clamped to `[-85.0511, 85.0511]`) at fractional camera zoom `zoom`:

```ts
const TILE_SIZE = 256;
const worldSize = TILE_SIZE * Math.pow(2, zoom);

// Fractional pixel coordinate inside the global Mercator plane
const worldX = ((lon + 180) / 360) * worldSize;
const latRad = (lat * Math.PI) / 180;
const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
const worldY = (0.5 - mercN / (2 * Math.PI)) * worldSize;
```

To map any world coordinate `(worldX, worldY)` into `1080 × 1920` screen coordinates centered on `camera = { lon, lat, zoom }`:

```ts
const screenX = width / 2 + (worldX - camWorldX);
const screenY = height / 2 + (worldY - camWorldY);
```

### Continuous Optical Zoom Easing
Because a change from `z=2` to `z=3` doubles pixel size (`2x`), linearly interpolating `zoom` between keyframes naturally produces exponential spatial scaling (optically constant fly-in velocity!) when wrapped in a symmetric smoothstep / sine ease:

```ts
const easeInOut = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, u)));
```

---

## 3. Handling the `±180°` Pacific Antimeridian Seam

When your camera pans from **Panama (`lon = -80°`)** westward across the **Pacific (`lon = -170°`)** to **China (`lon = +105°`, or unwrapped `-255°`)**:

1. **Unwrapped Camera Longitudes:** In your storyboard `cameraKeyframes`, allow continuous unwrapped longitudes (e.g., `-80.1` → `-172.0`) OR keep the Pacific view centered near `-170°` (`lon: -172`).
2. **Wrapping Tiles horizontally:** Compute `tilesPerSide = Math.pow(2, tileZoom)` and wrap only when fetching:
   ```ts
   const wrappedX = ((tileX % tilesPerSide) + tilesPerSide) % tilesPerSide;
   ```
   Render `tileX` at its unwrapped screen offset `(tileX * tileDisplayPx)` so tiles march seamlessly across `±180°` without a single gap.
3. **Wrapping Polygons & Route Arcs (`[-1, 0, +1]` World Copies):**
   - A country like China (`lon ≈ +105°`) normally projects to the right of Greenwich (`worldX ≈ 0.79 * worldSize`). When the camera is at `lon = -172°`, the Pacific sits center-screen, and China is needed on the **left** (`-1` world copy: `lon = 105 - 360 = -255°`)!
   - Therefore, for every polygon ring and route polyline, compute the nearest world copy `worldOffset` (or project across copies `k ∈ {-1, 0, 1}` when visible inside `[-0.2 * W, 1.2 * W]`) so Russia (`RUS`), USA (`USA` with Alaska), China (`CHN`), Japan (`JPN`), and Pacific arcs never tear across `±180°`.
   - For route arcs crossing the Pacific explicitly (e.g., Gulf of Mexico `lon: -90` → Panama `lon: -79.8` → Asia `lon: 118 - 360 = -242`), specify route waypoints with continuous unwrapped longitudes (e.g., `-242` instead of `+118`) so the Bezier curve routes west across the Pacific rather than backward across Africa!

---

## 4. Country & Local Water/Canal Polygons

### Country Borders (Natural Earth `110m`)
`scripts/fetch_map_assets.mjs` downloads:
```text
https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson
```
Lookup matches `feature.properties.ISO_A3` or `feature.properties.ADM0_A3` (handling special France/Norway quirks where `ISO_A3 = "-99"` in Natural Earth by falling back to `ADM0_A3`).

Only countries actually listed in your storyboard's `polygons` array (`isoA3`) are extracted into `{out}/polygons.json`, keeping the bundle passed to Remotion tiny (`~20–150 KB` instead of several MB).

### Custom Local Polygons (Lakes, Straits, Mines, Refineries)
At zoom `z = 7–9`, `110m` country outlines do not include inland lakes like **Lake Gatun** or local waterways like the **Panama Canal / Strait of Hormuz / Malacca**.
Define those directly in the storyboard's `polygons` entry via `coordinates: [[[lon, lat], ...]]`:
- Trace `8–20` `[lon, lat]` points from public reference coordinates cleanly.
- Use `morphToColor` + `morphStartSec` / `morphEndSec` to animate ecological or geopolitical state changes (e.g., `#38BDF8` healthy blue lake drying into `#EF4444` red crisis polygon).
