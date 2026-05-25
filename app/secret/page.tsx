"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";

const MESSAGES = [
  "you found the secret page.",
  "most people don't get here.",
  "congratulations. you're curious. i like that.",
  "there's nothing here yet.",
  "but the fact that you're here means something.",
  "keep exploring.",
];

export default function SecretPage() {
  const [shown, setShown] = useState<number[]>([]);

  useEffect(() => {
    MESSAGES.forEach((_, i) => {
      setTimeout(() => setShown((prev) => [...prev, i]), i * 800);
    });
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-8 font-mono"
      style={{ background: "#09090b" }}
    >
      <motion.div
        className="text-center max-w-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="text-6xl mb-10">🔐</div>

        <div className="space-y-4 mb-12">
          {MESSAGES.map((msg, i) => (
            <motion.p
              key={i}
              className="text-sm"
              style={{ color: i === 0 ? "#22c55e" : "#3f3f46" }}
              initial={{ opacity: 0, y: 10 }}
              animate={shown.includes(i) ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              {i === 0 ? "$ " : "  "}{msg}
              {i === MESSAGES.length - 1 && (
                <span className="inline-block w-0.5 h-4 ml-1 bg-green-400 align-middle animate-pulse" />
              )}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: MESSAGES.length * 0.8 + 0.5 }}
        >
          <Link
            href="/"
            className="text-xs font-mono transition-colors hover:text-blue-400"
            style={{ color: "#27272a" }}
          >
            ← back to portfolio
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
