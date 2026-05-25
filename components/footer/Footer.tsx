"use client";
import { useTerminalStore } from "@/store/terminal";

export default function Footer() {
  const { open } = useTerminalStore();
  const year = new Date().getFullYear();

  return (
    <footer
      className="text-center py-10 px-4 font-mono text-xs"
      style={{ color: "#27272a", borderTop: "1px solid #18181b" }}
    >
      <p>
        built with <span style={{ color: "#ef4444" }}>♥</span> by{" "}
        <span style={{ color: "#3f3f46" }}>Anuj Nair</span> · {year}
      </p>
      <p className="mt-1">
        <button
          data-hover
          onClick={open}
          className="transition-colors hover:text-green-400 font-mono"
          style={{ color: "#27272a" }}
        >
          type &apos;help&apos; in the terminal for easter eggs
        </button>
      </p>
    </footer>
  );
}
