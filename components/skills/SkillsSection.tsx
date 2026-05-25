"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

type SkillNode = {
  id: string;
  label: string;
  icon: string;
  color: string;
  x: number; y: number;
  children?: string[];
  desc: string;
  level: "core" | "advanced" | "learning";
};

const NODES: SkillNode[] = [
  // Core
  { id: "ts", label: "TypeScript", icon: "TS", color: "#3178c6", x: 50, y: 50, children: ["react", "node"], desc: "Strongly typed JavaScript. My primary language.", level: "core" },
  // Front-end
  { id: "react", label: "React", icon: "⚛", color: "#61dafb", x: 25, y: 30, children: ["next", "framer"], desc: "Component-based UI. React + Next.js is my primary stack.", level: "core" },
  { id: "next", label: "Next.js", icon: "▲", color: "#ffffff", x: 10, y: 15, desc: "The React framework. SSR, routing, API routes — this site is built with it.", level: "core" },
  { id: "framer", label: "Framer Motion", icon: "◈", color: "#a855f7", x: 15, y: 45, desc: "My go-to animation library. Powers every transition on this site.", level: "advanced" },
  { id: "tailwind", label: "Tailwind CSS", icon: "🌊", color: "#38bdf8", x: 30, y: 70, children: ["figma"], desc: "Utility-first CSS. Fast to write, easy to maintain.", level: "core" },
  { id: "figma", label: "Figma", icon: "◧", color: "#f24e1e", x: 18, y: 85, desc: "Design before you build. Figma bridges design and code.", level: "advanced" },
  // Back-end
  { id: "node", label: "Node.js", icon: "⬡", color: "#68a063", x: 75, y: 30, children: ["postgres", "redis"], desc: "Server-side JavaScript. APIs, backend logic, tooling.", level: "core" },
  { id: "postgres", label: "PostgreSQL", icon: "🐘", color: "#336791", x: 88, y: 15, desc: "Relational DB of choice. Rock-solid and powerful.", level: "advanced" },
  { id: "redis", label: "Redis", icon: "⚡", color: "#dc382d", x: 90, y: 45, desc: "In-memory data store. Caching, rate-limiting, pub/sub.", level: "advanced" },
  { id: "python", label: "Python", icon: "🐍", color: "#3776ab", x: 72, y: 65, children: ["ml"], desc: "For scripting, automation, and data science coursework.", level: "advanced" },
  { id: "ml", label: "ML / PyTorch", icon: "🧠", color: "#ee4c2c", x: 85, y: 78, desc: "Exploring machine learning. PyTorch for neural networks.", level: "learning" },
  // Systems
  { id: "rust", label: "Rust", icon: "🦀", color: "#ce422b", x: 50, y: 82, desc: "Learning Rust for systems programming. Memory-safe and blazingly fast.", level: "learning" },
  { id: "docker", label: "Docker", icon: "🐳", color: "#2496ed", x: 62, y: 68, desc: "Containerization for consistent dev and prod environments.", level: "advanced" },
];

// Build adjacency for edges
const EDGES: Array<[string, string]> = NODES.flatMap((n) =>
  (n.children ?? []).map((c) => [n.id, c] as [string, string])
);

function getNode(id: string) {
  return NODES.find((n) => n.id === id)!;
}

const LEVEL_COLORS: Record<string, string> = {
  core: "#2563eb",
  advanced: "#a78bfa",
  learning: "#22c55e",
};

export default function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["ts"]));

  const selectedNode = selected ? getNode(selected) : null;

  const toggle = (id: string) => {
    setSelected((prev) => (prev === id ? null : id));
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section id="skills" ref={ref} className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-4 mb-4">
          <h2 className="text-4xl font-bold" style={{ fontFamily: "Archivo, sans-serif" }}>
            Skills
          </h2>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #27272a, transparent)" }} />
        </div>
        <p className="text-sm mb-10" style={{ color: "#3f3f46", fontFamily: "monospace" }}>
          click nodes to explore the tech tree
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* SVG tree */}
          <div className="lg:col-span-2">
            <div
              className="relative w-full rounded-2xl overflow-hidden"
              style={{
                paddingBottom: "65%",
                background: "rgba(9,9,11,0.8)",
                border: "1px solid #18181b",
              }}
            >
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                {/* Edges */}
                {EDGES.map(([from, to]) => {
                  const a = getNode(from);
                  const b = getNode(to);
                  return (
                    <motion.line
                      key={`${from}-${to}`}
                      x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                      stroke={expanded.has(from) && expanded.has(to) ? "#27272a" : "#18181b"}
                      strokeWidth="0.3"
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.5 }}
                    />
                  );
                })}
              </svg>

              {/* Nodes (positioned absolutely) */}
              {NODES.map((node, i) => (
                <motion.button
                  key={node.id}
                  data-hover
                  className="absolute flex items-center justify-center rounded-full text-xs font-bold font-mono transition-all"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: "translate(-50%, -50%)",
                    width: selected === node.id ? 48 : 36,
                    height: selected === node.id ? 48 : 36,
                    background:
                      selected === node.id
                        ? node.color
                        : `${node.color}22`,
                    border: `1.5px solid ${node.color}${selected === node.id ? "ff" : "44"}`,
                    color: selected === node.id ? "#09090b" : node.color,
                    boxShadow: selected === node.id ? `0 0 20px ${node.color}66` : "none",
                    fontSize: 10,
                  }}
                  onClick={() => toggle(node.id)}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.04, type: "spring" }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  title={node.label}
                >
                  {node.icon.length <= 2 ? node.icon : node.label.slice(0, 2)}
                </motion.button>
              ))}
            </div>

            {/* Legend */}
            <div className="flex gap-4 mt-4 justify-center">
              {Object.entries(LEVEL_COLORS).map(([level, color]) => (
                <div key={level} className="flex items-center gap-1.5 text-xs font-mono" style={{ color: "#71717a" }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                  {level}
                </div>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="wait">
              {selectedNode ? (
                <motion.div
                  key={selectedNode.id}
                  className="glass rounded-2xl p-6 flex-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4"
                    style={{ background: `${selectedNode.color}22`, border: `1px solid ${selectedNode.color}44` }}
                  >
                    {selectedNode.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {selectedNode.label}
                  </h3>
                  <span
                    className="inline-block text-xs font-mono px-2 py-0.5 rounded-full mb-3"
                    style={{
                      background: `${LEVEL_COLORS[selectedNode.level]}20`,
                      color: LEVEL_COLORS[selectedNode.level],
                    }}
                  >
                    {selectedNode.level}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: "#a1a1aa" }}>
                    {selectedNode.desc}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  className="glass rounded-2xl p-6 flex-1 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="text-sm text-center font-mono" style={{ color: "#3f3f46" }}>
                    ← click a node to inspect
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Skill list scroll */}
            <div className="glass rounded-2xl p-4 max-h-48 overflow-y-auto">
              <p className="text-xs font-mono mb-3" style={{ color: "#3f3f46" }}>all skills</p>
              <div className="flex flex-wrap gap-2">
                {NODES.map((n) => (
                  <button
                    key={n.id}
                    data-hover
                    onClick={() => toggle(n.id)}
                    className="text-xs px-2.5 py-1 rounded-full font-mono transition-all"
                    style={{
                      background: selected === n.id ? `${n.color}33` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${selected === n.id ? n.color + "66" : "#27272a"}`,
                      color: selected === n.id ? n.color : "#71717a",
                    }}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
