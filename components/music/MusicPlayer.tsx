"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music2, Pause, Play, Volume2, VolumeX, X } from "lucide-react";

// Using a free ambient/lofi track from GitHub
const TRACKS = [
  { title: "lo-fi study", src: "https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3" },
  { title: "chill beats", src: "https://cdn.pixabay.com/audio/2022/08/02/audio_884fe92c21.mp3" },
];

export default function MusicPlayer({ onClose }: { onClose: () => void }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [muted, setMuted] = useState(false);
  const [bars, setBars] = useState<number[]>(Array.from({ length: 12 }, () => 4));
  const animRef = useRef<number>(0);

  useEffect(() => {
    const audio = new Audio(TRACKS[trackIdx].src);
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, [trackIdx]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [playing]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  // Fake visualizer animation
  useEffect(() => {
    if (!playing) return;
    const animate = () => {
      setBars(Array.from({ length: 12 }, () => Math.random() * 20 + 2));
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [playing]);

  return (
    <motion.div
      className="fixed bottom-6 left-6 z-[200] rounded-2xl overflow-hidden"
      style={{
        background: "rgba(9,9,11,0.95)",
        border: "1px solid #27272a",
        backdropFilter: "blur(20px)",
        boxShadow: "0 0 40px rgba(244,114,182,0.15)",
        width: 220,
      }}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-3 py-2"
        style={{ borderBottom: "1px solid #18181b" }}
      >
        <div className="flex items-center gap-1.5">
          <Music2 className="w-3.5 h-3.5" style={{ color: "#f472b6" }} />
          <span className="text-xs font-mono" style={{ color: "#a1a1aa" }}>
            music.player
          </span>
        </div>
        <button data-hover onClick={onClose} className="p-0.5 rounded hover:bg-white/10">
          <X className="w-3 h-3" style={{ color: "#71717a" }} />
        </button>
      </div>

      <div className="p-4">
        {/* Track name */}
        <p className="text-xs font-mono mb-3" style={{ color: "#f472b6" }}>
          ♪ {TRACKS[trackIdx].title}
        </p>

        {/* Visualizer */}
        <div className="flex items-end gap-0.5 h-8 mb-4">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-full"
              style={{
                background: playing ? `rgba(244,114,182,${0.3 + (i % 3) * 0.2})` : "#27272a",
              }}
              animate={{ height: playing ? `${h}px` : "4px" }}
              transition={{ duration: 0.1 }}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <button
            data-hover
            onClick={() => setMuted((m) => !m)}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            {muted ? (
              <VolumeX className="w-3.5 h-3.5" style={{ color: "#71717a" }} />
            ) : (
              <Volume2 className="w-3.5 h-3.5" style={{ color: "#a1a1aa" }} />
            )}
          </button>

          <button
            data-hover
            onClick={() => setPlaying((p) => !p)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
            style={{
              background: "#f472b6",
              boxShadow: playing ? "0 0 16px rgba(244,114,182,0.5)" : "none",
            }}
          >
            {playing ? (
              <Pause className="w-3.5 h-3.5 text-white" />
            ) : (
              <Play className="w-3.5 h-3.5 text-white ml-0.5" />
            )}
          </button>

          <button
            data-hover
            onClick={() => setTrackIdx((i) => (i + 1) % TRACKS.length)}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-xs font-mono"
            style={{ color: "#71717a" }}
            title="Next track"
          >
            next
          </button>
        </div>
      </div>
    </motion.div>
  );
}
