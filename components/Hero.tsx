"use client";

import { data } from "@/lib/data";
import { UI } from "@/lib/lang";
import { useSettings } from "@/components/SettingsContext";

export default function Hero() {
  const { T } = useSettings();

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
          <p className="pf-hero-tagline" dangerouslySetInnerHTML={{ __html: T(UI.hero.tagline) }} />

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
          <a className="pf-btn pf-btn-primary" href="#projects">{T(UI.hero.viewWork)} →</a>
          <a className="pf-btn" href="#contact">{T(UI.hero.getInTouch)}</a>
        </div>

        <div className="pf-scrollcue">
          <span className="pf-scrollcue-line" />
          {T(UI.hero.scrollToExplore)}
        </div>
      </div>
    </header>
  );
}
