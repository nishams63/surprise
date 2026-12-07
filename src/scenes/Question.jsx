import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HeartHandshake } from "lucide-react";
import Heart from "../components/Heart";
import { config } from "../config";

const ease = [0.22, 1, 0.36, 1];
const GIVE_UP_AFTER = config.noMessages.length; // after this many dodges, "No" stops running away

export default function Question({ onYes }) {
  const [attempts, setAttempts] = useState(0);
  const [noPos, setNoPos] = useState(null); // {x, y} once it starts dodging
  const [startPos, setStartPos] = useState(null);
  const [gentleNo, setGentleNo] = useState(false);
  const noRef = useRef(null);
  const yesRef = useRef(null);
  const lastDodge = useRef(0);
  const canHover = useRef(
    typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );

  const tired = attempts >= GIVE_UP_AFTER;
  const words = config.question.split(" ");

  const dodge = useCallback(() => {
    const now = Date.now();
    if (now - lastDodge.current < 250) return;
    lastDodge.current = now;

    const btn = noRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const pad = 20;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const yes = yesRef.current?.getBoundingClientRect();

    if (!noPos) setStartPos({ x: r.left, y: r.top });

    let best = null;
    for (let i = 0; i < 24; i++) {
      const x = pad + Math.random() * Math.max(1, vw - r.width - pad * 2);
      const y = pad + Math.random() * Math.max(1, vh - r.height - pad * 2);
      const farFromSelf = Math.hypot(x - r.left, y - r.top) > Math.min(vw, vh) * 0.25;
      const overlapsYes =
        yes &&
        x < yes.right + 24 &&
        x + r.width > yes.left - 24 &&
        y < yes.bottom + 24 &&
        y + r.height > yes.top - 24;
      best = { x, y };
      if (farFromSelf && !overlapsYes) break;
    }
    setNoPos(best);
    setAttempts((a) => a + 1);
  }, [noPos]);

  // Desktop: run away when the cursor gets close.
  useEffect(() => {
    if (!canHover.current || tired) return;
    const onMove = (e) => {
      const btn = noRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      if (Math.hypot(e.clientX - cx, e.clientY - cy) < Math.max(r.width, r.height) * 0.9) dodge();
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [dodge, tired]);

  const handleNo = () => {
    if (tired) {
      setGentleNo(true);
      return;
    }
    dodge(); // mobile tap or keyboard press
  };

  const message = attempts > 0 ? config.noMessages[(attempts - 1) % config.noMessages.length] : null;
  const yesScale = 1 + Math.min(attempts, 8) * 0.05;
  const noScale = Math.max(0.78, 1 - attempts * 0.03);

  const noButton = (
    <motion.button
      ref={noRef}
      type="button"
      onClick={handleNo}
      onPointerEnter={canHover.current && !tired ? dodge : undefined}
      className="glass rounded-full px-7 py-3.5 font-body text-base font-medium text-cream-100/90 transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-rosegold-300"
      style={noPos ? { position: "fixed", left: 0, top: 0, zIndex: 40 } : undefined}
      initial={noPos ? { x: startPos?.x ?? noPos.x, y: startPos?.y ?? noPos.y } : false}
      animate={noPos ? { x: noPos.x, y: noPos.y, scale: noScale } : { scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      🥺 NO
    </motion.button>
  );

  return (
    <motion.section
      className="relative flex min-h-full flex-col items-center justify-center px-6 py-16 text-center"
      exit={{ opacity: 0, scale: 1.1, filter: "blur(14px)" }}
      transition={{ duration: 0.9, ease }}
    >
      {/* Cinematic fade-in from darkness */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-30 bg-[#12020a]"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.8, delay: 0.3, ease: "easeInOut" }}
      />
      {/* Letterbox bars */}
      <motion.div
        className="pointer-events-none fixed inset-x-0 top-0 z-20 h-[7vh] bg-black/60"
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ duration: 1.4, delay: 2.2, ease }}
      />
      <motion.div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-[7vh] bg-black/60"
        initial={{ y: 0 }}
        animate={{ y: "100%" }}
        transition={{ duration: 1.4, delay: 2.2, ease }}
      />

      {/* Glowing heart */}
      <motion.div
        className="relative mb-8 grid place-items-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.8, type: "spring", bounce: 0.35 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute h-28 w-28 rounded-full border border-blush-300/40 sm:h-36 sm:w-36"
            animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1.5 + i, ease: "easeOut" }}
          />
        ))}
        <div className="absolute h-40 w-40 rounded-full bg-blush-400/30 blur-3xl sm:h-52 sm:w-52" />
        <motion.div
          animate={{ scale: [1, 1.12, 1, 1.08, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.4, ease: "easeInOut" }}
        >
          <Heart className="h-24 w-24 drop-shadow-[0_0_25px_rgba(233,138,163,0.8)] sm:h-32 sm:w-32" gradientId="q-heart" glow />
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.1em" }}
        animate={{ opacity: 1, letterSpacing: "0.4em" }}
        transition={{ duration: 2, delay: 1.6, ease }}
        className="mb-4 font-body text-xs uppercase text-rosegold-300/80"
      >
        {config.partnerName ? `${config.partnerName}, my love` : "my love"}
      </motion.p>

      <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-7xl md:text-8xl">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="text-rosegold-gradient inline-block pr-[0.25em] last:pr-0"
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 2.1 + i * 0.35, ease }}
          >
            {w}
          </motion.span>
        ))}
      </h1>

      {/* playful message */}
      <div className="mt-8 h-8">
        <AnimatePresence mode="wait">
          {message && !gentleNo && (
            <motion.p
              key={attempts}
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="font-display text-xl italic text-blush-200 sm:text-2xl"
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.1 + words.length * 0.35 + 0.4, ease }}
        className="mt-6 flex flex-wrap items-center justify-center gap-5"
      >
        <motion.button
          ref={yesRef}
          type="button"
          onClick={onYes}
          animate={{ scale: yesScale }}
          whileHover={{ scale: yesScale * 1.06 }}
          whileTap={{ scale: yesScale * 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="btn-primary px-10 py-4 text-lg shadow-glow"
        >
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="inline-block"
          >
            ❤️
          </motion.span>
          {config.yes.button}
        </motion.button>

        {!noPos && noButton}
      </motion.div>

      {noPos && createPortal(noButton, document.body)}

      {/* A gentle, respectful response if "No" is finally pressed */}
      <AnimatePresence>
        {gentleNo && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-wine-900/70 px-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.6, ease }}
              className="glass max-w-md rounded-3xl p-8 text-center shadow-card"
            >
              <HeartHandshake className="mx-auto h-10 w-10 text-blush-300" strokeWidth={1.4} />
              <p className="mt-4 font-display text-2xl italic text-cream-100">
                That's okay. My love for you doesn't change.
              </p>
              <p className="mt-3 font-body text-sm text-cream-100/70">
                Take all the time you need. I'll be right here. ❤️
              </p>
              <button
                type="button"
                onClick={() => setGentleNo(false)}
                className="mt-6 rounded-full border border-rosegold-300/40 px-6 py-2.5 text-sm text-rosegold-300 transition hover:bg-white/5"
              >
                Go back to the question
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
