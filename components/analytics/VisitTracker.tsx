"use client";
import { useEffect } from "react";

export default function VisitTracker() {
  useEffect(() => {
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        referrer: document.referrer || "direct",
        page: window.location.pathname,
      }),
    }).catch(() => {});
  }, []);

  return null;
}
