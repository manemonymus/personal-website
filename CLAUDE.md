# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server (localhost:3000)
npm run build    # production build — must pass before deploy
npm run lint     # ESLint check
npm run start    # start production server after build
```

## Stack

- **Next.js 15** (App Router, no src/ directory)
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** — configured via `@theme` in `app/globals.css`, no `tailwind.config.js`
- **Framer Motion 12** — animations, layout transitions, scroll-driven effects
- **Zustand 5** — two stores: `store/terminal.ts` and `store/site.ts`
- **next-themes** — dark/light via `class` attribute on `<html>`
- **@vercel/analytics** — page view analytics (Vercel dashboard)

## Architecture

### Rendering split
All interactive features are Client Components. The root `app/page.tsx` is a Server Component that imports `ClientShell` — a `"use client"` wrapper that owns the loading screen, custom cursor, terminal, game, music player, and easter eggs. Sections below are server-rendered and hydrated on scroll.

### Global state
- `store/terminal.ts` — terminal open/close, line history, command history, navigation
- `store/site.ts` — recruiter mode toggle, konami unlock flag

### Terminal commands
All commands are defined in `lib/commands.ts` — the `processCommand()` function maps raw strings to `CommandResult` objects. Side effects (scroll, open game, toggle music, navigate to /secret) are dispatched via `window.dispatchEvent(new CustomEvent(...))` or direct DOM calls in `Terminal.tsx`.

### Visitor tracking
- `app/api/track/route.ts` — POST logs visits to `data/visits.json` (max 500 entries). Geo lookup via `ip-api.com` (free, no key). Requires `ADMIN_KEY` env var to GET.
- `app/admin/page.tsx` — password-protected dashboard at `/admin`, shows visit logs, country/browser/referrer breakdowns.
- GitHub stats live at `app/api/github/route.ts` — ISR revalidation every 1 hour for user `manemonymus`.

### Special routes
- `/secret` — hidden page accessible via terminal command `cd /secrets`
- `/admin` — visitor analytics dashboard, password-protected
- `/api/github` — cached GitHub stats (no auth for public repos, add `GITHUB_TOKEN` to raise rate limits)
- `/api/track` — POST to log visit, GET with `?key=ADMIN_KEY` to retrieve logs

## Environment variables

```
# .env.local
ADMIN_KEY=your-secret-password          # required for /admin
GITHUB_TOKEN=ghp_...                    # optional, raises GitHub API rate limit
```

## Customizing content

- **Personal info / bio / facts**: `components/about/AboutSection.tsx`
- **Projects**: `components/projects/ProjectsSection.tsx` — edit the `PROJECTS` array
- **Skills tree**: `components/skills/SkillsSection.tsx` — edit the `NODES` array (x/y are % positions on the SVG canvas)
- **Terminal commands**: `lib/commands.ts` — add cases to `processCommand()`
- **Typewriter phrases**: `components/hero/TypeWriter.tsx` — edit the `PHRASES` array
- **GitHub username**: hardcoded as `manemonymus` in `app/api/github/route.ts` and `components/hero/HeroSection.tsx`

## Interactive features

| Feature | Trigger | Component |
|---|---|---|
| Terminal | `` ` `` or Ctrl+K | `components/terminal/Terminal.tsx` |
| Custom cursor | Always on (desktop) | `components/cursor/CustomCursor.tsx` |
| Magnetic buttons | Hover | `components/ui/MagneticButton.tsx` |
| Snake game | Terminal: `game` or `window.dispatchEvent(new CustomEvent("openGame"))` | `components/game/SnakeGame.tsx` |
| Music player | Terminal: `music` or `window.dispatchEvent(new CustomEvent("toggleMusic"))` | `components/music/MusicPlayer.tsx` |
| Konami code | ↑↑↓↓←→←→BA or terminal: `konami` | `components/easter-eggs/KonamiEgg.tsx` |
| Loading screen | First page load | `components/loading/LoadingScreen.tsx` |
| Recruiter mode | Navbar briefcase icon or terminal: `recruiter` | `store/site.ts` |
| Secret page | Terminal: `cd /secrets` | `app/secret/page.tsx` |

## Deployment (Vercel)

1. Push to GitHub
2. Import repo in Vercel
3. Set env vars: `ADMIN_KEY`, optionally `GITHUB_TOKEN`
4. Deploy — the GitHub API route has ISR built in

> Note: The visitor tracking (`data/visits.json`) uses the filesystem, which works in dev but is ephemeral on Vercel serverless. For persistent tracking in production, replace with Vercel Postgres, Upstash Redis, or Supabase. The admin dashboard will still work for reads during the same lambda warm period.
