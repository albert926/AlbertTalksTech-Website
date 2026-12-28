/*
 * Interactive 3D Dotted Flight Globe (live theme-synced Canvas)
 * Includes all 7 continents — including Antarctica + Antarctic Peninsula
 * and the Christchurch ↔ McMurdo Station airlift route!
 * Optimized: cached theme colors, batched dot paths, zero per-dot allocations,
 * ResizeObserver, and auto-pausing rAF loop when paused/offscreen/hidden.
 */

import { t } from "./i18n.js";

const TAU = Math.PI * 2;

// Strictly ascending longitude profile [lon, northCoastLat] for Antarctica
// Includes Ross Sea indentation near ±180° and Weddell Sea indentation near -46°
const ANTARCTICA_COAST = [
  [-180, -78.0],
  [-168, -78.2],
  [-155, -76.5],
  [-135, -74.5],
  [-112, -73.2],
  [-92, -72.0],
  [-78, -72.6],
  [-66, -70.0],
  [-56, -74.5],
  [-46, -77.5],
  [-32, -74.5],
  [-18, -71.5],
  [-2, -69.5],
  [16, -69.2],
  [36, -68.6],
  [54, -67.0],
  [72, -68.8],
  [90, -66.5],
  [110, -66.2],
  [132, -66.4],
  [152, -68.5],
  [166, -71.8],
  [172, -76.0],
  [180, -78.0]
];

const LAND_POLYS = [
  // Antarctic Peninsula reaching up toward South America
  [
    [-74, -73], [-68, -68], [-62, -64], [-57, -63], [-55, -64.5], [-60, -68], [-62, -73], [-66, -75]
  ],
  // North America
  [
    [-168, 66], [-162, 70], [-140, 70], [-126, 71], [-110, 69], [-96, 69],
    [-84, 67], [-78, 62], [-66, 60], [-56, 52], [-64, 46], [-70, 42],
    [-75, 36], [-80, 32], [-81, 25], [-83, 25], [-85, 30], [-92, 29],
    [-97, 26], [-96, 19], [-88, 21], [-87, 17], [-83, 14], [-82, 9],
    [-78, 8], [-82, 8], [-86, 11], [-92, 14], [-98, 16], [-105, 19],
    [-109, 24], [-112, 31], [-114, 29], [-110, 23], [-114, 27], [-118, 33],
    [-122, 37], [-125, 42], [-124, 49], [-131, 55], [-141, 60], [-152, 59],
    [-161, 55], [-166, 59]
  ],
  // Greenland
  [
    [-52, 60], [-42, 60], [-36, 66], [-22, 70], [-18, 77], [-25, 82],
    [-48, 83], [-68, 78], [-58, 70]
  ],
  // South America
  [
    [-78, 10], [-72, 12], [-62, 10], [-52, 4], [-48, -1], [-35, -6],
    [-38, -14], [-42, -23], [-52, -32], [-58, -38], [-64, -44], [-68, -54],
    [-74, -52], [-73, -40], [-71, -28], [-71, -18], [-81, -5], [-79, 2]
  ],
  // Europe (mainland)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 57],
    [15, 55], [22, 59], [28, 60], [38, 66], [56, 68], [60, 52], [44, 44],
    [38, 45], [30, 46], [28, 41], [24, 37], [20, 39], [16, 44], [14, 45],
    [16, 39], [12, 42], [9, 44], [3, 42], [0, 38], [-5, 36]
  ],
  // UK & Ireland
  [
    [-10, 51], [-8, 55], [-5, 58], [-2, 58], [2, 52], [-5, 50]
  ],
  // Scandinavia
  [
    [5, 59], [6, 63], [14, 68], [26, 71], [31, 69], [27, 64], [21, 60], [16, 56], [11, 59]
  ],
  // Africa
  [
    [-17, 15], [-16, 21], [-10, 30], [-6, 35], [4, 37], [11, 37], [12, 33],
    [20, 32], [25, 32], [32, 31], [35, 25], [43, 12], [51, 11], [48, 4],
    [41, -3], [40, -14], [35, -24], [31, -31], [24, -34], [18, -34],
    [15, -26], [12, -16], [12, -5], [9, 4], [2, 6], [-8, 5], [-14, 10]
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -15], [49, -12], [45, -15]
  ],
  // Middle East & Arabian Peninsula
  [
    [27, 40], [36, 42], [45, 40], [50, 38], [55, 26], [60, 22], [52, 16],
    [44, 13], [39, 20], [35, 29], [33, 35], [27, 37]
  ],
  // Asia
  [
    [54, 68], [66, 72], [88, 73], [114, 74], [140, 72], [165, 68], [178, 66],
    [162, 58], [156, 52], [142, 56], [136, 44], [129, 35], [126, 38],
    [120, 40], [122, 31], [119, 24], [112, 21], [107, 17], [109, 12],
    [105, 9], [102, 13], [101, 4], [103, 1], [98, 10], [95, 16], [90, 22],
    [85, 19], [78, 8], [73, 16], [68, 23], [60, 25], [54, 30], [50, 42],
    [56, 54]
  ],
  // Japan
  [
    [130, 31], [135, 34], [141, 36], [142, 41], [145, 44], [141, 45], [139, 39], [132, 34]
  ],
  // Sumatra & Java
  [
    [95, 5], [100, 1], [106, -6], [114, -8], [113, -9], [105, -7], [97, 2]
  ],
  // Borneo
  [
    [109, 1], [114, 5], [118, 6], [119, 1], [116, -4], [111, -3]
  ],
  // Philippines
  [
    [120, 14], [122, 18], [126, 13], [126, 6], [122, 7]
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [151, -34], [148, -38], [140, -37], [133, -32], [125, -34],
    [115, -34], [113, -26]
  ],
  // New Zealand
  [
    [167, -46], [171, -43], [174, -39], [178, -37], [174, -35], [172, -41], [169, -45]
  ]
];

function isAntarctica(lon, lat) {
  if (lat > -62) return false;
  if (lat <= -81) return true;
  for (let i = 0; i < ANTARCTICA_COAST.length - 1; i++) {
    const [lonA, latA] = ANTARCTICA_COAST[i];
    const [lonB, latB] = ANTARCTICA_COAST[i + 1];
    if (lon >= lonA && lon <= lonB) {
      const t = (lon - lonA) / (lonB - lonA || 1);
      return lat <= latA + (latB - latA) * t;
    }
  }
  return false;
}

function pointInPolygon(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    if (((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }
  return inside;
}

function isLandPoint(lon, lat) {
  if (isAntarctica(lon, lat)) return true;
  for (let i = 0; i < LAND_POLYS.length; i++) {
    if (pointInPolygon(lon, lat, LAND_POLYS[i])) return true;
  }
  return false;
}

function latLonToVec(lat, lon) {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  const cosLa = Math.cos(la);
  return [cosLa * Math.sin(lo), Math.sin(la), cosLa * Math.cos(lo)];
}

const SOUTH_POLE_VEC = latLonToVec(-90, 0);

const OCEAN_BUCKETS = [
  { alpha: 0.08, radius: 0.72 },
  { alpha: 0.12, radius: 0.85 },
  { alpha: 0.17, radius: 0.98 }
];

const LAND_BUCKETS = [
  { alpha: 0.36, radius: 1.35 },
  { alpha: 0.58, radius: 1.72 },
  { alpha: 0.8, radius: 2.08 },
  { alpha: 0.98, radius: 2.4 }
];

export function initFlightGlobe({ reducedMotionQuery }) {
  const canvas = document.getElementById("flight-globe");
  const pauseBtn = document.getElementById("globe-pause");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // 1,800 Fibonacci sphere dots pre-split into land and ocean arrays
  const DOT_COUNT = 1800;
  const landPts = [];
  const oceanPts = [];
  let antarcticaDots = 0;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < DOT_COUNT; i++) {
    const y = 1 - (i / (DOT_COUNT - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    const lat = (Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
    const lon = (Math.atan2(x, z) * 180) / Math.PI;
    const ant = isAntarctica(lon, lat) || (lat <= -62 && pointInPolygon(lon, lat, LAND_POLYS[0]));
    if (ant) antarcticaDots += 1;
    if (ant || isLandPoint(lon, lat)) {
      landPts.push({ x, y, z, ant });
    } else {
      oceanPts.push({ x, y, z });
    }
  }

  // Reusable depth buckets to avoid allocating arrays per frame
  const oceanBucketPts = [[], [], []];
  const landBucketPts = [[], [], [], []];

  // 10 global aviation routes across all 360° + Christchurch ↔ McMurdo Station, Antarctica
  const routePairs = [
    [[22.3, 113.9], [35.5, 139.8]],
    [[22.3, 113.9], [51.5, -0.45]],
    [[35.5, 139.8], [37.6, -122.4]],
    [[40.6, -73.8], [51.5, -0.45]],
    [[40.6, -73.8], [33.9, -118.4]],
    [[33.9, -118.4], [-33.9, 151.2]],
    [[25.2, 55.3], [1.36, 103.99]],
    [[50.0, 8.57], [-23.4, -46.5]],
    [[51.5, -0.45], [-26.1, 28.2]],
    [[-43.5, 172.5], [-77.85, 166.67]]
  ];

  const arcs = routePairs.map(([a, b], idx) => {
    const v1 = latLonToVec(a[0], a[1]);
    const v2 = latLonToVec(b[0], b[1]);
    const steps = 48;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = v1[0] * (1 - t) + v2[0] * t;
      const y = v1[1] * (1 - t) + v2[1] * t;
      const z = v1[2] * (1 - t) + v2[2] * t;
      const len = Math.hypot(x, y, z) || 1;
      const lift = 1 + Math.sin(t * Math.PI) * 0.2;
      pts.push([(x / len) * lift, (y / len) * lift, (z / len) * lift]);
    }
    const role = idx === 9 ? "pop" : idx % 3 === 0 ? "pop" : idx % 3 === 1 ? "p1" : "p2";
    return { pts, start: v1, end: v2, phase: (idx * 0.17) % 1, colorRole: role };
  });

  let yaw = 1.9;
  let pitch = 0.25;
  let pulseT = 0.22;
  let paused = reducedMotionQuery.matches;
  let dragging = false;
  let isVisible = true;
  let lastX = 0;
  let lastY = 0;
  let rafId = null;

  // Expose lightweight debug telemetry for automated checks
  window.__ATT_GLOBE_STATS = {
    totalDots: DOT_COUNT,
    landDots: landPts.length,
    antarcticaDots,
    routes: arcs.length
  };

  const colorProbe = document.createElement("span");
  colorProbe.setAttribute("aria-hidden", "true");
  colorProbe.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
  document.body.append(colorProbe);

  function resolveColor(varName, fallback) {
    colorProbe.style.color = "";
    colorProbe.style.color = `var(${varName})`;
    const resolved = getComputedStyle(colorProbe).color;
    return resolved && resolved !== "rgba(0, 0, 0, 0)" ? resolved : fallback;
  }

  function readColors() {
    const bodyCs = getComputedStyle(document.body);
    return {
      bg: bodyCs.backgroundColor && bodyCs.backgroundColor !== "rgba(0, 0, 0, 0)" ? bodyCs.backgroundColor : "#0d0e11",
      dot: resolveColor("--label-secondary", "#888"),
      label: bodyCs.color || resolveColor("--label", "#fff"),
      p1: resolveColor("--accent-1", "#007aff"),
      p2: resolveColor("--accent-2", "#5856d6"),
      pop: resolveColor("--accent-pop", "#ff8d28"),
      sep: resolveColor("--separator", "rgba(128,128,128,0.25)")
    };
  }

  let cachedColors = readColors();

  function refreshColors() {
    cachedColors = readColors();
    draw();
  }

  function resize(nextWidth) {
    const size = Math.max(240, Math.round(nextWidth || canvas.getBoundingClientRect().width || 380));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return size;
  }

  let size = resize();

  function draw() {
    const colors = cachedColors;
    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.37;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    ctx.clearRect(0, 0, size, size);

    // Subtle rim ring
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.strokeStyle = colors.sep;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Clear reusable buckets without reallocating
    oceanBucketPts[0].length = 0;
    oceanBucketPts[1].length = 0;
    oceanBucketPts[2].length = 0;
    landBucketPts[0].length = 0;
    landBucketPts[1].length = 0;
    landBucketPts[2].length = 0;
    landBucketPts[3].length = 0;

    // Back-hemisphere land dots batched into one path
    ctx.fillStyle = colors.dot;
    ctx.globalAlpha = 0.06;
    ctx.beginPath();
    for (let i = 0; i < landPts.length; i++) {
      const pt = landPts[i];
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const y2 = pt.y * cosP - z1 * sinP;
      const z2 = pt.y * sinP + z1 * cosP;
      const px = cx + x1 * r;
      const py = cy - y2 * r;
      if (z2 <= -0.05) {
        ctx.moveTo(px + 0.85, py);
        ctx.arc(px, py, 0.85, 0, TAU);
      } else {
        const depth = z2 > 1 ? 1 : z2 < 0 ? 0 : z2;
        const boost = pt.ant ? depth + 0.14 : depth;
        const b = boost < 0.25 ? 0 : boost < 0.52 ? 1 : boost < 0.78 ? 2 : 3;
        landBucketPts[b].push(px, py);
      }
    }
    ctx.fill();

    // Front-hemisphere ocean dots bucketed into 3 paths
    for (let i = 0; i < oceanPts.length; i++) {
      const pt = oceanPts[i];
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const z2 = pt.y * sinP + z1 * cosP;
      if (z2 <= -0.05) continue;
      const y2 = pt.y * cosP - z1 * sinP;
      const px = cx + x1 * r;
      const py = cy - y2 * r;
      const b = z2 < 0.33 ? 0 : z2 < 0.67 ? 1 : 2;
      oceanBucketPts[b].push(px, py);
    }

    for (let b = 0; b < 3; b++) {
      const coords = oceanBucketPts[b];
      if (!coords.length) continue;
      const spec = OCEAN_BUCKETS[b];
      ctx.globalAlpha = spec.alpha;
      ctx.beginPath();
      for (let i = 0; i < coords.length; i += 2) {
        const px = coords[i];
        const py = coords[i + 1];
        ctx.moveTo(px + spec.radius, py);
        ctx.arc(px, py, spec.radius, 0, TAU);
      }
      ctx.fill();
    }

    // Front-hemisphere land & Antarctica dots bucketed into 4 high-contrast paths
    ctx.fillStyle = colors.label;
    for (let b = 0; b < 4; b++) {
      const coords = landBucketPts[b];
      if (!coords.length) continue;
      const spec = LAND_BUCKETS[b];
      ctx.globalAlpha = spec.alpha;
      ctx.beginPath();
      for (let i = 0; i < coords.length; i += 2) {
        const px = coords[i];
        const py = coords[i + 1];
        ctx.moveTo(px + spec.radius, py);
        ctx.arc(px, py, spec.radius, 0, TAU);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Global flight arcs + traveling plane beacons + hub endpoints
    for (let a = 0; a < arcs.length; a++) {
      const arc = arcs[a];
      const arcColor = arc.colorRole === "pop" ? colors.pop : arc.colorRole === "p1" ? colors.p1 : colors.p2;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < arc.pts.length; i++) {
        const pt = arc.pts[i];
        const x1 = pt[0] * cosY - pt[2] * sinY;
        const z1 = pt[0] * sinY + pt[2] * cosY;
        const z2 = pt[1] * sinP + z1 * cosP;
        if (z2 < -0.1) {
          started = false;
          continue;
        }
        const y2 = pt[1] * cosP - z1 * sinP;
        const px = cx + x1 * r;
        const py = cy - y2 * r;
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 1.65;
      ctx.globalAlpha = 0.85;
      ctx.stroke();
      ctx.globalAlpha = 1;

      const t = (pulseT + arc.phase) % 1;
      const idx = Math.min(arc.pts.length - 1, Math.floor(t * (arc.pts.length - 1)));
      const bpt = arc.pts[idx];
      const bx1 = bpt[0] * cosY - bpt[2] * sinY;
      const bz1 = bpt[0] * sinY + bpt[2] * cosY;
      const bz2 = bpt[1] * sinP + bz1 * cosP;
      if (bz2 > -0.05) {
        const by2 = bpt[1] * cosP - bz1 * sinP;
        const bpx = cx + bx1 * r;
        const bpy = cy - by2 * r;
        ctx.beginPath();
        ctx.arc(bpx, bpy, 3.6, 0, TAU);
        ctx.fillStyle = arcColor;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(bpx, bpy, 7.2, 0, TAU);
        ctx.globalAlpha = 0.25;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      for (let e = 0; e < 2; e++) {
        const ep = e === 0 ? arc.start : arc.end;
        const ex1 = ep[0] * cosY - ep[2] * sinY;
        const ez1 = ep[0] * sinY + ep[2] * cosY;
        const ez2 = ep[1] * sinP + ez1 * cosP;
        if (ez2 > -0.05) {
          const ey2 = ep[1] * cosP - ez1 * sinP;
          const epx = cx + ex1 * r;
          const epy = cy - ey2 * r;
          ctx.beginPath();
          ctx.arc(epx, epy, 4.2, 0, TAU);
          ctx.strokeStyle = arcColor;
          ctx.lineWidth = 1.25;
          ctx.globalAlpha = 0.7;
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(epx, epy, 2.1, 0, TAU);
          ctx.fillStyle = colors.label;
          ctx.fill();
        }
      }
    }

    // Subtle Antarctica badge pill when tilted toward the South Pole
    if (pitch < -0.65) {
      const spx1 = SOUTH_POLE_VEC[0] * cosY - SOUTH_POLE_VEC[2] * sinY;
      const spz1 = SOUTH_POLE_VEC[0] * sinY + SOUTH_POLE_VEC[2] * cosY;
      const spy2 = SOUTH_POLE_VEC[1] * cosP - spz1 * sinP;
      const spx = cx + spx1 * r;
      const spy = cy - spy2 * r;
      const text = "ANTARCTICA";
      ctx.font = "600 10px 'IBM Plex Mono', ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const tw = ctx.measureText(text).width;
      const pw = tw + 14;
      const ph = 18;
      ctx.fillStyle = colors.bg;
      ctx.globalAlpha = 0.92;
      ctx.beginPath();
      ctx.roundRect(spx - pw / 2, spy - ph / 2, pw, ph, 9);
      ctx.fill();
      ctx.strokeStyle = colors.sep;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 1;
      ctx.stroke();
      ctx.fillStyle = colors.label;
      ctx.fillText(text, spx, spy + 0.5);
    }
  }

  function updateButtons() {
    if (pauseBtn) pauseBtn.textContent = paused ? t("play") : t("pause");
  }

  window.addEventListener("att:langchange", updateButtons);

  function shouldAnimate() {
    return !document.hidden && isVisible && !paused;
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick() {
    rafId = null;
    if (!paused && !dragging && !document.hidden && isVisible) {
      yaw -= 0.0036;
      pulseT = (pulseT + 0.0032) % 1;
      draw();
    }
    if (shouldAnimate()) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function ensureLoop() {
    if (rafId === null && shouldAnimate()) {
      rafId = requestAnimationFrame(tick);
    }
  }

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      updateButtons();
      if (paused) stopLoop();
      else ensureLoop();
    });
  }

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.classList.add("is-dragging");
    try { canvas.setPointerCapture(e.pointerId); } catch {}
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    yaw -= dx * 0.008;
    pitch = Math.max(-1.38, Math.min(1.38, pitch + dy * 0.008));
    draw();
  });

  const endDrag = () => {
    dragging = false;
    canvas.classList.remove("is-dragging");
    ensureLoop();
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        draw();
        ensureLoop();
      } else {
        stopLoop();
      }
    }, { threshold: 0.01 });
    io.observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else ensureLoop();
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(([entry]) => {
      const next = Math.max(240, Math.round(entry.contentRect.width || 380));
      if (next !== size) {
        size = resize(next);
        draw();
      }
    });
    ro.observe(canvas);
  }

  updateButtons();
  draw();
  ensureLoop();

  return {
    redraw: refreshColors
  };
}
