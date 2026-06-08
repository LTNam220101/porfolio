"use client";

import { useEffect, useState } from "react";
import { data } from "@/lib/data";
import { useSettings, ACCENTS } from "@/components/SettingsContext";

const LINKS = [
  { id: "hero",       en: "Home",       vi: "Trang chủ" },
  { id: "highlight",  en: "Highlights", vi: "Nổi bật" },
  { id: "about",      en: "About",      vi: "Giới thiệu" },
  { id: "projects",   en: "Projects",   vi: "Dự án" },
  { id: "experience", en: "Experience", vi: "Kinh nghiệm" },
  { id: "contact",    en: "Contact",    vi: "Liên hệ" },
] as const;

export default function Nav() {
  const { lang, setLang, theme, setTheme, accent, setAccent } = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let cur = "hero";
      for (const l of LINKS) {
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
        {LINKS.map((l) => (
          <a key={l.id} href={"#" + l.id} className={"pf-navlink" + (active === l.id ? " active" : "")}>
            {lang === "vi" ? l.vi : l.en}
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
          {lang === "vi" ? "Xem CV" : "View CV"}
        </a>
      </div>
    </nav>
  );
}
