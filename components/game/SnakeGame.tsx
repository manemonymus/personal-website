"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, RefreshCw, Gamepad2 } from "lucide-react";

const CELL = 16;
const COLS = 20;
const ROWS = 16;
const W = COLS * CELL;
const H = ROWS * CELL;

type Pt = { x: number; y: number };
type Dir = "U" | "D" | "L" | "R";

const rand = () => ({
  x: Math.floor(Math.random() * COLS),
  y: Math.floor(Math.random() * ROWS),
});

export default function SnakeGame({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snake = useRef<Pt[]>([{ x: 10, y: 8 }]);
  const dir = useRef<Dir>("R");
  const nextDir = useRef<Dir>("R");
  const food = useRef<Pt>(rand());
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "dead">("idle");
  const scoreRef = useRef(0);
  const rafRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#09090b";
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.02)";
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= COLS; x++) {
      ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, H); ctx.stroke();
    }
    for (let y = 0; y <= ROWS; y++) {
      ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(W, y * CELL); ctx.stroke();
    }

    // Food
    ctx.fillStyle = "#ef4444";
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#ef4444";
    ctx.beginPath();
    ctx.arc(food.current.x * CELL + CELL / 2, food.current.y * CELL + CELL / 2, CELL / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Snake
    snake.current.forEach((seg, i) => {
      const t = 1 - i / snake.current.length;
      ctx.fillStyle = i === 0 ? "#2563eb" : `rgba(37,99,235,${0.3 + t * 0.5})`;
      if (i === 0) { ctx.shadowBlur = 12; ctx.shadowColor = "#2563eb"; }
      ctx.fillRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2);
      ctx.shadowBlur = 0;
    });
  }, []);

  const step = useCallback(() => {
    dir.current = nextDir.current;
    const head = { ...snake.current[0] };
    if (dir.current === "U") head.y--;
    if (dir.current === "D") head.y++;
    if (dir.current === "L") head.x--;
    if (dir.current === "R") head.x++;

    // Wall or self collision
    if (
      head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS ||
      snake.current.some((s) => s.x === head.x && s.y === head.y)
    ) {
      setPhase("dead");
      clearInterval(rafRef.current);
      return;
    }

    const ate = head.x === food.current.x && head.y === food.current.y;
    snake.current = [head, ...snake.current.slice(0, ate ? undefined : -1)];

    if (ate) {
      scoreRef.current++;
      setScore(scoreRef.current);
      food.current = rand();
    }
    draw();
  }, [draw]);

  const start = useCallback(() => {
    snake.current = [{ x: 10, y: 8 }];
    dir.current = "R";
    nextDir.current = "R";
    food.current = rand();
    scoreRef.current = 0;
    setScore(0);
    setPhase("running");
    draw();
    clearInterval(rafRef.current);
    rafRef.current = setInterval(step, 120);
  }, [draw, step]);

  useEffect(() => {
    draw();
    const keys: Record<string, Dir> = {
      ArrowUp: "U", ArrowDown: "D", ArrowLeft: "L", ArrowRight: "R",
      w: "U", s: "D", a: "L", d: "R",
    };
    const OPPOSITES: Record<Dir, Dir> = { U: "D", D: "U", L: "R", R: "L" };

    const kd = (e: KeyboardEvent) => {
      const d = keys[e.key];
      if (d && d !== OPPOSITES[dir.current]) {
        e.preventDefault();
        nextDir.current = d;
      }
    };
    window.addEventListener("keydown", kd);
    return () => {
      window.removeEventListener("keydown", kd);
      clearInterval(rafRef.current);
    };
  }, [draw]);

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-[200] rounded-2xl overflow-hidden shadow-2xl"
      style={{
        background: "#09090b",
        border: "1px solid #27272a",
        boxShadow: "0 0 40px rgba(37,99,235,0.2)",
      }}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{ borderBottom: "1px solid #18181b" }}
      >
        <div className="flex items-center gap-2">
          <Gamepad2 className="w-4 h-4" style={{ color: "#2563eb" }} />
          <span className="text-xs font-mono" style={{ color: "#a1a1aa" }}>
            snake.exe
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono" style={{ color: "#22c55e" }}>
            score: {score}
          </span>
          <button
            data-hover
            onClick={start}
            className="p-1 rounded transition-colors hover:bg-white/10"
          >
            <RefreshCw className="w-3 h-3" style={{ color: "#71717a" }} />
          </button>
          <button
            data-hover
            onClick={onClose}
            className="p-1 rounded transition-colors hover:bg-white/10"
          >
            <X className="w-3 h-3" style={{ color: "#71717a" }} />
          </button>
        </div>
      </div>

      <div className="relative">
        <canvas ref={canvasRef} width={W} height={H} />

        {/* Overlay for idle / dead */}
        <AnimatePresence>
          {phase !== "running" && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{ background: "rgba(9,9,11,0.85)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {phase === "dead" && (
                <p className="text-red-400 font-mono text-sm mb-3">game over — {score} pts</p>
              )}
              {phase === "idle" && (
                <p className="font-mono text-xs mb-3" style={{ color: "#71717a" }}>
                  use arrow keys / wasd
                </p>
              )}
              <button
                data-hover
                onClick={start}
                className="px-4 py-2 rounded-lg text-sm font-mono transition-all"
                style={{ background: "#2563eb", color: "#fff", boxShadow: "0 0 20px rgba(37,99,235,0.4)" }}
              >
                {phase === "dead" ? "play again" : "start game"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
