"use client";
import { useState } from "react";
import type { VisitLog } from "@/app/api/track/route";

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [authed, setAuthed] = useState(false);
  const [logs, setLogs] = useState<VisitLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchLogs = async (k: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/track?key=${encodeURIComponent(k)}`);
      if (!res.ok) { setError("Wrong key."); setAuthed(false); return; }
      const data = await res.json();
      setLogs(data.logs);
      setAuthed(true);
    } catch {
      setError("Failed to fetch.");
    } finally {
      setLoading(false);
    }
  };

  const countBy = <T extends string>(arr: VisitLog[], fn: (l: VisitLog) => T) => {
    const map: Record<string, number> = {};
    arr.forEach((l) => { const v = fn(l); map[v] = (map[v] ?? 0) + 1; });
    return Object.entries(map).sort(([, a], [, b]) => b - a);
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#09090b" }}>
        <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 16, padding: 32, width: 360 }}>
          <h1 style={{ fontFamily: "Archivo, sans-serif", color: "#fafafa", marginBottom: 8, fontSize: 20 }}>
            Admin Dashboard
          </h1>
          <p style={{ color: "#71717a", fontSize: 12, fontFamily: "monospace", marginBottom: 20 }}>
            Set ADMIN_KEY in your .env.local
          </p>
          <input
            type="password"
            placeholder="Enter admin key"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchLogs(key)}
            style={{
              width: "100%", background: "#09090b", border: "1px solid #3f3f46",
              borderRadius: 8, padding: "10px 14px", color: "#fafafa",
              fontFamily: "monospace", outline: "none", marginBottom: 12
            }}
          />
          {error && <p style={{ color: "#ef4444", fontSize: 12, marginBottom: 8 }}>{error}</p>}
          <button
            onClick={() => fetchLogs(key)}
            disabled={loading}
            style={{
              width: "100%", background: "#2563eb", color: "#fff",
              border: "none", borderRadius: 8, padding: "10px 0",
              fontFamily: "monospace", cursor: "pointer"
            }}
          >
            {loading ? "Loading..." : "Access"}
          </button>
        </div>
      </div>
    );
  }

  const today = logs.filter((l) => {
    const d = new Date(l.timestamp);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  });

  return (
    <div style={{ minHeight: "100vh", background: "#09090b", color: "#fafafa", padding: "32px 24px", fontFamily: "monospace" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <h1 style={{ fontFamily: "Archivo, sans-serif", fontSize: 24 }}>Visitor Analytics</h1>
          <button onClick={() => fetchLogs(key)} style={{ background: "#27272a", color: "#a1a1aa", border: "none", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontFamily: "monospace" }}>
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 32 }}>
          {[
            { label: "Total Visits", value: logs.length },
            { label: "Today", value: today.length },
            { label: "Countries", value: new Set(logs.map((l) => l.country)).size },
            { label: "Unique IPs", value: new Set(logs.map((l) => l.ip)).size },
          ].map(({ label, value }) => (
            <div key={label} style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 28, fontFamily: "Archivo, sans-serif", marginBottom: 4 }}>{value}</div>
              <div style={{ color: "#71717a", fontSize: 12 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 32 }}>
          {[
            { title: "Top Countries", data: countBy(logs, (l) => l.country).slice(0, 6) },
            { title: "Browsers", data: countBy(logs, (l) => l.browser).slice(0, 6) },
            { title: "Referrers", data: countBy(logs, (l) => l.referrer).slice(0, 6) },
          ].map(({ title, data }) => (
            <div key={title} style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 12, padding: 20 }}>
              <h3 style={{ fontSize: 12, color: "#3f3f46", marginBottom: 12 }}>{title}</h3>
              {data.map(([name, count]) => (
                <div key={name} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                  <span style={{ color: "#a1a1aa", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "70%" }}>{name}</span>
                  <span style={{ color: "#2563eb" }}>{count}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Recent visits table */}
        <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #27272a", fontSize: 12, color: "#3f3f46" }}>
            Recent Visits (newest first)
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ color: "#3f3f46" }}>
                  {["Time","IP","Location","Browser","OS","Device","Referrer"].map((h) => (
                    <th key={h} style={{ padding: "10px 16px", textAlign: "left", borderBottom: "1px solid #27272a", fontWeight: "normal" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {logs.slice(0, 50).map((l) => (
                  <tr key={l.id} style={{ borderBottom: "1px solid #18181b" }}>
                    <td style={{ padding: "10px 16px", color: "#71717a" }}>
                      {new Date(l.timestamp).toLocaleString()}
                    </td>
                    <td style={{ padding: "10px 16px", color: "#a1a1aa" }}>{l.ip}</td>
                    <td style={{ padding: "10px 16px", color: "#a1a1aa" }}>{l.city}, {l.country}</td>
                    <td style={{ padding: "10px 16px", color: "#a1a1aa" }}>{l.browser}</td>
                    <td style={{ padding: "10px 16px", color: "#a1a1aa" }}>{l.os}</td>
                    <td style={{ padding: "10px 16px", color: "#a1a1aa" }}>{l.device}</td>
                    <td style={{ padding: "10px 16px", color: "#71717a", maxWidth: 150, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {l.referrer}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
