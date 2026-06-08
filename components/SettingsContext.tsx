"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Lang, Theme, BilingualString } from "@/lib/types";

export const ACCENTS = {
  cyan:   { hex: "#29D6FF", ink: "#04161C", label: "Cyan" },
  volt:   { hex: "#C2F73F", ink: "#10180A", label: "Volt" },
  violet: { hex: "#9D7BFF", ink: "#0E0A1C", label: "Violet" },
  amber:  { hex: "#FFB23E", ink: "#1C1304", label: "Amber" },
  coral:  { hex: "#FF6A5C", ink: "#1C0805", label: "Coral" },
} as const;

export type AccentKey = keyof typeof ACCENTS;

interface SettingsContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  accent: AccentKey;
  setAccent: (accent: AccentKey) => void;
  T: (obj: string | BilingualString | null | undefined) => string;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [accent, setAccent] = useState<AccentKey>("cyan");

  // Restore saved settings
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("pf-settings") || "{}") as {
        lang?: Lang;
        theme?: Theme;
        accent?: AccentKey;
      };
      if (s.lang) setLang(s.lang);
      if (s.theme) setTheme(s.theme);
      if (s.accent) setAccent(s.accent);
    } catch (_) {}
  }, []);

  // Persist
  useEffect(() => {
    localStorage.setItem("pf-settings", JSON.stringify({ lang, theme, accent }));
  }, [lang, theme, accent]);

  // Apply accent as CSS variables
  useEffect(() => {
    const a = ACCENTS[accent] ?? ACCENTS.cyan;
    document.documentElement.style.setProperty("--accent", a.hex);
    document.documentElement.style.setProperty("--accent-ink", a.ink);
  }, [accent]);

  const T = (obj: string | BilingualString | null | undefined): string =>
    typeof obj === "string" ? obj : obj ? (obj[lang] ?? obj.en) : "";

  return (
    <SettingsContext.Provider value={{ lang, setLang, theme, setTheme, accent, setAccent, T }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within <SettingsProvider>");
  return ctx;
}
