"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ASCII_NAME = `
 ░█████╗░███╗░░██╗██╗░░░██╗░░░░░██╗
 ██╔══██╗████╗░██║██║░░░██║░░░░░██║
 ███████║██╔██╗██║██║░░░██║░░░░░██║
 ██╔══██║██║╚████║██║░░░██║██╗░░██║
 ██║░░██║██║░╚███║╚██████╔╝╚█████╔╝
 ╚═╝░░╚═╝╚═╝░░╚══╝░╚═════╝░░╚════╝░
`;

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "done">("loading");
  const [statusText, setStatusText] = useState("Initializing...");

  const statuses = [
    "Initializing...",
    "Loading modules...",
    "Compiling vibes...",
    "Calibrating cursor...",
    "Spawning easter eggs...",
    "Almost there...",
    "Launching 🚀",
  ];

  useEffect(() => {
    let tick = 0;
    const interval = setInterval(() => {
      tick++;
      const p = Math.min(tick * 7, 100);
      setProgress(p);
      setStatusText(statuses[Math.floor((p / 100) * (statuses.length - 1))]);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setPhase("done"), 400);
        setTimeout(onDone, 1000);
      }
    }, 60);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {phase === "loading" && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#09090b" }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* ASCII name */}
          <motion.pre
            className="text-[8px] sm:text-[10px] leading-tight font-mono text-center mb-10 select-none"
            style={{ color: "#2563eb" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {ASCII_NAME}
          </motion.pre>

          {/* Progress bar */}
          <div className="w-64 sm:w-80">
            <div
              className="h-px w-full mb-2"
              style={{ background: "#27272a" }}
            >
              <motion.div
                className="h-full"
                style={{ background: "linear-gradient(90deg, #2563eb, #60a5fa)", boxShadow: "0 0 8px #2563eb" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.1 }}
              />
            </div>
            <div className="flex justify-between items-center">
              <motion.span
                className="text-xs font-mono"
                style={{ color: "#22c55e" }}
                key={statusText}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                $ {statusText}
              </motion.span>
              <span className="text-xs font-mono" style={{ color: "#3f3f46" }}>
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
