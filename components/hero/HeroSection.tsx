"use client";
import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import TypeWriter from "./TypeWriter";
import MagneticButton from "@/components/ui/MagneticButton";

const ParticleCanvas = dynamic(() => import("./ParticleCanvas"), { ssr: false });

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 20 } },
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Spotlight effect
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <ParticleCanvas />

      {/* Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(37,99,235,0.07), transparent 40%)`,
        }}
      />

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item}>
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono mb-8"
            style={{
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(37,99,235,0.3)",
              color: "#60a5fa",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"
              style={{ boxShadow: "0 0 6px #22c55e" }}
            />
            Available for internships · Summer 2025
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-5xl sm:text-7xl font-bold tracking-tight mb-4"
          style={{ fontFamily: "Archivo, sans-serif" }}
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text text-glow">Anuj</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-2xl sm:text-3xl font-medium mb-8"
          style={{ color: "#a1a1aa" }}
        >
          I&apos;m <TypeWriter />
        </motion.p>

        <motion.p
          variants={item}
          className="text-base sm:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ color: "#71717a" }}
        >
          CS sophomore at <span style={{ color: "#cfb991" }}>Purdue University</span>.
          I build things for the web with a focus on experience, performance, and craft.
        </motion.p>

        <motion.div variants={item} className="flex items-center justify-center gap-4 flex-wrap">
          <MagneticButton>
            <a
              href="#projects"
              data-hover
              className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all"
              style={{
                background: "#2563eb",
                color: "#fff",
                boxShadow: "0 0 20px rgba(37,99,235,0.4)",
              }}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Projects
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="/resume.pdf"
              target="_blank"
              data-hover
              className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm glass transition-all"
              style={{ color: "#fafafa" }}
            >
              Resume
            </a>
          </MagneticButton>

          {[
            { href: "https://github.com/manemonymus", Icon: Github, label: "GitHub" },
            { href: "https://linkedin.com/in/anujnair", Icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:nair@purdue.edu", Icon: Mail, label: "Email" },
          ].map(({ href, Icon, label }) => (
            <MagneticButton key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                data-hover
                className="p-3 rounded-full glass transition-all hover:scale-110"
                style={{ color: "#a1a1aa" }}
              >
                <Icon className="w-4 h-4" />
              </a>
            </MagneticButton>
          ))}
        </motion.div>

        {/* Terminal hint */}
        <motion.p
          variants={item}
          className="mt-12 text-xs font-mono"
          style={{ color: "#3f3f46" }}
        >
          press <kbd
            className="px-1.5 py-0.5 rounded text-xs font-mono"
            style={{ background: "#18181b", border: "1px solid #27272a", color: "#22c55e" }}
          >`</kbd>{" "}
          to open terminal
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-5 h-5" style={{ color: "#3f3f46" }} />
      </motion.div>
    </section>
  );
}
