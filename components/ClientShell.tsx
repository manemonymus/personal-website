"use client";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/loading/LoadingScreen";
import CustomCursor from "@/components/cursor/CustomCursor";
import Navbar from "@/components/nav/Navbar";
import Terminal from "@/components/terminal/Terminal";
import KonamiEgg from "@/components/easter-eggs/KonamiEgg";
import VisitTracker from "@/components/analytics/VisitTracker";

const SnakeGame = dynamic(() => import("@/components/game/SnakeGame"), { ssr: false });
const MusicPlayer = dynamic(() => import("@/components/music/MusicPlayer"), { ssr: false });

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [showGame, setShowGame] = useState(false);
  const [showMusic, setShowMusic] = useState(false);

  useEffect(() => {
    const openGame = () => setShowGame(true);
    const toggleMusic = () => setShowMusic((m) => !m);

    window.addEventListener("openGame", openGame);
    window.addEventListener("toggleMusic", toggleMusic);
    return () => {
      window.removeEventListener("openGame", openGame);
      window.removeEventListener("toggleMusic", toggleMusic);
    };
  }, []);

  return (
    <>
      <VisitTracker />
      <CustomCursor />
      <KonamiEgg />

      <AnimatePresence>
        {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          <Navbar />
          <Terminal />

          <AnimatePresence>
            {showGame && <SnakeGame onClose={() => setShowGame(false)} />}
          </AnimatePresence>

          <AnimatePresence>
            {showMusic && <MusicPlayer onClose={() => setShowMusic(false)} />}
          </AnimatePresence>

          <main>{children}</main>
        </>
      )}
    </>
  );
}
