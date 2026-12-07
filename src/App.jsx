import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";
import FloatingParticles from "./components/FloatingParticles";
import Opening from "./scenes/Opening";
import Letter from "./scenes/Letter";
import Question from "./scenes/Question";
import Celebration from "./scenes/Celebration";
import { config } from "./config";

export default function App() {
  const [scene, setScene] = useState("opening");
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const startMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.5;
    a.play().then(() => setPlaying(true)).catch(() => {});
  };

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="bg-romance grain relative h-[100dvh] w-full overflow-hidden">
      <FloatingParticles density={scene === "celebration" ? 1.4 : 1} />

      {/* soft vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(18,2,10,0.65) 100%)" }}
      />

      <main className="relative z-10 h-full overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          {scene === "opening" && (
            <Opening key="opening" onOpenStart={startMusic} onNext={() => setScene("letter")} />
          )}
          {scene === "letter" && <Letter key="letter" onNext={() => setScene("question")} />}
          {scene === "question" && <Question key="question" onYes={() => setScene("celebration")} />}
          {scene === "celebration" && (
            <Celebration key="celebration" onReplay={() => setScene("opening")} />
          )}
        </AnimatePresence>
      </main>

      {config.music && (
        <>
          <audio ref={audioRef} src={config.music} loop preload="auto" />
          <motion.button
            type="button"
            onClick={toggleMusic}
            aria-label={playing ? "Mute music" : "Play music"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="glass fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-full text-cream-100/80 transition hover:text-cream-50"
          >
            {playing ? <Music className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </motion.button>
        </>
      )}
    </div>
  );
}
