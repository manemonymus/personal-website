"use client";
import { create } from "zustand";

interface SiteStore {
  recruiterMode: boolean;
  konamiUnlocked: boolean;
  toggleRecruiterMode: () => void;
  unlockKonami: () => void;
}

export const useSiteStore = create<SiteStore>((set) => ({
  recruiterMode: false,
  konamiUnlocked: false,
  toggleRecruiterMode: () => set((s) => ({ recruiterMode: !s.recruiterMode })),
  unlockKonami: () => set({ konamiUnlocked: true }),
}));
