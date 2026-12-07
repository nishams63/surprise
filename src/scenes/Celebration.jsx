import { useEffect } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { HEART_PATH } from "../components/Heart";
import { config } from "../config";

const ease = [0.22, 1, 0.36, 1];
const COLORS = ["#f3aebf", "#e98aa3", "#c0395c", "#9b2a46", "#f1c3a8", "#e3a585", "#fffcf7"];

function celebrate() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heart = confetti.shapeFromPath({ path: HEART_PATH });
  const petal = confetti.shapeFromPath({ path: "M12 2C18 6 18 16 12 22C6 16 6 6 12 2Z" });
  const small = window.innerWidth < 640;
  const k = small ? 0.45 : 1; // lighter confetti on phones so the message stays readable
  const base = { colors: COLORS, disableForReducedMotion: false, zIndex: 60 };

  // Big opening burst
  confetti({ ...base, particleCount: reduce ? 40 : Math.round(160 * k), spread: 100, startVelocity: 55, origin: { y: 0.6 }, shapes: [heart, "circle"], scalar: 1.3 });
  confetti({ ...base, particleCount: reduce ? 20 : Math.round(80 * k), spread: 140, startVelocity: 35, origin: { y: 0.55 }, shapes: [petal], scalar: 1.6 });

  if (reduce) return () => {};

  // Side cannons for a few seconds
  const end = Date.now() + (small ? 2500 : 4500);
  let raf;
  const frame = () => {
    confetti({ ...base, particleCount: small ? 1 : 3, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, shapes: [heart, petal], scalar: 1.2 });
    confetti({ ...base, particleCount: small ? 1 : 3, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, shapes: [heart, petal], scalar: 1.2 });
    if (Date.now() < end) raf = requestAnimationFrame(frame);
  };
  frame();

  // Then a soft, continuous rain of petals and hearts
  const rain = setInterval(() => {
    confetti({
      ...base,
      particleCount: 2,
      startVelocity: 0,
      ticks: 400,
      gravity: 0.35,
      drift: (Math.random() - 0.5) * 1.5,
      origin: { x: Math.random(), y: -0.05 },
      shapes: [petal, heart],
      scalar: 1.4,
    });
  }, small ? 600 : 260);

  return () => {
    cancelAnimationFrame(raf);
    clearInterval(rain);
    confetti.reset();
  };
}

export default function Celebration({ onReplay }) {
  useEffect(() => celebrate(), []);

  const today = new Date().toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });

  return (
    <motion.section
      className="relative flex min-h-full flex-col items-center justify-center px-6 py-16 text-center"
      exit={{ opacity: 0 }}
    >
      {/* white flash */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-30 bg-cream-50"
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      {/* warm radiance */}
      <motion.div
        className="pointer-events-none fixed left-1/2 top-1/2 -z-0 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(241,195,168,0.25) 0%, rgba(233,138,163,0.12) 30%, transparent 60%)" }}
        animate={{ scale: [1, 1.08, 1], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <Ring />

      <motion.h1
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, delay: 1.4, ease }}
        style={{ filter: "drop-shadow(0 4px 18px rgba(18,2,10,0.85))" }}
        className="relative z-[70] mt-8 max-w-4xl font-display text-3xl font-semibold leading-tight text-cream-50 sm:text-5xl md:text-6xl"
      >
        <span className="text-rosegold-gradient">{config.yes.headline.replace(" ❤️", "")}</span>{" "}
        <motion.span
          className="inline-block"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 2.5 }}
        >
          ❤️
        </motion.span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 2.4, ease }}
        style={{ textShadow: "0 4px 18px rgba(18,2,10,0.9)" }}
        className="relative z-[70] mt-6 font-script text-5xl text-blush-200 sm:text-6xl"
      >
        {config.yes.subline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 3.4 }}
        className="relative mt-8 flex items-center gap-4 font-body text-xs uppercase tracking-[0.35em] text-rosegold-300/80"
      >
        <span className="h-px w-10 bg-rosegold-300/50" />
        {today}
        <span className="h-px w-10 bg-rosegold-300/50" />
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5 }}
        onClick={onReplay}
        className="relative mt-12 inline-flex items-center gap-2 rounded-full px-5 py-2 font-body text-sm text-cream-100/60 transition hover:bg-white/5 hover:text-cream-100"
      >
        <RotateCcw className="h-4 w-4" /> Relive the moment
      </motion.button>
    </motion.section>
  );
}

function Sparkle({ className, delay = 0 }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={className}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1, 0], opacity: [0, 1, 0], rotate: [0, 90] }}
      transition={{ duration: 1.8, repeat: Infinity, delay, repeatDelay: 0.8 }}
      aria-hidden="true"
    >
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="#fffcf7" />
    </motion.svg>
  );
}

function Ring() {
  return (
    <motion.div
      className="relative"
      initial={{ scale: 0.3, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 1.6, delay: 0.3, type: "spring", bounce: 0.4 }}
    >
      <div className="absolute left-1/2 top-[30%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream-50/30 blur-3xl" />
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <svg viewBox="0 0 200 220" className="h-44 w-40 drop-shadow-[0_10px_30px_rgba(241,195,168,0.45)] sm:h-56 sm:w-52" aria-label="An engagement ring">
          <defs>
            <linearGradient id="band" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbe1cf" />
              <stop offset="35%" stopColor="#e3a585" />
              <stop offset="60%" stopColor="#f6cdb4" />
              <stop offset="100%" stopColor="#a86e52" />
            </linearGradient>
            <linearGradient id="gemL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9d0d9" />
            </linearGradient>
            <linearGradient id="gemR" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde8ec" />
              <stop offset="100%" stopColor="#e98aa3" />
            </linearGradient>
          </defs>

          {/* band */}
          <motion.ellipse
            cx="100" cy="142" rx="62" ry="62"
            fill="none" stroke="url(#band)" strokeWidth="12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.6, ease: "easeInOut" }}
          />
          <motion.ellipse
            cx="100" cy="142" rx="62" ry="62"
            fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.8, ease: "easeInOut" }}
            transform="translate(-3 -3)"
          />

          {/* setting + gem */}
          <motion.g
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.6, type: "spring", bounce: 0.5 }}
          >
            <path d="M84 84 L100 96 L116 84 L112 78 L88 78 Z" fill="url(#band)" />
            {/* crown */}
            <polygon points="70,46 130,46 142,60 100,84 58,60" fill="url(#gemL)" />
            <polygon points="100,46 130,46 142,60 100,84" fill="url(#gemR)" opacity="0.9" />
            <polygon points="58,60 142,60 100,84" fill="#f3aebf" opacity="0.35" />
            <polygon points="70,46 86,46 78,60 58,60" fill="#ffffff" opacity="0.8" />
            <polyline points="86,46 78,60 100,84 122,60 114,46" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1" />
            <line x1="58" y1="60" x2="142" y2="60" stroke="#fff" strokeOpacity="0.8" strokeWidth="1" />
            {/* table */}
            <polygon points="86,46 114,46 104,38 96,38" fill="#fff" opacity="0.9" />
            <polygon points="70,46 96,38 86,46" fill="#fde8ec" />
            <polygon points="130,46 104,38 114,46" fill="#f9d0d9" />
          </motion.g>
        </svg>
      </motion.div>

      <Sparkle className="absolute left-[8%] top-[6%] h-6 w-6" delay={2} />
      <Sparkle className="absolute right-[6%] top-[14%] h-4 w-4" delay={2.6} />
      <Sparkle className="absolute right-[24%] top-[-4%] h-3 w-3" delay={3.1} />
      <Sparkle className="absolute left-[20%] top-[34%] h-3 w-3" delay={3.6} />
    </motion.div>
  );
}
