"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteStore } from "@/store/site";

const SEQUENCE = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
  "b","a",
];

function Confetti() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9990] overflow-hidden">
      {Array.from({ length: 60 }).map((_, i) => {
        const colors = ["#2563eb","#60a5fa","#a78bfa","#f472b6","#22c55e","#f59e0b"];
        const color = colors[i % colors.length];
        return (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-sm"
            style={{
              background: color,
              left: `${Math.random() * 100}%`,
              top: -8,
            }}
            animate={{
              y: window.innerHeight + 20,
              x: (Math.random() - 0.5) * 200,
              rotate: Math.random() * 720,
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 0.5,
              ease: "easeIn",
            }}
          />
        );
      })}
    </div>
  );
}

export default function KonamiEgg() {
  const { unlockKonami } = useSiteStore();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const keys: string[] = [];

    const handleKonami = () => {
      unlockKonami();
      setShow(true);
      setTimeout(() => setShow(false), 4000);
    };

    window.addEventListener("konami", handleKonami as EventListener);

    const kd = (e: KeyboardEvent) => {
      keys.push(e.key);
      if (keys.length > SEQUENCE.length) keys.shift();
      const prog = SEQUENCE.findIndex((k, i) => keys[keys.length - SEQUENCE.length + i] !== k);
      if (prog === -1 || keys.length >= SEQUENCE.length) {
        if (JSON.stringify(keys) === JSON.stringify(SEQUENCE)) {
          handleKonami();
          keys.length = 0;
        }
      }
    };
    window.addEventListener("keydown", kd);
    return () => {
      window.removeEventListener("keydown", kd);
      window.removeEventListener("konami", handleKonami as EventListener);
    };
  }, [unlockKonami]);

  return (
    <AnimatePresence>
      {show && (
        <>
          <Confetti />
          <motion.div
            className="fixed top-1/2 left-1/2 z-[9991] pointer-events-none"
            style={{ transform: "translate(-50%, -50%)" }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
          >
            <div
              className="glass rounded-2xl p-8 text-center"
              style={{ border: "1px solid rgba(37,99,235,0.5)", boxShadow: "0 0 60px rgba(37,99,235,0.3)" }}
            >
              <div className="text-5xl mb-3">🎮</div>
              <p className="text-xl font-bold mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>
                Konami Code Unlocked!
              </p>
              <p className="text-sm font-mono" style={{ color: "#22c55e" }}>
                +30 lives added. You win.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
