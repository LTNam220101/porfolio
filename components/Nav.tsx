"use client";

import { useEffect, useState } from "react";
import { data } from "@/lib/data";
import { UI } from "@/lib/lang";
import { useSettings } from "@/components/SettingsContext";

export default function Nav() {
  const { lang, T, setLang, theme, setTheme } = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let cur = "hero";
      for (const l of UI.nav.links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= 140) cur = l.id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={"pf-nav" + (scrolled ? " scrolled" : "")}>
      <a className="pf-brand" href="#hero">
        <span className="pf-brand-dot" />
        Nam<span style={{ color: "var(--text-3)" }}>.</span>LT
      </a>

      <div className="pf-navlinks">
        {UI.nav.links.map((l) => (
          <a key={l.id} href={"#" + l.id} className={"pf-navlink" + (active === l.id ? " active" : "")}>
            {T(l.label)}
          </a>
        ))}
      </div>

      <div className="pf-nav-actions">
        {/* <div style={{ display: "flex", gap: 6, marginRight: 4 }}>
          {(Object.entries(ACCENTS) as [keyof typeof ACCENTS, typeof ACCENTS[keyof typeof ACCENTS]][]).map(([key, a]) => (
            <button
              key={key}
              title={a.label}
              onClick={() => setAccent(key)}
              aria-label={"Accent " + a.label}
              style={{
                width: 16, height: 16, borderRadius: "50%", cursor: "pointer",
                background: a.hex, padding: 0,
                border: accent === key ? "2px solid var(--text)" : "2px solid transparent",
                boxShadow: accent === key ? "0 0 10px " + a.hex : "none",
              }}
            />
          ))}
        </div> */}

        <div className="pf-lang-toggle">
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
          <button className={lang === "vi" ? "on" : ""} onClick={() => setLang("vi")}>VN</button>
        </div>

        <button className="pf-icon-btn" title="Theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? "☀" : "☾"}
        </button>

        <a className="pf-cv-btn" href={data.cvUrl} target="_blank" rel="noreferrer">
          {T(UI.nav.viewCV)}
        </a>
      </div>
    </nav>
  );
}
