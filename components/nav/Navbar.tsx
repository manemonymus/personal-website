"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Terminal, Briefcase } from "lucide-react";
import { useTheme } from "next-themes";
import { useTerminalStore } from "@/store/terminal";
import { useSiteStore } from "@/store/site";
import MagneticButton from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { toggle } = useTerminalStore();
  const { recruiterMode, toggleRecruiterMode } = useSiteStore();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      className="fixed top-4 left-1/2 z-50"
      style={{ transform: "translateX(-50%)" }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
    >
      <div
        className="glass flex items-center gap-1 px-3 py-2 rounded-full"
        style={{
          boxShadow: scrolled
            ? "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(37,99,235,0.2)"
            : "0 4px 16px rgba(0,0,0,0.2)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        {/* Logo */}
        <MagneticButton strength={15}>
          <a
            href="#hero"
            className="px-3 py-1.5 rounded-full font-mono text-sm font-bold transition-colors"
            style={{ color: "#2563eb" }}
          >
            AN
          </a>
        </MagneticButton>

        <div className="w-px h-4 mx-1" style={{ background: "rgba(255,255,255,0.1)" }} />

        {/* Nav links */}
        {!recruiterMode && NAV_LINKS.map((link) => (
          <MagneticButton key={link.href} strength={10}>
            <a
              href={link.href}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:bg-white/10 dark:hover:bg-white/10"
              style={{ color: "var(--color-text-muted, #a1a1aa)" }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {link.label}
            </a>
          </MagneticButton>
        ))}

        <div className="w-px h-4 mx-1" style={{ background: "rgba(255,255,255,0.1)" }} />

        {/* Terminal trigger */}
        <MagneticButton strength={15}>
          <button
            onClick={toggle}
            data-hover
            className="p-2 rounded-full transition-all hover:bg-white/10"
            title="Open terminal (`)"
            aria-label="Open terminal"
          >
            <Terminal className="w-3.5 h-3.5" style={{ color: "#22c55e" }} />
          </button>
        </MagneticButton>

        {/* Recruiter mode */}
        <MagneticButton strength={15}>
          <button
            onClick={toggleRecruiterMode}
            data-hover
            className="p-2 rounded-full transition-all hover:bg-white/10"
            title="Recruiter mode"
            aria-label="Toggle recruiter mode"
            style={{ color: recruiterMode ? "#fb923c" : "#a1a1aa" }}
          >
            <Briefcase className="w-3.5 h-3.5" />
          </button>
        </MagneticButton>

        {/* Theme toggle */}
        {mounted && (
          <MagneticButton strength={15}>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              data-hover
              className="p-2 rounded-full transition-all hover:bg-white/10"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {theme === "dark" ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-3.5 h-3.5" style={{ color: "#fbbf24" }} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-3.5 h-3.5" style={{ color: "#818cf8" }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </MagneticButton>
        )}
      </div>

      {/* Recruiter mode badge */}
      <AnimatePresence>
        {recruiterMode && (
          <motion.div
            className="mt-2 flex justify-center"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <span
              className="text-xs font-mono px-3 py-1 rounded-full"
              style={{ background: "rgba(251,146,60,0.15)", color: "#fb923c", border: "1px solid rgba(251,146,60,0.3)" }}
            >
              RECRUITER MODE
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
