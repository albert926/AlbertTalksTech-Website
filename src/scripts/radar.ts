const TRACKS = [
  { call: "CPA888", type: "A35K", alt: "FL120", x0: 0.14, y0: 0.22, x1: 0.72, y1: 0.45 },
  { call: "UAE380", type: "A388", alt: "07R", x0: 0.2, y0: 0.76, x1: 0.74, y1: 0.54 },
  { call: "CXA821", type: "B738", alt: "4500", x0: 0.42, y0: 0.16, x1: 0.34, y1: 0.44 },
  { call: "CES507", type: "A320", alt: "07C", x0: 0.12, y0: 0.56, x1: 0.62, y1: 0.49 },
  { call: "CPA252", type: "B77W", alt: "CLIMB", x0: 0.75, y0: 0.47, x1: 0.2, y1: 0.34 },
  { call: "HKE604", type: "A21N", alt: "3200", x0: 0.34, y0: 0.84, x1: 0.68, y1: 0.65 }
];

export function initRadar(): void {
  const canvas = document.getElementById("sdr-radar") as HTMLCanvasElement | null;
  const toggleBtn = document.getElementById("radar-toggle");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reducedMq.matches;
  let visible = false;
  let rafId = 0;
  let t = 0.28;
  let sweepAngle = 0;
  let lastTs = 0;

  const W = 960;
  const H = 540;
  const cx = W * 0.78;
  const cy = H * 0.5;

  function draw() {
    ctx!.fillStyle = "#06110d";
    ctx!.fillRect(0, 0, W, H);

    // Subtle grid rings
    const rings = [90, 185, 290, 410];
    ctx!.strokeStyle = "rgba(94, 234, 212, 0.18)";
    ctx!.lineWidth = 1;
    for (const r of rings) {
      ctx!.beginPath();
      ctx!.arc(cx, cy, r, 0, Math.PI * 2);
      ctx!.stroke();
      ctx!.fillStyle = "rgba(94, 234, 212, 0.52)";
      ctx!.font = "500 11px monospace";
      ctx!.fillText(`${Math.round(r / 11)} NM`, cx - r + 6, cy - 6);
    }

    // Azimuth spokes
    for (const deg of [-60, -30, 0, 30, 60]) {
      const rad = (deg * Math.PI) / 180;
      ctx!.beginPath();
      ctx!.moveTo(cx, cy);
      ctx!.lineTo(cx - Math.cos(rad) * 430, cy + Math.sin(rad) * 430);
      ctx!.stroke();
    }

    // Sweep wedge
    const grad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, 430);
    grad.addColorStop(0, "rgba(94, 234, 212, 0.26)");
    grad.addColorStop(1, "rgba(94, 234, 212, 0.02)");
    ctx!.save();
    ctx!.translate(cx, cy);
    ctx!.rotate(sweepAngle);
    ctx!.beginPath();
    ctx!.moveTo(0, 0);
    ctx!.arc(0, 0, 430, Math.PI - 0.36, Math.PI);
    ctx!.closePath();
    ctx!.fillStyle = grad;
    ctx!.fill();
    ctx!.beginPath();
    ctx!.moveTo(0, 0);
    ctx!.lineTo(-430, 0);
    ctx!.strokeStyle = "rgba(94, 234, 212, 0.72)";
    ctx!.lineWidth = 1.6;
    ctx!.stroke();
    ctx!.restore();

    // Runways 07R / 07C
    ctx!.save();
    ctx!.translate(cx, cy);
    ctx!.rotate(-0.28);
    ctx!.strokeStyle = "#f3b856";
    ctx!.lineWidth = 3;
    ctx!.beginPath();
    ctx!.moveTo(-36, -6); ctx!.lineTo(14, -6);
    ctx!.moveTo(-36, 6); ctx!.lineTo(14, 6);
    ctx!.stroke();
    ctx!.restore();

    // Left ATIS panel
    ctx!.fillStyle = "#f3b856";
    ctx!.font = "600 12px monospace";
    ctx!.fillText("VHHH ATIS · INFO K (SIMULATED)", 28, 42);
    ctx!.fillStyle = "rgba(226, 232, 240, 0.76)";
    ctx!.font = "400 11px monospace";
    ctx!.fillText("RWY 07R / 07C · WIND 080/12KT", 28, 62);
    ctx!.fillText("QNH 1013 · CAVOK", 28, 79);

    // Tracks + breadcrumbs
    for (const tr of TRACKS) {
      const x = (tr.x0 + (tr.x1 - tr.x0) * t) * W;
      const y = (tr.y0 + (tr.y1 - tr.y0) * t) * H;
      const dx = (tr.x1 - tr.x0) * W;
      const dy = (tr.y1 - tr.y0) * H;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;

      for (let d = 1; d <= 3; d++) {
        ctx!.fillStyle = `rgba(94, 234, 212, ${0.65 - d * 0.16})`;
        ctx!.beginPath();
        ctx!.arc(x - ux * d * 15, y - uy * d * 15, 2, 0, Math.PI * 2);
        ctx!.fill();
      }

      ctx!.strokeStyle = "#5eead4";
      ctx!.lineWidth = 1.5;
      ctx!.strokeRect(x - 4, y - 4, 8, 8);
      ctx!.beginPath();
      ctx!.moveTo(x, y);
      ctx!.lineTo(x + ux * 20, y + uy * 20);
      ctx!.stroke();

      ctx!.fillStyle = "#f4f7fb";
      ctx!.font = "600 11px monospace";
      ctx!.fillText(`${tr.call} ${tr.type}`, x + 12, y - 8);
      ctx!.fillStyle = "#f3b856";
      ctx!.font = "400 10px monospace";
      ctx!.fillText(tr.alt, x + 12, y + 6);
    }
  }

  function step(now: number) {
    rafId = 0;
    if (!lastTs) lastTs = now;
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (!paused && visible && !document.hidden) {
      sweepAngle = (sweepAngle + dt * 0.55) % (Math.PI * 2);
      t = (t + dt * 0.045) % 1;
      draw();
    }
    if (!paused && visible && !document.hidden) {
      rafId = requestAnimationFrame(step);
    }
  }

  function syncBtn() {
    if (!toggleBtn) return;
    toggleBtn.textContent = paused ? (toggleBtn.dataset.play || "Resume sweep") : (toggleBtn.dataset.pause || "Pause sweep");
  }

  toggleBtn?.addEventListener("click", () => {
    paused = !paused;
    syncBtn();
    if (!paused && !rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(step);
    }
  });

  const io = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible) {
      draw();
      if (!paused && !rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(step);
      }
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }, { threshold: 0.05 });
  io.observe(canvas);

  syncBtn();
  draw();
}
