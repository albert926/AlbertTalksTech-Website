/*
 * AlbertTalksTech — Desktop-Only Randomized Aviation Background Scenes
 * Rolls one of 3 precision technical scenes per page visit (no back-to-back repeats):
 *   1. A350-1000 CAD Blueprint Flyover (top-down planform + twin contrails)
 *   2. Corner Plane Spotter Tracking an ILS Landing Jet (camera pans smoothly as jet descends)
 *   3. VHHH ADS-B Approach Radar Arc (range rings + live scroll-driven aircraft tracks)
 * Strictly desktop-only (>= 1024px) and auto-disabled on prefers-reduced-motion.
 */

function buildA350Markup() {
  return `
    <g class="a350-plane" filter="url(#a350-soft-shadow)">
      <g class="a350-cast" transform="translate(10, 14)" opacity="0.16">
        <path d="M 0 -68 C 4.2 -60 5.4 -48 5.4 -32 L 5.4 36 C 5.4 52 3.2 63 0 70 C -3.2 63 -5.4 52 -5.4 36 L -5.4 -32 C -5.4 -48 -4.2 -60 0 -68 Z" />
        <path d="M 5 -20 L 64 14 L 66 19 L 61 20 L 5 8 Z" />
        <path d="M -5 -20 L -64 14 L -66 19 L -61 20 L -5 8 Z" />
        <path d="M 3.2 46 L 24 60 L 24 64 L 2.2 58 Z" />
        <path d="M -3.2 46 L -24 60 L -24 64 L -2.2 58 Z" />
      </g>
      <g class="a350-engines">
        <path class="a350-fill-mid" d="M 19 -14 C 19 -20 25 -20 25 -14 L 25.4 -2 C 25.4 2 24 4.5 22 4.5 C 20 4.5 18.6 2 18.6 -2 Z" />
        <line class="a350-line-fine" x1="22" y1="-18" x2="22" y2="4" />
        <path class="a350-fill-mid" d="M -19 -14 C -19 -20 -25 -20 -25 -14 L -25.4 -2 C -25.4 2 -24 4.5 -22 4.5 C -20 4.5 -18.6 2 -18.6 -2 Z" />
        <line class="a350-line-fine" x1="-22" y1="-18" x2="-22" y2="4" />
      </g>
      <g class="a350-wings">
        <path class="a350-fill-wing" d="M 5.2 -22 L 24 -10 L 60 12 C 63.5 14.2 65.5 16.5 66.2 19.6 C 63.8 19.6 60.5 18.6 56 17 L 28 10.5 L 5.2 10 Z" />
        <path class="a350-fill-wing" d="M -5.2 -22 L -24 -10 L -60 12 C -63.5 14.2 -65.5 16.5 -66.2 19.6 C -63.8 19.6 -60.5 18.6 -56 17 L -28 10.5 L -5.2 10 Z" />
        <path class="a350-line-hair" d="M 6 -16 L 62 15.5 M 6 4.5 L 57 15.8 M -6 -16 L -62 15.5 M -6 4.5 L -57 15.8" fill="none" />
        <circle class="a350-nav-stbd" cx="65.2" cy="18.6" r="1.4" />
        <circle class="a350-nav-port" cx="-65.2" cy="18.6" r="1.4" />
      </g>
      <g class="a350-tailplane">
        <path class="a350-fill-wing" d="M 3.2 46 L 23.5 59.5 L 23.5 63.8 L 2.2 58.2 Z" />
        <path class="a350-fill-wing" d="M -3.2 46 L -23.5 59.5 L -23.5 63.8 L -2.2 58.2 Z" />
      </g>
      <g class="a350-fuselage">
        <path class="a350-fill-body" d="M 0 -69 C 3.4 -63.5 5.3 -52 5.4 -36 L 5.4 36 C 5.4 51 3.1 62.5 0 70 C -3.1 62.5 -5.4 51 -5.4 36 L -5.4 -36 C -5.3 -52 -3.4 -63.5 0 -69 Z" />
        <path class="a350-cockpit" d="M -3.4 -57.5 Q 0 -61.5 3.4 -57.5 L 2.8 -55.2 Q 0 -58.4 -2.8 -55.2 Z" />
        <line class="a350-line-hair" x1="0" y1="-54" x2="0" y2="38" />
        <path class="a350-fin" d="M 0 38 L 1.2 66.5 L 0 69.5 L -1.2 66.5 Z" />
      </g>
    </g>
  `;
}

// ========================================================================
// SCENE 1: A350-1000 CAD BLUEPRINT FLYOVER
// ========================================================================
const ROUTE_SEGMENTS = [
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
  return sampleCubic(ROUTE_SEGMENTS[idx], scaled - idx);
}

function buildRoutePathD() {
  const s0 = ROUTE_SEGMENTS[0];
  let d = `M ${s0.p0[0]} ${s0.p0[1]}`;
  for (const s of ROUTE_SEGMENTS) d += ` C ${s.c1[0]} ${s.c1[1]}, ${s.c2[0]} ${s.c2[1]}, ${s.p1[0]} ${s.p1[1]}`;
  return d;
}

function buildOffsetTrailD(offsetPx) {
  const steps = 64;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const { x, y, dx, dy } = sampleRoute(i / steps);
    const len = Math.hypot(dx, dy) || 1;
    const px = (x - (dy / len) * offsetPx).toFixed(1);
    const py = (y + (dx / len) * offsetPx).toFixed(1);
    d += i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  }
  return d;
}

function mountA350Flyover(wrap) {
  const routeD = buildRoutePathD();
  const trailLD = buildOffsetTrailD(-11);
  const trailRD = buildOffsetTrailD(11);
  wrap.innerHTML = `
    <svg class="flight-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id="a350-soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
          <feOffset dx="0" dy="3" result="offset"/>
          <feComponentTransfer><feFuncA type="linear" slope="0.16"/></feComponentTransfer>
          <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <linearGradient id="contrail-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0.06"/>
          <stop offset="55%" stop-color="currentColor" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="currentColor" stop-opacity="0.48"/>
        </linearGradient>
      </defs>
      <path class="flight-corridor" d="${routeD}" fill="none" />
      <g class="flight-waypoints">
        <g transform="translate(1295, 130)"><circle r="3" /><text x="-74" y="-8">VHHH · 07R</text></g>
        <g transform="translate(740, 415)"><circle r="2.5" /><text x="10" y="-8">FL350</text></g>
        <g transform="translate(175, 680)"><circle r="2.5" /><text x="10" y="4">A350-1000</text></g>
      </g>
      <path id="flight-trail-l" class="flight-contrail" d="${trailLD}" fill="none" stroke="url(#contrail-grad)" />
      <path id="flight-trail-r" class="flight-contrail" d="${trailRD}" fill="none" stroke="url(#contrail-grad)" />
      <g id="flight-aircraft" transform="translate(1295, 130) rotate(172) scale(0.95)">${buildA350Markup()}</g>
    </svg>
  `;
  const aircraft = wrap.querySelector("#flight-aircraft");
  const trailL = wrap.querySelector("#flight-trail-l");
  const trailR = wrap.querySelector("#flight-trail-r");
  const lenL = trailL.getTotalLength();
  const lenR = trailR.getTotalLength();
  trailL.style.strokeDasharray = `${lenL}`;
  trailR.style.strokeDasharray = `${lenR}`;

  return (t) => {
    const { x, y, dx, dy } = sampleRoute(t);
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    aircraft.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(0.96)`);
    trailL.style.strokeDashoffset = `${(lenL * (1 - t)).toFixed(1)}`;
    trailR.style.strokeDashoffset = `${(lenR * (1 - t)).toFixed(1)}`;
  };
}

// ========================================================================
// SCENE 2: CORNER PLANE SPOTTER TRACKING AN ILS LANDING JET
// ========================================================================
function mountCornerSpotter(wrap) {
  // Spotter stands in bottom-right corner (1315, 815) with an RF 100-500mm telephoto lens
  // Widebody jet descends along a smooth 3-deg glideslope from (130, 150) down to (1020, 745)
  wrap.innerHTML = `
    <svg class="flight-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet">
      <!-- Subtle ILS 3-deg glideslope dashed approach line -->
      <line class="flight-corridor" x1="110" y1="145" x2="1080" y2="785" />
      <g class="flight-waypoints">
        <g transform="translate(160, 178)"><circle r="2.5" /><text x="10" y="-6">ILS 07R · 3.0° GS</text></g>
        <g transform="translate(1035, 755)"><circle r="3" /><text x="-64" y="18">TOUCHDOWN</text></g>
      </g>

      <!-- Live AF tracking sightline from spotter's telephoto lens to the landing jet -->
      <line id="spotter-sightline" class="spotter-sightline" x1="1292" y1="760" x2="220" y2="218" />

      <!-- Descending widebody jetliner (side-3/4 landing profile with gear down) -->
      <g id="landing-jet" class="a350-plane" transform="translate(220, 218) rotate(33) scale(0.92)">
        <!-- Landing gear struts + bogies -->
        <line class="a350-line-fine" x1="24" y1="7" x2="25" y2="17" />
        <circle class="a350-fill-body" cx="25" cy="18" r="2" />
        <line class="a350-line-fine" x1="-4" y1="8" x2="-4" y2="19" />
        <rect class="a350-fill-body" x="-8" y="18" width="8" height="2.6" rx="1" />
        <!-- Fuselage & tailfin -->
        <path class="a350-fill-body" d="M 52 0 C 44 -6.5 28 -7.5 10 -7.5 L -34 -7 L -54 -28 L -60 -28 L -49 -6 L -57 -2.5 L -57 3 L -42 6 L 26 7 C 44 6.5 52 3 52 0 Z" />
        <path class="a350-fin" d="M -39 -7 L -54 -28 L -58 -28 L -47 -6.5 Z" />
        <path class="a350-cockpit" d="M 38 -5 L 47 -2.2 L 45 -0.2 L 37 -2.2 Z" />
        <!-- Swept wing + large turbofan nacelle -->
        <path class="a350-fill-wing" d="M 10 1 L -18 16 L -25 15 L -6 3 Z" />
        <path class="a350-fill-mid" d="M -2 6 L 11 6 C 14 6 14 13 11 13 L -2 13 C -4 13 -4 6 -2 6 Z" />
      </g>

      <!-- Plane spotter silhouette in bottom-right corner with pivoting RF 100-500mm lens -->
      <g class="spotter-figure" transform="translate(1320, 815)">
        <!-- Seawall fence post line -->
        <line class="spotter-ground" x1="-110" y1="62" x2="90" y2="62" />
        <!-- Torso, backpack & legs -->
        <path class="spotter-body" d="M -8 -26 C -16 -24 -22 -14 -22 4 L -18 62 L -4 62 L -2 24 L 4 24 L 8 62 L 22 62 L 20 2 C 20 -14 14 -24 6 -26 Z" />
        <!-- Backpack silhouette -->
        <path class="spotter-pack" d="M 10 -22 C 22 -20 28 -8 27 12 C 26 22 20 26 14 25 L 12 -18 Z" />
        <!-- Head with baseball cap -->
        <circle class="spotter-body" cx="-2" cy="-42" r="12" />
        <path class="spotter-body" d="M -12 -46 L -23 -43 L -12 -40 Z" />
        <!-- Pivoting camera + long 500mm white telephoto lens + arms -->
        <g id="spotter-lens-rig" transform="translate(-10, -34) rotate(-28)">
          <!-- Camera body -->
          <rect class="spotter-cam" x="-16" y="-8" width="16" height="13" rx="2.5" />
          <!-- White RF 100-500mm telephoto barrel + red L-ring + lens hood -->
          <rect class="spotter-lens" x="-52" y="-7.5" width="36" height="12" rx="2" />
          <line class="spotter-l-ring" x1="-46" y1="-7.5" x2="-46" y2="4.5" />
          <path class="spotter-hood" d="M -64 -9.5 L -52 -7.5 L -52 4.5 L -64 6.5 Z" />
        </g>
        <text class="flight-waypoints" x="-92" y="78">SPOTTER · RF 100-500mm</text>
      </g>
    </svg>
  `;

  const jet = wrap.querySelector("#landing-jet");
  const rig = wrap.querySelector("#spotter-lens-rig");
  const sight = wrap.querySelector("#spotter-sightline");

  const startX = 150, startY = 172;
  const endX = 1020, endY = 744;
  const rigX = 1310, rigY = 781;

  return (t) => {
    const x = startX + (endX - startX) * t;
    const y = startY + (endY - startY) * t;
    // Gentle landing flare near touchdown (t > 0.85)
    const flare = t > 0.82 ? ((t - 0.82) / 0.18) * 14 : 0;
    const pitch = 33 - flare;
    jet.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${pitch.toFixed(1)}) scale(0.92)`);

    // Aim the spotter's 500mm lens directly at the descending jet!
    const angleToJet = (Math.atan2(y - rigY, x - rigX) * 180) / Math.PI + 180;
    rig.setAttribute("transform", `translate(-10, -34) rotate(${angleToJet.toFixed(1)})`);
    sight.setAttribute("x1", String(rigX));
    sight.setAttribute("y1", String(rigY));
    sight.setAttribute("x2", x.toFixed(1));
    sight.setAttribute("y2", y.toFixed(1));
  };
}

// ========================================================================
// SCENE 3: VHHH ADS-B APPROACH RADAR SCOPE (6 LIVE TRACKS + PHOSPHOR SWEEP)
// ========================================================================
function mountRadarScope(wrap) {
  const tracks = [
    { call: "CPA888", type: "A35K", alt: "FL120", x0: -490, y0: -255, x1: -155, y1: -48 },
    { call: "UAE380", type: "A388", alt: "07R",   x0: -430, y0: 210,  x1: -120, y1: 18 },
    { call: "CXA821", type: "B738", alt: "4500",  x0: -220, y0: -340, x1: -310, y1: -120 },
    { call: "CES507", type: "A320", alt: "07C",   x0: -520, y0: 42,   x1: -210, y1: -12 },
    { call: "CPA252", type: "B77W", alt: "CLIMB", x0: -115, y0: -14,  x1: -460, y1: -140 },
    { call: "HKE604", type: "A21N", alt: "3200",  x0: -350, y0: 330,  x1: -160, y1: 145 }
  ];

  // Radial azimuth spokes + degree labels around the western approach sector
  const spokes = [-60, -30, 0, 30, 60].map((deg) => {
    const rad = (deg * Math.PI) / 180;
    const x2 = (-Math.cos(rad) * 520).toFixed(1);
    const y2 = (Math.sin(rad) * 520).toFixed(1);
    const lx = (-Math.cos(rad) * 538).toFixed(1);
    const ly = (Math.sin(rad) * 538).toFixed(1);
    const hdg = (270 + deg + 360) % 360;
    return `
      <line class="radar-spoke" x1="0" y1="0" x2="${x2}" y2="${y2}" />
      <text class="flight-waypoints" x="${lx}" y="${ly}" text-anchor="middle">${String(hdg).padStart(3, "0")}°</text>
    `;
  }).join("");

  const trackMarkup = tracks.map((tr, i) => `
    <g id="radar-trk-${i}" class="radar-blip">
      <circle class="radar-dot-trail" id="radar-d1-${i}" r="1.4" />
      <circle class="radar-dot-trail" id="radar-d2-${i}" r="1.2" opacity="0.65" />
      <circle class="radar-dot-trail" id="radar-d3-${i}" r="1.0" opacity="0.38" />
      <g id="radar-ac-${i}">
        <circle class="radar-ping" r="11" fill="none" />
        <line id="radar-vec-${i}" class="radar-vec" x1="0" y1="0" x2="18" y2="0" />
        <rect x="-4" y="-4" width="8" height="8" fill="none" />
        <line class="radar-leader" x1="4" y1="-4" x2="14" y2="-12" />
        <text class="flight-waypoints radar-tag" x="17" y="-13">${tr.call} · ${tr.type}</text>
        <text class="flight-waypoints radar-sub" x="17" y="-3">${tr.alt}</text>
      </g>
    </g>
  `).join("");

  wrap.innerHTML = `
    <svg class="flight-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="radar-wedge-grad" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0.22" />
          <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Left-side VHHH live altitude tape & active arrival strip (balances left margin) -->
      <g class="radar-left-strip" transform="translate(36, 150)">
        <text class="flight-waypoints radar-tag" x="0" y="0">VHHH ATIS · INFO K</text>
        <text class="flight-waypoints radar-sub" x="0" y="14">RWY 07R/07C · WIND 080/12KT</text>
        <text class="flight-waypoints radar-sub" x="0" y="28">QNH 1013 · CAVOK</text>
        <line class="flight-corridor" x1="0" y1="42" x2="145" y2="42" />
        <text class="flight-waypoints" x="0" y="64">FL120 ─ CPA888</text>
        <text class="flight-waypoints" x="0" y="84"> 4500 ─ CXA821</text>
        <text class="flight-waypoints" x="0" y="104"> 3200 ─ HKE604</text>
        <text class="flight-waypoints" x="0" y="124"> 1800 ─ UAE380</text>
        <text class="flight-waypoints" x="0" y="144">  900 ─ CES507</text>

        <!-- Vertical scroll-linked altitude ladder -->
        <g transform="translate(8, 185)">
          <line class="flight-corridor" x1="0" y1="0" x2="0" y2="390" />
          <line class="radar-spoke" x1="-5" y1="0" x2="6" y2="0" />
          <line class="radar-spoke" x1="-5" y1="97" x2="6" y2="97" />
          <line class="radar-spoke" x1="-5" y1="195" x2="6" y2="195" />
          <line class="radar-spoke" x1="-5" y1="292" x2="6" y2="292" />
          <line class="radar-spoke" x1="-5" y1="390" x2="6" y2="390" />
          <text class="flight-waypoints" x="14" y="3">FL350</text>
          <text class="flight-waypoints" x="14" y="100">FL240</text>
          <text class="flight-waypoints" x="14" y="198">FL120</text>
          <text class="flight-waypoints" x="14" y="295">3000 FT</text>
          <text class="flight-waypoints" x="14" y="393">07R GND</text>
          <g id="radar-alt-bug" transform="translate(0, 0)">
            <polygon class="radar-dot-trail" points="-8,-4 0,0 -8,4" />
            <line class="radar-beam" x1="0" y1="0" x2="10" y2="0" />
          </g>
        </g>
      </g>

      <g transform="translate(1375, 450)">
        <!-- Concentric ADS-B range rings -->
        <circle class="flight-corridor" r="120" fill="none" />
        <circle class="flight-corridor" r="245" fill="none" />
        <circle class="flight-corridor" r="380" fill="none" />
        <circle class="flight-corridor" r="520" fill="none" />
        ${spokes}

        <!-- Parallel VHHH 07R/25L & 07C/25C runway strips near center -->
        <g class="radar-runways" transform="rotate(-17)">
          <line x1="-55" y1="-6" x2="20" y2="-6" />
          <line x1="-55" y1="6" x2="20" y2="6" />
        </g>

        <!-- Range ring labels -->
        <g class="flight-waypoints">
          <text x="-116" y="-8">5 NM</text>
          <text x="-240" y="-8">15 NM</text>
          <text x="-375" y="-8">25 NM</text>
          <text x="-515" y="-8">35 NM</text>
          <text x="-175" y="420">VHHH APP · 119.1 MHz · 6 TRACKS</text>
        </g>

        <!-- Phosphor radar sweep wedge + leading beam -->
        <g id="radar-sweep-group">
          <path class="radar-wedge" d="M 0 0 L -520 0 A 520 520 0 0 0 -470 -220 Z" fill="url(#radar-wedge-grad)" />
          <line class="radar-beam" x1="0" y1="0" x2="-520" y2="0" />
        </g>

        <!-- 6 live aircraft tracks with velocity vectors & breadcrumb trails -->
        ${trackMarkup}
      </g>
    </svg>
  `;

  const sweepGroup = wrap.querySelector("#radar-sweep-group");
  const altBug = wrap.querySelector("#radar-alt-bug");
  const els = tracks.map((tr, i) => ({
    tr,
    ac: wrap.querySelector(`#radar-ac-${i}`),
    vec: wrap.querySelector(`#radar-vec-${i}`),
    d1: wrap.querySelector(`#radar-d1-${i}`),
    d2: wrap.querySelector(`#radar-d2-${i}`),
    d3: wrap.querySelector(`#radar-d3-${i}`)
  }));

  return (t) => {
    // Sweep glides smoothly through a 150-deg western approach sector as you scroll
    const sweepDeg = -70 + t * 140;
    sweepGroup.setAttribute("transform", `rotate(${sweepDeg.toFixed(1)})`);
    if (altBug) altBug.setAttribute("transform", `translate(0, ${(t * 390).toFixed(1)})`);

    els.forEach(({ tr, ac, vec, d1, d2, d3 }) => {
      const dx = tr.x1 - tr.x0;
      const dy = tr.y1 - tr.y0;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;

      const x = tr.x0 + dx * t;
      const y = tr.y0 + dy * t;
      ac.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
      vec.setAttribute("x2", (ux * 22).toFixed(1));
      vec.setAttribute("y2", (uy * 22).toFixed(1));

      // 3 historical radar breadcrumb dots trailing behind each jet
      d1.setAttribute("cx", (x - ux * 14).toFixed(1));
      d1.setAttribute("cy", (y - uy * 14).toFixed(1));
      d2.setAttribute("cx", (x - ux * 28).toFixed(1));
      d2.setAttribute("cy", (y - uy * 28).toFixed(1));
      d3.setAttribute("cx", (x - ux * 42).toFixed(1));
      d3.setAttribute("cy", (y - uy * 42).toFixed(1));
    });
  };
}

function pickRandomSceneIndex() {
  const count = 3;
  try {
    const prev = Number(sessionStorage.getItem("att-bg-scene"));
    const candidates = [0, 1, 2].filter((i) => i !== prev);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    sessionStorage.setItem("att-bg-scene", String(chosen));
    return chosen;
  } catch {
    return Math.floor(Math.random() * count);
  }
}

export function initFlightScroll({ reducedMotionQuery } = {}) {
  if (typeof document === "undefined") return;
  if (reducedMotionQuery?.matches) return;
  // Strictly desktop / large screens only (>= 1024px) so mobile stays fast & uncluttered
  if (window.innerWidth < 1024) return;
  if (document.querySelector(".flight-backdrop")) return;

  const wrap = document.createElement("div");
  wrap.className = "flight-backdrop";
  wrap.setAttribute("aria-hidden", "true");
  document.body.prepend(wrap);

  const sceneIdx = pickRandomSceneIndex();
  const updateScene = sceneIdx === 0
    ? mountA350Flyover(wrap)
    : sceneIdx === 1
      ? mountCornerSpotter(wrap)
      : mountRadarScope(wrap);

  let targetT = 0;
  let currentT = 0;
  let rafId = 0;

  function readScrollT() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return Math.max(0, Math.min(1, window.scrollY / max));
  }

  function tick() {
    const diff = targetT - currentT;
    if (Math.abs(diff) < 0.0004) {
      currentT = targetT;
      updateScene(currentT);
      rafId = 0;
      return;
    }
    currentT += diff * 0.12;
    updateScene(currentT);
    rafId = requestAnimationFrame(tick);
  }

  function onScroll() {
    if (window.innerWidth < 1024) return;
    targetT = readScrollT();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  targetT = readScrollT();
  currentT = targetT;
  updateScene(currentT);

  window.addEventListener("scroll", onScroll, { passive: true });
}
