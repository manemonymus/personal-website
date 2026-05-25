import { NextRequest, NextResponse } from "next/server";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

export type VisitLog = {
  id: string;
  timestamp: string;
  ip: string;
  country: string;
  city: string;
  isp: string;
  browser: string;
  os: string;
  device: string;
  referrer: string;
  page: string;
};

const LOG_PATH = join(process.cwd(), "data", "visits.json");

function readLogs(): VisitLog[] {
  try {
    if (!existsSync(LOG_PATH)) return [];
    return JSON.parse(readFileSync(LOG_PATH, "utf-8"));
  } catch {
    return [];
  }
}

function writeLogs(logs: VisitLog[]) {
  try {
    const dir = join(process.cwd(), "data");
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    writeFileSync(LOG_PATH, JSON.stringify(logs.slice(-500), null, 2));
  } catch {}
}

function parseUA(ua: string): { browser: string; os: string; device: string } {
  const browser =
    ua.includes("Chrome") ? "Chrome" :
    ua.includes("Firefox") ? "Firefox" :
    ua.includes("Safari") ? "Safari" :
    ua.includes("Edge") ? "Edge" : "Other";

  const os =
    ua.includes("Windows") ? "Windows" :
    ua.includes("Mac OS") ? "macOS" :
    ua.includes("Linux") ? "Linux" :
    ua.includes("Android") ? "Android" :
    ua.includes("iPhone") || ua.includes("iPad") ? "iOS" : "Other";

  const device =
    ua.includes("Mobile") ? "Mobile" :
    ua.includes("Tablet") ? "Tablet" : "Desktop";

  return { browser, os, device };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      req.headers.get("x-real-ip") ??
      "unknown";
    const ua = req.headers.get("user-agent") ?? "";

    // Skip bots
    if (ua.toLowerCase().includes("bot") || ua.toLowerCase().includes("crawler")) {
      return NextResponse.json({ ok: true });
    }

    // Geo lookup (free, no key needed)
    let country = "Unknown", city = "Unknown", isp = "Unknown";
    try {
      const geo = await fetch(`http://ip-api.com/json/${ip}?fields=country,city,isp`, {
        signal: AbortSignal.timeout(2000),
      }).then((r) => r.json());
      country = geo.country ?? "Unknown";
      city = geo.city ?? "Unknown";
      isp = geo.isp ?? "Unknown";
    } catch {}

    const { browser, os, device } = parseUA(ua);

    const log: VisitLog = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      ip,
      country,
      city,
      isp,
      browser,
      os,
      device,
      referrer: body.referrer ?? req.headers.get("referer") ?? "direct",
      page: body.page ?? "/",
    };

    const logs = readLogs();
    logs.push(log);
    writeLogs(logs);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const key = req.nextUrl.searchParams.get("key");
  if (key !== process.env.ADMIN_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const logs = readLogs();
  return NextResponse.json({ logs: logs.reverse() });
}
