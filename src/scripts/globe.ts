const TAU = Math.PI * 2;

const ANTARCTICA_COAST: readonly [number, number][] = [
  [-180, -78], [-168, -78.2], [-155, -76.5], [-135, -74.5], [-112, -73.2],
  [-92, -72], [-78, -72.6], [-66, -70], [-56, -74.5], [-46, -77.5],
  [-32, -74.5], [-18, -71.5], [-2, -69.5], [16, -69.2], [36, -68.6],
  [54, -67], [72, -68.8], [90, -66.5], [110, -66.2], [132, -66.4],
  [152, -68.5], [166, -71.8], [172, -76], [180, -78]
];

const LAND_POLYS: readonly (readonly [number, number][])[] = [
  [[-74, -73], [-68, -68], [-62, -64], [-57, -63], [-55, -64.5], [-60, -68], [-62, -73], [-66, -75]],
  [[-168, 66], [-162, 70], [-140, 70], [-126, 71], [-110, 69], [-96, 69], [-84, 67], [-78, 62], [-66, 60], [-56, 52], [-64, 46], [-70, 42], [-75, 36], [-80, 32], [-81, 25], [-83, 25], [-85, 30], [-92, 29], [-97, 26], [-96, 19], [-88, 21], [-87, 17], [-83, 14], [-82, 9], [-78, 8], [-82, 8], [-86, 11], [-92, 14], [-98, 16], [-105, 19], [-109, 24], [-112, 31], [-114, 29], [-110, 23], [-114, 27], [-118, 33], [-122, 37], [-125, 42], [-124, 49], [-131, 55], [-141, 60], [-152, 59], [-161, 55], [-166, 59]],
  [[-52, 60], [-42, 60], [-36, 66], [-22, 70], [-18, 77], [-25, 82], [-48, 83], [-68, 78], [-58, 70]],
  [[-78, 10], [-72, 12], [-62, 10], [-52, 4], [-48, -1], [-35, -6], [-38, -14], [-42, -23], [-52, -32], [-58, -38], [-64, -44], [-68, -54], [-74, -52], [-73, -40], [-71, -28], [-71, -18], [-81, -5], [-79, 2]],
  [[-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 57], [15, 55], [22, 59], [28, 60], [38, 66], [56, 68], [60, 52], [44, 44], [38, 45], [30, 46], [28, 41], [24, 37], [20, 39], [16, 44], [14, 45], [16, 39], [12, 42], [9, 44], [3, 42], [0, 38], [-5, 36]],
  [[-10, 51], [-8, 55], [-5, 58], [-2, 58], [2, 52], [-5, 50]],
  [[5, 59], [6, 63], [14, 68], [26, 71], [31, 69], [27, 64], [21, 60], [16, 56], [11, 59]],
  [[-17, 15], [-16, 21], [-10, 30], [-6, 35], [4, 37], [11, 37], [12, 33], [20, 32], [25, 32], [32, 31], [35, 25], [43, 12], [51, 11], [48, 4], [41, -3], [40, -14], [35, -24], [31, -31], [24, -34], [18, -34], [15, -26], [12, -16], [12, -5], [9, 4], [2, 6], [-8, 5], [-14, 10]],
  [[44, -25], [47, -25], [50, -15], [49, -12], [45, -15]],
  [[27, 40], [36, 42], [45, 40], [50, 38], [55, 26], [60, 22], [52, 16], [44, 13], [39, 20], [35, 29], [33, 35], [27, 37]],
  [[54, 68], [66, 72], [88, 73], [114, 74], [140, 72], [165, 68], [178, 66], [162, 58], [156, 52], [142, 56], [136, 44], [129, 35], [126, 38], [120, 40], [122, 31], [119, 24], [112, 21], [107, 17], [109, 12], [105, 9], [102, 13], [101, 4], [103, 1], [98, 10], [95, 16], [90, 22], [85, 19], [78, 8], [73, 16], [68, 23], [60, 25], [54, 30], [50, 42], [56, 54]],
  [[130, 31], [135, 34], [141, 36], [142, 41], [145, 44], [141, 45], [139, 39], [132, 34]],
  [[95, 5], [100, 1], [106, -6], [114, -8], [113, -9], [105, -7], [97, 2]],
  [[109, 1], [114, 5], [118, 6], [119, 1], [116, -4], [111, -3]],
  [[120, 14], [122, 18], [126, 13], [126, 6], [122, 7]],
  [[114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18], [153, -27], [151, -34], [148, -38], [140, -37], [133, -32], [125, -34], [115, -34], [113, -26]],
  [[167, -46], [171, -43], [174, -39], [178, -37], [174, -35], [172, -41], [169, -45]]
];

function isAntarctica(lon: number, lat: number): boolean {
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

function pointInPolygon(lon: number, lat: number, poly: readonly [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }
  return inside;
}

function isLand(lon: number, lat: number): boolean {
  if (isAntarctica(lon, lat)) return true;
  for (let i = 0; i < LAND_POLYS.length; i++) {
    if (pointInPolygon(lon, lat, LAND_POLYS[i])) return true;
  }
  return false;
}

function latLonToVec(lat: number, lon: number): [number, number, number] {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  const c = Math.cos(la);
  return [c * Math.sin(lo), Math.sin(la), c * Math.cos(lo)];
}

export function initSpottingGlobe(onSelectCity: (city: string) => void): void {
  const canvas = document.getElementById("flight-globe") as HTMLCanvasElement | null;
  const pauseBtn = document.getElementById("globe-pause");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

  const landPts: { x: number; y: number; z: number }[] = [];
  const oceanPts: { x: number; y: number; z: number }[] = [];
  const N = 1600;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    const x = Math.cos(th) * rad;
    const z = Math.sin(th) * rad;
    const lat = (Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
    const lon = (Math.atan2(x, z) * 180) / Math.PI;
    if (isLand(lon, lat)) landPts.push({ x, y, z });
    else oceanPts.push({ x, y, z });
  }

  // Real airline routes photographed by Albert
  const routes: { from: [number, number]; to: [number, number]; label: string; role: "accent" | "accent2" }[] = [
    { from: [22.31, 113.91], to: [51.47, -0.45], label: "Cathay HKG–LHR", role: "accent" },
    { from: [25.25, 55.36], to: [22.31, 113.91], label: "Emirates DXB–HKG", role: "accent2" },
    { from: [24.54, 118.13], to: [35.55, 139.78], label: "XiamenAir XMN–HND", role: "accent" },
    { from: [36.86, 117.22], to: [24.54, 118.13], label: "Shandong TNA–XMN", role: "accent2" },
    { from: [31.14, 121.81], to: [24.54, 118.13], label: "China Eastern PVG–XMN", role: "accent" },
    { from: [22.31, 113.91], to: [35.55, 139.78], label: "Cathay HKG–HND", role: "accent2" }
  ];

  const arcs = routes.map((rt, idx) => {
    const v1 = latLonToVec(rt.from[0], rt.from[1]);
    const v2 = latLonToVec(rt.to[0], rt.to[1]);
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = v1[0] * (1 - t) + v2[0] * t;
      const y = v1[1] * (1 - t) + v2[1] * t;
      const z = v1[2] * (1 - t) + v2[2] * t;
      const len = Math.hypot(x, y, z) || 1;
      const lift = 1 + Math.sin(t * Math.PI) * 0.2;
      pts.push([(x / len) * lift, (y / len) * lift, (z / len) * lift]);
    }
    return { pts, phase: (idx * 0.19) % 1, role: rt.role };
  });

  const pins = [
    { city: "hong-kong", label: "HKG", vec: latLonToVec(22.31, 113.91) },
    { city: "xiamen", label: "XMN", vec: latLonToVec(24.54, 118.13) }
  ];

  let yaw = 2.05; // Centered on Hong Kong / Xiamen / East Asia
  let pitch = 0.38;
  let pulse = 0;
  let paused = reducedMq.matches;
  let visible = false;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let rafId = 0;
  let pinScreen: { city: string; x: number; y: number }[] = [];

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      fg: cs.getPropertyValue("--fg-1").trim() || "#eef2f7",
      dim: cs.getPropertyValue("--fg-3").trim() || "#94a3b8",
      accent: cs.getPropertyValue("--accent").trim() || "#f3b856",
      accent2: cs.getPropertyValue("--accent-2").trim() || "#59c8d8",
      border: cs.getPropertyValue("--border-strong").trim() || "rgba(255,255,255,0.22)",
      bg: cs.getPropertyValue("--surface-1").trim() || "#121a26"
    };
  }

  let size = 400;
  function resize() {
    size = Math.max(240, Math.round(canvas!.getBoundingClientRect().width || 380));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = size * dpr;
    canvas!.height = size * dpr;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function project(v: { x: number; y: number; z: number } | [number, number, number]) {
    const x = Array.isArray(v) ? v[0] : v.x;
    const y = Array.isArray(v) ? v[1] : v.y;
    const z = Array.isArray(v) ? v[2] : v.z;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const y2 = y * cosP - z1 * sinP;
    const z2 = y * sinP + z1 * cosP;
    const r = size * 0.38;
    return { px: size / 2 + x1 * r, py: size / 2 - y2 * r, z: z2 };
  }

  function draw() {
    const c = readColors();
    const r = size * 0.38;
    ctx!.clearRect(0, 0, size, size);

    ctx!.beginPath();
    ctx!.arc(size / 2, size / 2, r, 0, TAU);
    ctx!.strokeStyle = c.border;
    ctx!.lineWidth = 1.25;
    ctx!.stroke();

    // Ocean dots
    ctx!.fillStyle = c.dim;
    ctx!.globalAlpha = 0.14;
    ctx!.beginPath();
    for (const pt of oceanPts) {
      const p = project(pt);
      if (p.z <= -0.05) continue;
      ctx!.moveTo(p.px + 0.85, p.py);
      ctx!.arc(p.px, p.py, 0.85, 0, TAU);
    }
    ctx!.fill();

    // Land dots
    ctx!.fillStyle = c.fg;
    ctx!.globalAlpha = 0.56;
    ctx!.beginPath();
    for (const pt of landPts) {
      const p = project(pt);
      if (p.z <= -0.05) continue;
      const rad = 1.25 + p.z * 0.9;
      ctx!.moveTo(p.px + rad, p.py);
      ctx!.arc(p.px, p.py, rad, 0, TAU);
    }
    ctx!.fill();
    ctx!.globalAlpha = 1;

    // Route arcs
    for (const arc of arcs) {
      const color = arc.role === "accent" ? c.accent : c.accent2;
      ctx!.beginPath();
      let started = false;
      for (const pt of arc.pts) {
        const p = project(pt);
        if (p.z < -0.08) {
          started = false;
          continue;
        }
        if (!started) {
          ctx!.moveTo(p.px, p.py);
          started = true;
        } else {
          ctx!.lineTo(p.px, p.py);
        }
      }
      ctx!.strokeStyle = color;
      ctx!.lineWidth = 1.75;
      ctx!.globalAlpha = 0.85;
      ctx!.stroke();
      ctx!.globalAlpha = 1;

      const idx = Math.floor(((pulse + arc.phase) % 1) * (arc.pts.length - 1));
      const bp = project(arc.pts[idx]);
      if (bp.z > -0.04) {
        ctx!.beginPath();
        ctx!.arc(bp.px, bp.py, 3.6, 0, TAU);
        ctx!.fillStyle = color;
        ctx!.fill();
      }
    }

    // City pins (clickable)
    pinScreen = [];
    for (const pin of pins) {
      const p = project(pin.vec);
      if (p.z <= -0.05) continue;
      pinScreen.push({ city: pin.city, x: p.px, y: p.py });
      ctx!.beginPath();
      ctx!.arc(p.px, p.py, 6, 0, TAU);
      ctx!.fillStyle = c.accent;
      ctx!.fill();
      ctx!.strokeStyle = c.bg;
      ctx!.lineWidth = 2;
      ctx!.stroke();

      ctx!.font = "600 11px monospace";
      ctx!.textAlign = "left";
      ctx!.textBaseline = "middle";
      ctx!.fillStyle = c.fg;
      ctx!.fillText(pin.label, p.px + 10, p.py);
    }
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function tick() {
    rafId = 0;
    if (!paused && !dragging && visible && !document.hidden) {
      yaw -= 0.0022;
      pulse = (pulse + 0.0032) % 1;
      draw();
    }
    if (!paused && visible && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function syncPauseBtn() {
    if (!pauseBtn) return;
    pauseBtn.textContent = paused ? (pauseBtn.dataset.play || "Play") : (pauseBtn.dataset.pause || "Pause");
  }

  pauseBtn?.addEventListener("click", () => {
    paused = !paused;
    syncPauseBtn();
    if (paused) stop();
    else if (!rafId) rafId = requestAnimationFrame(tick);
  });

  let downX = 0;
  let downY = 0;
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = downX = e.clientX;
    lastY = downY = e.clientY;
    try { canvas.setPointerCapture(e.pointerId); } catch {}
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    yaw -= dx * 0.008;
    pitch = Math.max(-1.25, Math.min(1.25, pitch + dy * 0.008));
    draw();
  });
  canvas.addEventListener("pointerup", (e) => {
    const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
    dragging = false;
    if (moved < 6) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const hit = pinScreen.find((ps) => Math.hypot(ps.x - x, ps.y - y) < 22);
      if (hit) onSelectCity(hit.city);
    }
  });

  document.querySelectorAll<HTMLButtonElement>("[data-globe-city]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const city = btn.dataset.globeCity;
      if (city) onSelectCity(city);
    });
  });

  const io = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible) {
      draw();
      if (!paused && !rafId) rafId = requestAnimationFrame(tick);
    } else {
      stop();
    }
  }, { threshold: 0.05 });
  io.observe(canvas);

  window.addEventListener("resize", () => {
    resize();
    draw();
  }, { passive: true });

  // Redraw when user toggles theme or design
  const mo = new MutationObserver(() => draw());
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-design"] });

  syncPauseBtn();
  resize();
  draw();
}
