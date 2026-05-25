"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal as TerminalIcon } from "lucide-react";
import { useTerminalStore } from "@/store/terminal";
import { useSiteStore } from "@/store/site";
import { processCommand, ASCII_BANNER } from "@/lib/commands";

const COMMANDS = [
  "about","projects","skills","contact","github","game","music",
  "recruiter","clear","cd /secrets","cat thoughts.txt",
  "sudo hire me","rm -rf .imposter-syndrome","konami","help",
];

export default function Terminal() {
  const { isOpen, lines, addLine, clearLines, pushHistory, navigateHistory, close } =
    useTerminalStore();
  const { toggleRecruiterMode, unlockKonami } = useSiteStore();
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  // Show banner on first open
  useEffect(() => {
    if (isOpen && !initialized.current) {
      initialized.current = true;
      addLine({ type: "ascii", text: ASCII_BANNER });
      addLine({
        type: "output",
        text: 'Welcome. Type "help" to see available commands.',
        color: "#22c55e",
      });
    }
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen, addLine]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  // Keyboard: toggle terminal globally
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.key === "`" || (e.metaKey && e.key === "k") || (e.ctrlKey && e.key === "k"))) {
        e.preventDefault();
        useTerminalStore.getState().toggle();
      }
      if (e.key === "Escape") {
        close();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim()) return;
      const cmd = input.trim();

      addLine({ type: "input", text: cmd });
      pushHistory(cmd);
      setInput("");
      setSuggestion("");

      const result = processCommand(cmd);

      if (result.output === "__clear__") {
        clearLines();
        return;
      }

      if (result.output) {
        addLine({ type: "output", text: result.output, color: result.color });
      }

      // Handle side-effects
      if (result.action === "scroll" && result.target) {
        setTimeout(() => {
          document.querySelector(result.target!)?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
      if (result.action === "game") {
        window.dispatchEvent(new CustomEvent("openGame"));
      }
      if (result.action === "music") {
        window.dispatchEvent(new CustomEvent("toggleMusic"));
      }
      if (result.action === "recruiter") {
        toggleRecruiterMode();
      }
      if (result.action === "secret") {
        setTimeout(() => {
          window.location.href = "/secret";
        }, 800);
      }
      if (result.action === "konami") {
        unlockKonami();
        window.dispatchEvent(new CustomEvent("konami"));
      }
    },
    [input, addLine, clearLines, pushHistory, toggleRecruiterMode, unlockKonami]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const h = navigateHistory("up");
      if (h !== null) setInput(h);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const h = navigateHistory("down");
      setInput(h ?? "");
    }
    if (e.key === "Tab") {
      e.preventDefault();
      if (suggestion) setInput(suggestion);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);
    if (val) {
      const match = COMMANDS.find((c) => c.startsWith(val.toLowerCase()) && c !== val.toLowerCase());
      setSuggestion(match ?? "");
    } else {
      setSuggestion("");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100]"
            style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          {/* Terminal window */}
          <motion.div
            className="fixed z-[101] top-1/2 left-1/2 w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl"
            style={{
              transform: "translate(-50%, -50%)",
              border: "1px solid #27272a",
              background: "rgba(9,9,11,0.97)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 0 60px rgba(37,99,235,0.2), 0 30px 60px rgba(0,0,0,0.5)",
            }}
            initial={{ opacity: 0, scale: 0.95, y: "-48%" }}
            animate={{ opacity: 1, scale: 1, y: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, y: "-48%" }}
            transition={{ type: "spring", stiffness: 400, damping: 35 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Title bar */}
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{ borderBottom: "1px solid #18181b", background: "#111113" }}
            >
              <button
                onClick={close}
                className="w-3 h-3 rounded-full flex items-center justify-center group"
                style={{ background: "#ef4444" }}
              >
                <X className="w-2 h-2 opacity-0 group-hover:opacity-100 text-red-900" />
              </button>
              <button
                className="w-3 h-3 rounded-full"
                style={{ background: "#f59e0b" }}
              />
              <button
                className="w-3 h-3 rounded-full"
                style={{ background: "#22c55e" }}
              />
              <div className="flex-1 flex items-center justify-center gap-2">
                <TerminalIcon className="w-3 h-3" style={{ color: "#3f3f46" }} />
                <span className="text-xs font-mono" style={{ color: "#3f3f46" }}>
                  portfolio — bash
                </span>
              </div>
            </div>

            {/* Output */}
            <div
              className="h-80 overflow-y-auto p-4 font-mono text-sm"
              style={{ scrollbarWidth: "thin" }}
            >
              {lines.map((line, i) => (
                <div key={i} className="mb-0.5 whitespace-pre-wrap leading-relaxed">
                  {line.type === "input" && (
                    <span>
                      <span style={{ color: "#22c55e" }}>visitor@portfolio</span>
                      <span style={{ color: "#3f3f46" }}>:</span>
                      <span style={{ color: "#60a5fa" }}>~</span>
                      <span style={{ color: "#3f3f46" }}>$ </span>
                      <span style={{ color: "#fafafa" }}>{line.text}</span>
                    </span>
                  )}
                  {line.type === "output" && (
                    <span style={{ color: line.color ?? "#a1a1aa" }}>{line.text}</span>
                  )}
                  {line.type === "ascii" && (
                    <pre
                      className="text-[6px] leading-tight overflow-x-auto"
                      style={{ color: "#2563eb" }}
                    >
                      {line.text}
                    </pre>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 font-mono text-sm"
              style={{ borderTop: "1px solid #18181b" }}
            >
              <span style={{ color: "#22c55e" }}>visitor@portfolio</span>
              <span style={{ color: "#3f3f46" }}>:</span>
              <span style={{ color: "#60a5fa" }}>~</span>
              <span style={{ color: "#3f3f46" }}>$</span>
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent outline-none caret-blue-500"
                  style={{ color: "#fafafa", caretColor: "#2563eb" }}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                {suggestion && (
                  <span
                    className="absolute left-0 top-0 pointer-events-none select-none"
                    style={{ color: "#3f3f46" }}
                  >
                    {suggestion}
                  </span>
                )}
              </div>
            </form>

            {/* Hint */}
            <div className="px-4 pb-2 font-mono" style={{ color: "#3f3f46", fontSize: 10 }}>
              ↑↓ history · Tab autocomplete · Esc close · ` or Ctrl+K open
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
