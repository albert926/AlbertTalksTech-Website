/*
 * AlbertTalksTech — Scroll-driven Airbus A350-1000 Blueprint Flight Backdrop
 * Precision top-down CAD planform following a smooth cubic Bezier flight corridor
 * with dynamic twin contrails, true tangent heading, and zero-idle-CPU RAF damping.
 */

const SVG_NS = "http://www.w3.org/2000/svg";

// Precision top-down Airbus A350-1000 planform centered at (0,0), nose pointing UP (-Y)
// Proportions: length ~140u, wingspan ~132u, 32-deg swept supercritical wings, curved winglets, twin Trent XWB nacelles
function buildA350Markup() {
  return `
    <g class="a350-plane" filter="url(#a350-soft-shadow)">
      <!-- Subtle ground/altitude cast shadow offset slightly down-right -->
      <g class="a350-cast" transform="translate(10, 14)" opacity="0.16">
        <path d="M 0 -68 C 4.2 -60 5.4 -48 5.4 -32 L 5.4 36 C 5.4 52 3.2 63 0 70 C -3.2 63 -5.4 52 -5.4 36 L -5.4 -32 C -5.4 -48 -4.2 -60 0 -68 Z" />
        <path d="M 5 -20 L 64 14 L 66 19 L 61 20 L 5 8 Z" />
        <path d="M -5 -20 L -64 14 L -66 19 L -61 20 L -5 8 Z" />
        <path d="M 3.2 46 L 24 60 L 24 64 L 2.2 58 Z" />
        <path d="M -3.2 46 L -24 60 L -24 64 L -2.2 58 Z" />
      </g>

      <!-- Twin Trent XWB underwing turbofan nacelles + pylons -->
      <g class="a350-engines">
        <!-- Starboard engine -->
        <path class="a350-fill-mid" d="M 19 -14 C 19 -20 25 -20 25 -14 L 25.4 -2 C 25.4 2 24 4.5 22 4.5 C 20 4.5 18.6 2 18.6 -2 Z" />
        <line class="a350-line-fine" x1="22" y1="-18" x2="22" y2="4" />
        <path class="a350-line-fine" d="M 19.3 -13.5 Q 22 -15.5 24.7 -13.5" fill="none" />
        <!-- Port engine -->
        <path class="a350-fill-mid" d="M -19 -14 C -19 -20 -25 -20 -25 -14 L -25.4 -2 C -25.4 2 -24 4.5 -22 4.5 C -20 4.5 -18.6 2 -18.6 -2 Z" />
        <line class="a350-line-fine" x1="-22" y1="-18" x2="-22" y2="4" />
        <path class="a350-line-fine" d="M -19.3 -13.5 Q -22 -15.5 -24.7 -13.5" fill="none" />
      </g>

      <!-- Swept supercritical main wings with curved A350 blended sharklets -->
      <g class="a350-wings">
        <!-- Starboard wing -->
        <path class="a350-fill-wing" d="M 5.2 -22 L 24 -10 L 60 12 C 63.5 14.2 65.5 16.5 66.2 19.6 C 63.8 19.6 60.5 18.6 56 17 L 28 10.5 L 5.2 10 Z" />
        <!-- Port wing -->
        <path class="a350-fill-wing" d="M -5.2 -22 L -24 -10 L -60 12 C -63.5 14.2 -65.5 16.5 -66.2 19.6 C -63.8 19.6 -60.5 18.6 -56 17 L -28 10.5 L -5.2 10 Z" />

        <!-- Leading-edge slat & trailing-edge flap panel lines -->
        <path class="a350-line-hair" d="M 6 -16 L 62 15.5 M 6 4.5 L 57 15.8" fill="none" />
        <path class="a350-line-hair" d="M -6 -16 L -62 15.5 M -6 4.5 L -57 15.8" fill="none" />

        <!-- Flap track fairings (subtle aerodynamic canoes) -->
        <line class="a350-line-fine" x1="16" y1="6" x2="16" y2="11.5" />
        <line class="a350-line-fine" x1="33" y1="8.5" x2="33" y2="13.5" />
        <line class="a350-line-fine" x1="47" y1="11.8" x2="47" y2="16.2" />
        <line class="a350-line-fine" x1="-16" y1="6" x2="-16" y2="11.5" />
        <line class="a350-line-fine" x1="-33" y1="8.5" x2="-33" y2="13.5" />
        <line class="a350-line-fine" x1="-47" y1="11.8" x2="-47" y2="16.2" />

        <!-- Curved wingtip accent tips (beacon/nav lights subtle dots) -->
        <circle class="a350-nav-stbd" cx="65.2" cy="18.6" r="1.4" />
        <circle class="a350-nav-port" cx="-65.2" cy="18.6" r="1.4" />
      </g>

      <!-- Horizontal stabilizers -->
      <g class="a350-tailplane">
        <path class="a350-fill-wing" d="M 3.2 46 L 23.5 59.5 L 23.5 63.8 L 2.2 58.2 Z" />
        <path class="a350-fill-wing" d="M -3.2 46 L -23.5 59.5 L -23.5 63.8 L -2.2 58.2 Z" />
        <line class="a350-line-hair" x1="4" y1="53.5" x2="22.5" y2="62" />
        <line class="a350-line-hair" x1="-4" y1="53.5" x2="-22.5" y2="62" />
      </g>

      <!-- Fuselage with realistic A350-1000 nose taper, wingbox fairing & dorsal spine -->
      <g class="a350-fuselage">
        <path class="a350-fill-body" d="M 0 -69 C 3.4 -63.5 5.3 -52 5.4 -36 L 5.4 36 C 5.4 51 3.1 62.5 0 70 C -3.1 62.5 -5.4 51 -5.4 36 L -5.4 -36 C -5.3 -52 -3.4 -63.5 0 -69 Z" />
        <!-- Wing-root belly fairing contour -->
        <path class="a350-line-hair" d="M 5.4 -24 C 7.2 -14 7.2 2 5.4 13 M -5.4 -24 C -7.2 -14 -7.2 2 -5.4 13" fill="none" />
        <!-- Iconic A350 curved black cockpit mask -->
        <path class="a350-cockpit" d="M -3.4 -57.5 Q 0 -61.5 3.4 -57.5 L 2.8 -55.2 Q 0 -58.4 -2.8 -55.2 Z" />
        <!-- Subtle fuselage centerline & vertical fin dorsal ridge -->
        <line class="a350-line-hair" x1="0" y1="-54" x2="0" y2="38" />
        <path class="a350-fin" d="M 0 38 L 1.2 66.5 L 0 69.5 L -1.2 66.5 Z" />
      </g>
    </g>
  `;
}

// Evaluate a multi-segment smooth path in 1440x900 viewport coords (always inside visible bounds)
const ROUTE_SEGMENTS = [
  // Starts upper-right in open margin, sweeps diagonally across mid-page, banks cleanly toward lower-right
  { p0: [1295, 130], c1: [1340, 290], c2: [1040, 340], p1: [740, 415] },
  { p0: [740, 415],  c1: [440, 490],  c2: [125, 535],  p1: [175, 680] },
  { p0: [175, 680],  c1: [225, 815],  c2: [860, 775],  p1: [1275, 815] }
];

function sampleCubic(seg, u) {
  const mt = 1 - u;
  const mt2 = mt * mt;
  const u2 = u * u;
  const x = mt2 * mt * seg.p0[0] + 3 * mt2 * u * seg.c1[0] + 3 * mt * u2 * seg.c2[0] + u2 * u * seg.p1[0];
  const y = mt2 * mt * seg.p0[1] + 3 * mt2 * u * seg.c1[1] + 3 * mt * u2 * seg.c2[1] + u2 * u * seg.p1[1];
  const dx = 3 * mt2 * (seg.c1[0] - seg.p0[0]) + 6 * mt * u * (seg.c2[0] - seg.c1[0]) + 3 * u2 * (seg.p1[0] - seg.c2[0]);
  const dy = 3 * mt2 * (seg.c1[1] - seg.p0[1]) + 6 * mt * u * (seg.c2[1] - seg.c1[1]) + 3 * u2 * (seg.p1[1] - seg.c2[1]);
  return { x, y, dx, dy };
}

function sampleRoute(t) {
  const clamped = Math.max(0, Math.min(1, t));
  const total = ROUTE_SEGMENTS.length;
  const scaled = clamped * total;
  const idx = Math.min(total - 1, Math.floor(scaled));
  const localU = scaled - idx;
  return sampleCubic(ROUTE_SEGMENTS[idx], localU);
}

function buildRoutePathD() {
  const s0 = ROUTE_SEGMENTS[0];
  let d = `M ${s0.p0[0]} ${s0.p0[1]}`;
  for (const s of ROUTE_SEGMENTS) {
    d += ` C ${s.c1[0]} ${s.c1[1]}, ${s.c2[0]} ${s.c2[1]}, ${s.p1[0]} ${s.p1[1]}`;
  }
  return d;
}

// Offset twin contrails slightly left/right of the main centerline
function buildOffsetTrailD(offsetPx) {
  const steps = 64;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const { x, y, dx, dy } = sampleRoute(t);
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const px = (x + nx * offsetPx).toFixed(1);
    const py = (y + ny * offsetPx).toFixed(1);
    d += i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  }
  return d;
}

export function initFlightScroll({ reducedMotionQuery } = {}) {
  if (typeof document === "undefined") return;
  if (reducedMotionQuery?.matches) return;
  if (document.querySelector(".flight-backdrop")) return;

  const wrap = document.createElement("div");
  wrap.className = "flight-backdrop";
  wrap.setAttribute("aria-hidden", "true");

  const routeD = buildRoutePathD();
  const contrailLeftD = buildOffsetTrailD(-11);
  const contrailRightD = buildOffsetTrailD(11);

  wrap.innerHTML = `
    <svg class="flight-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id="a350-soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
          <feOffset dx="0" dy="3" result="offset"/>
          <feComponentTransfer><feFuncA type="linear" slope="0.16"/></feComponentTransfer>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="contrail-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0.06"/>
          <stop offset="55%" stop-color="currentColor" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="currentColor" stop-opacity="0.48"/>
        </linearGradient>
      </defs>

      <!-- Faint Jeppesen-style dashed flight corridor -->
      <path class="flight-corridor" d="${routeD}" fill="none" />

      <!-- Subtle aviation chart waypoints -->
      <g class="flight-waypoints">
        <g transform="translate(1295, 130)">
          <circle r="3" />
          <text x="-74" y="-8">VHHH · 07R</text>
        </g>
        <g transform="translate(740, 415)">
          <circle r="2.5" />
          <text x="10" y="-8">FL350</text>
        </g>
        <g transform="translate(175, 680)">
          <circle r="2.5" />
          <text x="10" y="4">A350-1000</text>
        </g>
      </g>

      <!-- Twin aerodynamic contrails that draw smoothly behind the aircraft -->
      <path id="flight-trail-l" class="flight-contrail" d="${contrailLeftD}" fill="none" stroke="url(#contrail-grad)" />
      <path id="flight-trail-r" class="flight-contrail" d="${contrailRightD}" fill="none" stroke="url(#contrail-grad)" />

      <!-- Aircraft transform group -->
      <g id="flight-aircraft" transform="translate(1295, 130) rotate(172) scale(0.95)">
        ${buildA350Markup()}
      </g>
    </svg>
  `;

  document.body.prepend(wrap);

  const aircraft = wrap.querySelector("#flight-aircraft");
  const trailL = wrap.querySelector("#flight-trail-l");
  const trailR = wrap.querySelector("#flight-trail-r");
  if (!aircraft || !trailL || !trailR) return;

  const lenL = trailL.getTotalLength();
  const lenR = trailR.getTotalLength();
  trailL.style.strokeDasharray = `${lenL}`;
  trailR.style.strokeDasharray = `${lenR}`;

  let targetT = 0;
  let currentT = 0;
  let rafId = 0;

  function readScrollT() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return Math.max(0, Math.min(1, window.scrollY / max));
  }

  function applyPosition(t) {
    const { x, y, dx, dy } = sampleRoute(t);
    // SVG aircraft nose points UP (-Y), so +90 deg aligns -Y with tangent (dx, dy)
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    const scale = window.innerWidth < 768 ? 0.78 : 0.96;
    aircraft.setAttribute(
      "transform",
      `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(${scale})`
    );
    // Keep contrails drawn strictly up to the aircraft position
    trailL.style.strokeDashoffset = `${(lenL * (1 - t)).toFixed(1)}`;
    trailR.style.strokeDashoffset = `${(lenR * (1 - t)).toFixed(1)}`;
  }

  function tick() {
    const diff = targetT - currentT;
    if (Math.abs(diff) < 0.0004) {
      currentT = targetT;
      applyPosition(currentT);
      rafId = 0;
      return;
    }
    currentT += diff * 0.12;
    applyPosition(currentT);
    rafId = requestAnimationFrame(tick);
  }

  function onScroll() {
    targetT = readScrollT();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  targetT = readScrollT();
  currentT = targetT;
  applyPosition(currentT);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => applyPosition(currentT), { passive: true });
}
