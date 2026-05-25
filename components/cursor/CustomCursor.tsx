"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const cursorRef = useRef({ x: 0, y: 0 });
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hidden, setHidden] = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      setHidden(true);
      return;
    }

    const move = (e: MouseEvent) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
    };

    const checkHover = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const interactive = el.closest(
        "a, button, [data-hover], input, textarea, select, label, [role='button']"
      );
      setHovering(!!interactive);
    };

    const mousedown = () => setClicking(true);
    const mouseup = () => setClicking(false);
    const leave = () => setHidden(true);
    const enter = () => setHidden(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousemove", checkHover);
    window.addEventListener("mousedown", mousedown);
    window.addEventListener("mouseup", mouseup);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    // Lerp the trail ring
    const lerp = () => {
      setTrail((prev) => ({
        x: prev.x + (cursorRef.current.x - prev.x) * 0.12,
        y: prev.y + (cursorRef.current.y - prev.y) * 0.12,
      }));
      rafRef.current = requestAnimationFrame(lerp);
    };
    rafRef.current = requestAnimationFrame(lerp);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousemove", checkHover);
      window.removeEventListener("mousedown", mousedown);
      window.removeEventListener("mouseup", mouseup);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        animate={{
          x: pos.x - 4,
          y: pos.y - 4,
          scale: clicking ? 0.5 : 1,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 2000, damping: 80, mass: 0.1 }}
        style={{ width: 8, height: 8, background: "#2563eb" }}
      />

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border-2"
        animate={{
          x: trail.x - (hovering ? 22 : 16),
          y: trail.y - (hovering ? 22 : 16),
          width: hovering ? 44 : 32,
          height: hovering ? 44 : 32,
          borderColor: hovering ? "#60a5fa" : "#2563eb",
          opacity: clicking ? 0.5 : 0.8,
          backgroundColor: hovering ? "rgba(37,99,235,0.1)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
    </>
  );
}
