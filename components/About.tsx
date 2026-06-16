"use client";

import { data } from "@/lib/data";
import { UI } from "@/lib/lang";
import { useSettings } from "@/components/SettingsContext";

export default function About() {
  const { T } = useSettings();

  return (
    <section id="about" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-section-head">
          <div>
            <span className="pf-kicker">{T(UI.about.kicker)}</span>
            <h2 className="pf-h2" style={{ whiteSpace: "pre-line" }}>
              {T(UI.about.heading)}
            </h2>
          </div>
          <span className="pf-section-no">02 — {T(UI.about.sectionNo)}</span>
        </div>

        <div className="pf-about">
          <p className="pf-about-lead" dangerouslySetInnerHTML={{ __html: T(UI.about.lead) }} />

          <div className="pf-about-body">
            <p>{T(data.about)}</p>
            <div className="pf-skill-grid">
              {data.skills.map((s, i) => (
                <div key={i} className="pf-skill">
                  <span className="pf-skill-name"><span className="pf-skill-dot" />{s.name}</span>
                  <span className="pf-skill-meta">{s.domain}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
