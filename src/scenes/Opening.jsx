import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Heart from "../components/Heart";
import { config } from "../config";

const ease = [0.22, 1, 0.36, 1];

export default function Opening({ onNext, onOpenStart }) {
  const [open, setOpen] = useState(false);
  const name = config.partnerName;

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
    onOpenStart?.();
    setTimeout(() => onNext(), 2100);
  };

  return (
    <motion.section
      className="flex min-h-full flex-col items-center justify-center px-6 py-16 text-center"
      exit={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }}
      transition={{ duration: 0.9, ease }}
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: open ? 0 : 1, y: 0 }}
        transition={{ duration: 1, delay: open ? 0 : 0.3, ease }}
        className="mb-3 flex items-center gap-2 font-body text-xs uppercase tracking-[0.35em] text-rosegold-300/80"
      >
        <Sparkles className="h-3.5 w-3.5" /> a little surprise <Sparkles className="h-3.5 w-3.5" />
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
        animate={{ opacity: open ? 0 : 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, delay: open ? 0 : 0.5, ease }}
        className="max-w-xl font-display text-3xl font-medium italic leading-snug text-cream-100 sm:text-4xl md:text-5xl"
      >
        {name ? (
          <>
            Hey <span className="font-script not-italic text-rosegold-gradient text-5xl sm:text-6xl">{name}</span>,
            <br />
            I have something special to tell you...
          </>
        ) : (
          config.opening.line
        )}
      </motion.h1>

      {/* Envelope */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: open ? 1.06 : 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.8, ease }}
        className="relative my-12 sm:my-14"
      >
        <motion.div
          animate={open ? { y: 0 } : { y: [0, -10, 0] }}
          transition={open ? { duration: 0.4 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          {/* glow */}
          <motion.div
            className="absolute left-1/2 top-1/2 -z-10 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(233,138,163,0.55) 0%, rgba(201,139,107,0.2) 40%, transparent 70%)" }}
            animate={{ scale: open ? [1, 1.6] : [1, 1.12, 1], opacity: open ? [0.9, 1] : [0.6, 1, 0.6] }}
            transition={open ? { duration: 1.2 } : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <Envelope open={open} onClick={handleOpen} />
        </motion.div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: open ? 0 : 1, y: 0 }}
        transition={{ duration: 0.9, delay: open ? 0 : 1.4, ease }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleOpen}
        disabled={open}
        className="btn-primary"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-blush-400/20 [animation-duration:2.4s]" />
        {config.opening.button}
      </motion.button>
    </motion.section>
  );
}

function Envelope({ open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open the envelope"
      className="relative block aspect-[3/2] w-[min(78vw,340px)] cursor-pointer focus:outline-none"
      style={{ perspective: 1200 }}
    >
      {/* back */}
      <div
        className="absolute inset-0 rounded-xl shadow-card"
        style={{ background: "linear-gradient(160deg, #9b2a46 0%, #64142b 100%)" }}
      />

      {/* letter inside */}
      <motion.div
        className="paper absolute inset-x-[7%] top-[8%] flex h-[84%] flex-col items-center justify-center rounded-md shadow-lg"
        initial={false}
        style={{ zIndex: 1 }}
        animate={{ y: open ? "-58%" : "0%" }}
        transition={{ duration: 1, delay: open ? 0.65 : 0, ease }}
      >
        <Heart className="h-7 w-7" gradientId="env-letter-heart" />
        <p className="mt-2 font-script text-2xl text-wine-600">for you</p>
        <div className="mt-3 h-px w-1/2 bg-rosegold-400/40" />
      </motion.div>

      {/* front pocket */}
      <div
        className="absolute inset-0 z-[2] rounded-xl"
        style={{
          background: "linear-gradient(170deg, #b8405f 0%, #8a2240 60%, #6e1830 100%)",
          clipPath: "polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] rounded-xl"
        style={{
          background: "linear-gradient(20deg, rgba(0,0,0,0.18), transparent 60%)",
          clipPath: "polygon(0 100%, 50% 54%, 100% 100%)",
        }}
      />

      {/* flap */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[58%] origin-top"
        style={{ transformStyle: "preserve-3d" }}
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 4 }}
        transition={{ duration: 0.8, ease }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #c64d6c 0%, #9b2a46 100%)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            backfaceVisibility: "hidden",
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(0deg, #7f1d37 0%, #64142b 100%)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transform: "rotateX(180deg)",
            backfaceVisibility: "hidden",
          }}
        />
      </motion.div>

      {/* wax seal */}
      <motion.div
        className="absolute left-1/2 top-[50%] z-[5] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #f1c3a8, #c98b6b 55%, #a86e52)",
          boxShadow: "0 6px 18px rgba(44,6,19,0.5), inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -3px 6px rgba(0,0,0,0.25)",
        }}
        initial={false}
        animate={open ? { scale: 0, opacity: 0, rotate: 40 } : { scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.4, ease }}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 drop-shadow" aria-hidden="true">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="#7f1d37"
            opacity="0.85"
          />
        </svg>
      </motion.div>
    </button>
  );
}
