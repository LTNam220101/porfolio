"use client";

import { data } from "@/lib/data";
import { useSettings } from "@/components/SettingsContext";

export default function Hero() {
  const { lang, T } = useSettings();

  return (
    <header id="hero" className="pf-hero">
      <div className="pf-wrap">
        <div className="pf-hero-status">
          <span className="pf-pulse" />
          {T(data.identity.status)} · {T(data.identity.location)}
        </div>

        <h1 className="pf-hero-name">
          Nam<span className="accent">.</span>LuongThai
        </h1>
        <p className="pf-hero-role">{T(data.identity.role)}</p>

        <div className="pf-hero-grid">
          <p className="pf-hero-tagline">
            {lang === "vi" ? (
              <>Tôi thiết kế và xây dựng <b>game</b> cùng <b>web tool</b> từ A đến Z — từ prototype đầu tiên đến bản phát hành công khai.</>
            ) : (
              <>I design and build <b>games</b> and <b>web tools</b> end-to-end — from the first prototype to the public release.</>
            )}
          </p>

          <div className="pf-hero-stats">
            {data.stats.slice(0, 3).map((s, i) => (
              <div key={i} className="pf-hero-stat">
                <div className="pf-hero-stat-v">{T(s.value)}</div>
                <div className="pf-hero-stat-l">{T(s.label)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pf-hero-cta">
          <a className="pf-btn pf-btn-primary" href="#projects">{lang === "vi" ? "Xem dự án" : "View work"} →</a>
          <a className="pf-btn" href="#contact">{lang === "vi" ? "Liên hệ" : "Get in touch"}</a>
        </div>

        <div className="pf-scrollcue">
          <span className="pf-scrollcue-line" />
          {lang === "vi" ? "Cuộn để khám phá" : "Scroll to explore"}
        </div>
      </div>
    </header>
  );
}
