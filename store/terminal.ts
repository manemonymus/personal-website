"use client";
import { create } from "zustand";

export type TerminalLine =
  | { type: "input"; text: string }
  | { type: "output"; text: string; color?: string }
  | { type: "ascii"; text: string };

interface TerminalStore {
  isOpen: boolean;
  lines: TerminalLine[];
  history: string[];
  historyIndex: number;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addLine: (line: TerminalLine) => void;
  clearLines: () => void;
  pushHistory: (cmd: string) => void;
  navigateHistory: (dir: "up" | "down") => string | null;
}

export const useTerminalStore = create<TerminalStore>((set, get) => ({
  isOpen: false,
  lines: [],
  history: [],
  historyIndex: -1,

  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false, historyIndex: -1 }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen, historyIndex: -1 })),

  addLine: (line) => set((s) => ({ lines: [...s.lines, line] })),
  clearLines: () => set({ lines: [] }),

  pushHistory: (cmd) =>
    set((s) => ({
      history: [cmd, ...s.history].slice(0, 50),
      historyIndex: -1,
    })),

  navigateHistory: (dir) => {
    const { history, historyIndex } = get();
    if (!history.length) return null;
    const next =
      dir === "up"
        ? Math.min(historyIndex + 1, history.length - 1)
        : Math.max(historyIndex - 1, -1);
    set({ historyIndex: next });
    return next === -1 ? null : history[next];
  },
}));
