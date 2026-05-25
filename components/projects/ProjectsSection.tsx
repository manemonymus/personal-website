"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { ExternalLink, Github, Star } from "lucide-react";

type Project = {
  title: string;
  desc: string;
  tech: string[];
  color: string;
  github?: string;
  live?: string;
  featured?: boolean;
  emoji: string;
};

const PROJECTS: Project[] = [
  {
    title: "Project Alpha",
    emoji: "🚀",
    desc: "A full-stack web app built with Next.js and PostgreSQL. Features real-time updates, authentication, and a slick dashboard.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    color: "#2563eb",
    github: "https://github.com/manemonymus",
    live: "#",
    featured: true,
  },
  {
    title: "CLI Tool",
    emoji: "⚡",
    desc: "A developer productivity tool built in Rust. Speeds up common workflow tasks with a clean terminal UI.",
    tech: ["Rust", "CLI", "Linux"],
    color: "#ce422b",
    github: "https://github.com/manemonymus",
  },
  {
    title: "ML Classifier",
    emoji: "🧠",
    desc: "A neural network trained on custom data using PyTorch. Achieved 94% accuracy on test set.",
    tech: ["Python", "PyTorch", "Scikit-learn"],
    color: "#ee4c2c",
    github: "https://github.com/manemonymus",
  },
  {
    title: "Open Source Contrib",
    emoji: "◈",
    desc: "Contributed features and bug fixes to several open source projects. PRs merged into production.",
    tech: ["TypeScript", "React", "OSS"],
    color: "#a78bfa",
    github: "https://github.com/manemonymus",
  },
  {
    title: "API Service",
    emoji: "🔌",
    desc: "REST API with rate limiting, caching, and a clean developer SDK. Handles 10k+ requests/day.",
    tech: ["Node.js", "Redis", "Docker"],
    color: "#22c55e",
    github: "https://github.com/manemonymus",
    live: "#",
  },
  {
    title: "This Website",
    emoji: "✨",
    desc: "The portfolio you're looking at right now. Built with every cool thing I could think of.",
    tech: ["Next.js", "Framer Motion", "TypeScript", "Canvas"],
    color: "#f472b6",
    github: "https://github.com/manemonymus",
    live: "#",
    featured: true,
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
    >
      <Tilt
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
        glareEnable
        glareMaxOpacity={0.08}
        glareColor={project.color}
        glarePosition="all"
        glareBorderRadius="16px"
        scale={1.02}
        transitionSpeed={400}
      >
        <div
          data-hover
          className="glass rounded-2xl p-6 h-full flex flex-col relative overflow-hidden"
          style={{
            border: `1px solid ${project.color}22`,
            background: `linear-gradient(135deg, rgba(9,9,11,0.95) 0%, ${project.color}08 100%)`,
          }}
        >
          {project.featured && (
            <div
              className="absolute top-3 right-3 flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded-full"
              style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}40` }}
            >
              <Star className="w-2.5 h-2.5" />
              featured
            </div>
          )}

          {/* Color bar */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
          />

          <div className="text-3xl mb-3">{project.emoji}</div>
          <h3
            className="text-lg font-bold mb-2"
            style={{ fontFamily: "Archivo, sans-serif" }}
          >
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "#71717a" }}>
            {project.desc}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded-full font-mono"
                style={{ background: "rgba(255,255,255,0.04)", color: "#a1a1aa", border: "1px solid #27272a" }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="flex items-center gap-1.5 text-xs font-mono transition-colors hover:opacity-80"
                style={{ color: "#a1a1aa" }}
                aria-label="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                style={{ color: project.color }}
                aria-label="Live demo"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live
              </a>
            )}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl font-bold" style={{ fontFamily: "Archivo, sans-serif" }}>
            Projects
          </h2>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #27272a, transparent)" }} />
          <a
            href="https://github.com/manemonymus"
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            className="text-xs font-mono flex items-center gap-1.5 transition-opacity hover:opacity-70"
            style={{ color: "#3f3f46" }}
          >
            <Github className="w-3.5 h-3.5" />
            all repos
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
