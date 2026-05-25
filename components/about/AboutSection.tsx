"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Code2, Rocket, Coffee } from "lucide-react";

const TIMELINE = [
  {
    year: "2023",
    icon: GraduationCap,
    title: "Started at Purdue",
    desc: "Enrolled in Computer Science at Purdue University, West Lafayette. Immediately started building side projects.",
    color: "#cfb991",
  },
  {
    year: "2024",
    icon: Code2,
    title: "First real projects",
    desc: "Shipped multiple full-stack web apps. Discovered my love for developer experience and interactive UIs.",
    color: "#2563eb",
  },
  {
    year: "2025",
    icon: Rocket,
    title: "Going deeper",
    desc: "Diving into systems programming, distributed systems, and making websites that feel like experiences.",
    color: "#a78bfa",
  },
  {
    year: "Now",
    icon: Coffee,
    title: "Building in public",
    desc: "Open to internship opportunities. Currently obsessed with crafting UX that makes people say 'whoa.'",
    color: "#22c55e",
  },
];

const FACTS = [
  { label: "Major", value: "Computer Science" },
  { label: "University", value: "Purdue (Go Boilers!)" },
  { label: "Year", value: "Sophomore" },
  { label: "Location", value: "West Lafayette, IN" },
  { label: "Focus", value: "Full-Stack & Systems" },
  { label: "Coffee/day", value: "2 (minimum)" },
];

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="flex items-center gap-4 mb-16">
          <h2
            className="text-4xl font-bold"
            style={{ fontFamily: "Archivo, sans-serif" }}
          >
            About
          </h2>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #27272a, transparent)" }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: bio + facts */}
          <div>
            <motion.p
              className="text-lg leading-relaxed mb-6"
              style={{ color: "#a1a1aa" }}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              I&apos;m Anuj — a CS sophomore at Purdue who gets unreasonably excited about
              building things that feel{" "}
              <span style={{ color: "#fafafa" }}>alive</span>. I care deeply about the
              intersection of engineering and design.
            </motion.p>
            <motion.p
              className="text-lg leading-relaxed mb-10"
              style={{ color: "#a1a1aa" }}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              When I&apos;m not writing code, I&apos;m probably reading about programming
              language theory, obsessing over typography, or losing at competitive Smash Bros.
            </motion.p>

            {/* Facts grid */}
            <motion.div
              className="grid grid-cols-2 gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {FACTS.map(({ label, value }) => (
                <div
                  key={label}
                  className="glass rounded-xl p-4"
                >
                  <p className="text-xs font-mono mb-1" style={{ color: "#3f3f46" }}>
                    {label}
                  </p>
                  <p className="text-sm font-medium" style={{ color: "#fafafa" }}>
                    {value}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: timeline */}
          <div className="relative">
            <div
              className="absolute left-6 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(180deg, #2563eb, transparent)" }}
            />
            <div className="space-y-8 pl-16">
              {TIMELINE.map(({ year, icon: Icon, title, desc, color }, i) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                  className="relative"
                >
                  {/* Dot */}
                  <div
                    className="absolute -left-[44px] w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: `${color}20`, border: `1px solid ${color}40` }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>

                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono" style={{ color }}>
                        {year}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-1 text-sm" style={{ fontFamily: "Archivo, sans-serif" }}>
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#71717a" }}>
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
