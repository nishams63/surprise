import { motion } from "framer-motion";
import { Feather } from "lucide-react";
import Heart from "../components/Heart";
import { config } from "../config";

const ease = [0.22, 1, 0.36, 1];

// Text wrapped in *asterisks* in config.js is rendered in the handwritten font.
const rich = (text) =>
  text.split(/\*(.+?)\*/g).map((part, i) =>
    i % 2 ? (
      <span key={i} className="font-script text-[1.6em] leading-none text-wine-500">
        {part}
      </span>
    ) : (
      part
    )
  );

const line = (i) => ({
  initial: { opacity: 0, y: 14, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1.1, delay: 0.9 + i * 0.9, ease },
});

export default function Letter({ onNext }) {
  const { letter, partnerName, yourName } = config;
  const greeting = partnerName ? `My dearest ${partnerName},` : letter.greeting;
  const n = letter.paragraphs.length;

  return (
    <motion.section
      className="flex min-h-full items-center justify-center px-4 py-12 sm:px-6"
      exit={{ opacity: 0, y: -40, filter: "blur(12px)" }}
      transition={{ duration: 1, ease }}
    >
      <motion.article
        initial={{ opacity: 0, y: 80, rotateX: 25, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ duration: 1.3, ease }}
        style={{ transformPerspective: 1200 }}
        className="paper relative w-full max-w-xl rounded-[28px] px-7 py-10 text-wine-800 shadow-card sm:px-12 sm:py-14"
      >
        {/* decorative corners + border */}
        <div className="pointer-events-none absolute inset-3 rounded-[22px] border border-rosegold-400/35" />
        <Feather className="absolute right-6 top-6 h-5 w-5 text-rosegold-500/60" strokeWidth={1.4} />

        <motion.p {...line(0)} className="font-script text-4xl text-wine-600 sm:text-5xl">
          {greeting}
        </motion.p>

        <div className="mt-6 space-y-5">
          {letter.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              {...line(i + 1)}
              className="font-display text-xl leading-relaxed text-wine-800/90 sm:text-[1.35rem]"
            >
              {rich(p)}
            </motion.p>
          ))}
        </div>

        <motion.p
          {...line(n + 1)}
          className="mt-8 font-script text-3xl leading-snug text-wine-600 sm:text-4xl"
        >
          {rich(letter.closing)}
        </motion.p>

        <motion.div {...line(n + 2)} className="mt-8 flex items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-rosegold-400/50" />
          <span className="font-display text-base italic text-wine-700/80">
            {yourName ? `Forever yours, ${yourName}` : "Yours, always"}
          </span>
          <Heart className="h-4 w-4" gradientId="sig-heart" />
        </motion.div>

        <motion.div {...line(n + 3)} className="mt-10 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="btn-primary"
          >
            {letter.button}
          </motion.button>
        </motion.div>
      </motion.article>
    </motion.section>
  );
}
