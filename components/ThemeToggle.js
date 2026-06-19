"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  // Initialen Zustand erst nach dem Mount aus dem <html>-Element lesen,
  // damit es keinen Hydration-Mismatch gibt (das Theme wird vorher per
  // Inline-Script im Layout gesetzt).
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setReady(true);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* localStorage nicht verfügbar — egal */
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Zu hellem Design wechseln" : "Zu dunklem Design wechseln"}
      title={dark ? "Light Mode" : "Dark Mode"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-brand-blue hover:border-brand-blue/40 dark:border-slate-700 dark:text-slate-300 dark:hover:text-brand-orange transition-colors"
    >
      {/* Vor dem Mount nichts Theme-Abhängiges rendern (kein Mismatch) */}
      {ready ? (dark ? "☀️" : "🌙") : ""}
    </button>
  );
}
