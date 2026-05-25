export const ASCII_BANNER = `
 ██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗
 ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
 ██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
 ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
 ██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
 ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝
`;

export const HELP_TEXT = `
Available commands:
  about          → who I am
  projects       → things I've built
  skills         → my tech stack
  contact        → reach me
  github         → my GitHub stats
  game           → launch the mini game
  music          → toggle music player
  recruiter      → toggle recruiter mode
  clear          → clear terminal
  cd /secrets    → you probably shouldn't...
  cat thoughts.txt
  sudo hire me
  rm -rf .imposter-syndrome
  konami         → you know what to do
  help           → show this menu
`.trim();

export type CommandResult = {
  output: string;
  color?: string;
  action?: "scroll" | "open" | "game" | "music" | "konami" | "recruiter" | "secret";
  target?: string;
};

export function processCommand(
  raw: string
): CommandResult {
  const cmd = raw.trim().toLowerCase();

  switch (true) {
    case cmd === "help":
      return { output: HELP_TEXT, color: "#22c55e" };

    case cmd === "about":
      return {
        output: "→ Scrolling to About...",
        color: "#60a5fa",
        action: "scroll",
        target: "#about",
      };

    case cmd === "projects":
      return {
        output: "→ Loading projects...",
        color: "#60a5fa",
        action: "scroll",
        target: "#projects",
      };

    case cmd === "skills":
      return {
        output: "→ Expanding skills tree...",
        color: "#60a5fa",
        action: "scroll",
        target: "#skills",
      };

    case cmd === "contact":
      return {
        output: "→ Opening contact section...",
        color: "#60a5fa",
        action: "scroll",
        target: "#contact",
      };

    case cmd === "github":
      return {
        output: "→ Fetching GitHub stats...",
        color: "#60a5fa",
        action: "scroll",
        target: "#github",
      };

    case cmd === "game":
      return {
        output: "→ Launching Snake... use arrow keys.",
        color: "#a78bfa",
        action: "game",
      };

    case cmd === "music":
      return {
        output: "♪ Toggling music player...",
        color: "#f472b6",
        action: "music",
      };

    case cmd === "recruiter":
      return {
        output: "→ Toggling recruiter mode...",
        color: "#fb923c",
        action: "recruiter",
      };

    case cmd === "clear":
      return { output: "__clear__" };

    case cmd === "cd /secrets" || cmd === "cd /secret":
      return {
        output: "ACCESS GRANTED. Redirecting to /secret...",
        color: "#ef4444",
        action: "secret",
      };

    case cmd === "cat thoughts.txt":
      return {
        output: [
          "// thoughts.txt — last updated: now",
          "",
          "I believe the best code tells a story.",
          "I'm obsessed with the intersection of design and engineering.",
          "CS sophomore at Purdue — still figuring things out,",
          "but shipping projects every step of the way.",
          "",
          "Current hyperfixation: making things feel alive.",
          "Current coffee order: oat milk latte, no sugar.",
          "Current vibe: building in public, learning in public.",
          "",
          "If you're reading this: hi. You found the secret file.",
        ].join("\n"),
        color: "#a1a1aa",
      };

    case cmd === "sudo hire me":
      return {
        output: [
          "[sudo] password for recruiter: ••••••••",
          "Verifying credentials...",
          "✓ Passion: confirmed",
          "✓ Skills: confirmed",
          "✓ Ships code: confirmed",
          "✓ Vibe: immaculate",
          "",
          "sudo: hire granted. Please check /contact.",
        ].join("\n"),
        color: "#22c55e",
      };

    case cmd === "rm -rf .imposter-syndrome":
      return {
        output: [
          "rm: removing .imposter-syndrome...",
          "Deleted: self-doubt.exe",
          "Deleted: comparison-to-others.dll",
          "Deleted: 'am-i-good-enough.bat'",
          "",
          "Process complete. You are enough. Ship it.",
        ].join("\n"),
        color: "#22c55e",
      };

    case cmd === "konami":
      return {
        output: "↑ ↑ ↓ ↓ ← → ← → B A ... try the actual keys 👀",
        color: "#a78bfa",
        action: "konami",
      };

    case cmd === "" || cmd === " ":
      return { output: "" };

    default:
      return {
        output: `command not found: ${raw}. Type 'help' for available commands.`,
        color: "#ef4444",
      };
  }
}
