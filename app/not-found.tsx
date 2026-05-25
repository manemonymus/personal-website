"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const GLITCH_CHARS = "!@#$%^&*ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function GlitchText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState(text);

  const glitch = () => {
    let count = 0;
    const interval = setInterval(() => {
      setDisplayed(
        text
          .split("")
          .map((char, i) =>
            i < count ? char : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
          )
          .join("")
      );
      count++;
      if (count > text.length) {
        clearInterval(interval);
        setDisplayed(text);
      }
    }, 40);
  };

  return (
    <span
      onMouseEnter={glitch}
      style={{ fontFamily: "monospace", cursor: "default", display: "inline-block" }}
    >
      {displayed}
    </span>
  );
}

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-8"
      style={{ background: "#09090b", color: "#fafafa" }}
    >
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1
          className="text-[8rem] font-bold leading-none mb-4"
          style={{ fontFamily: "Archivo, sans-serif", color: "#18181b" }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <GlitchText text="404" />
        </motion.h1>

        <p className="text-xl font-semibold mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
          You&apos;re lost.
        </p>
        <p className="text-sm mb-8 font-mono" style={{ color: "#71717a" }}>
          This page doesn&apos;t exist. Or maybe it does and you just can&apos;t see it.
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl text-sm font-mono transition-all"
            style={{ background: "#2563eb", color: "#fff", boxShadow: "0 0 20px rgba(37,99,235,0.3)" }}
          >
            Go home
          </Link>
          <Link
            href="/secret"
            className="px-5 py-2.5 rounded-xl text-sm font-mono transition-all glass"
            style={{ color: "#71717a" }}
          >
            explore /secret
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
