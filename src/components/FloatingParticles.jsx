import { useEffect, useRef } from "react";

const HEART_COLORS = ["#f3aebf", "#e98aa3", "#f9d0d9", "#e3a585", "#c0395c"];
const PETAL_COLORS = [
  ["#f9d0d9", "#e98aa3"],
  ["#fde8ec", "#f3aebf"],
  ["#f1c3a8", "#c98b6b"],
  ["#e98aa3", "#9b2a46"],
];

function drawHeart(ctx, size) {
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.4);
  ctx.bezierCurveTo(-s * 0.1, -s * 0.9, -s, -s * 0.9, -s, -s * 0.25);
  ctx.bezierCurveTo(-s, s * 0.3, -s * 0.3, s * 0.55, 0, s * 0.95);
  ctx.bezierCurveTo(s * 0.3, s * 0.55, s, s * 0.3, s, -s * 0.25);
  ctx.bezierCurveTo(s, -s * 0.9, s * 0.1, -s * 0.9, 0, -s * 0.4);
  ctx.closePath();
}

function drawPetal(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, -size / 2);
  ctx.bezierCurveTo(size * 0.55, -size * 0.35, size * 0.45, size * 0.4, 0, size / 2);
  ctx.bezierCurveTo(-size * 0.45, size * 0.4, -size * 0.55, -size * 0.35, 0, -size / 2);
  ctx.closePath();
}

function makeParticle(w, h, initial) {
  const isHeart = Math.random() < 0.45;
  const depth = Math.random(); // 0 = far, 1 = near
  const size = isHeart ? 8 + depth * 18 : 10 + depth * 16;
  return {
    type: isHeart ? "heart" : "petal",
    x: Math.random() * w,
    y: initial ? Math.random() * h : isHeart ? h + 30 : -30,
    size,
    depth,
    vy: isHeart ? -(0.25 + depth * 0.6) : 0.35 + depth * 0.7,
    vx: (Math.random() - 0.5) * 0.3,
    swayAmp: 0.4 + Math.random() * 1.2,
    swaySpeed: 0.004 + Math.random() * 0.01,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.02,
    flip: Math.random() * Math.PI * 2,
    alpha: 0.25 + depth * 0.55,
    color: isHeart
      ? HEART_COLORS[(Math.random() * HEART_COLORS.length) | 0]
      : PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
  };
}

/**
 * Canvas layer of drifting hearts (rising) and rose petals (falling).
 * `density` scales particle count; `burst` temporarily adds more.
 */
export default function FloatingParticles({ density = 1 }) {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, dpr, particles, raf;
    let t = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const base = Math.round(Math.min(70, (w * h) / 22000) * density);
      const count = reduce ? Math.round(base / 3) : base;
      particles = Array.from({ length: count }, () => makeParticle(w, h, true));
    };

    const onMove = (e) => {
      const p = e.touches ? e.touches[0] : e;
      mouse.current.x = (p.clientX / w - 0.5) * 2;
      mouse.current.y = (p.clientY / h - 0.5) * 2;
    };

    const frame = () => {
      t++;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.phase) * p.swayAmp * 0.5;
        p.y += p.vy;
        p.rot += p.vr;
        p.flip += 0.02;

        const out = p.type === "heart" ? p.y < -40 : p.y > h + 40;
        if (out || p.x < -60 || p.x > w + 60) {
          particles[i] = makeParticle(w, h, false);
          continue;
        }

        const px = p.x + mouse.current.x * p.depth * 14;
        const py = p.y + mouse.current.y * p.depth * 10;

        ctx.save();
        ctx.translate(px, py);
        ctx.globalAlpha = p.alpha;

        if (p.type === "heart") {
          ctx.rotate(Math.sin(p.phase) * 0.25);
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 12 * p.depth;
          drawHeart(ctx, p.size);
          ctx.fillStyle = p.color;
          ctx.fill();
        } else {
          ctx.rotate(p.rot);
          ctx.scale(1, Math.abs(Math.cos(p.flip)) * 0.7 + 0.3);
          const g = ctx.createLinearGradient(0, -p.size / 2, 0, p.size / 2);
          g.addColorStop(0, p.color[0]);
          g.addColorStop(1, p.color[1]);
          drawPetal(ctx, p.size);
          ctx.fillStyle = g;
          ctx.fill();
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(frame);
    };

    resize();
    frame();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
