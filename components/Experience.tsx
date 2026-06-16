"use client";

import { data } from "@/lib/data";
import { UI } from "@/lib/lang";
import { useSettings } from "@/components/SettingsContext";

export default function Experience() {
  const { T } = useSettings();

  return (
    <section id="experience" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-section-head">
          <div>
            <span className="pf-kicker">{T(UI.experience.kicker)}</span>
            <h2 className="pf-h2" style={{ whiteSpace: "pre-line" }}>
              {T(UI.experience.heading)}
            </h2>
          </div>
          <span className="pf-section-no">04 — {T(UI.experience.sectionNo)}</span>
        </div>

        <div className="pf-timeline">
          {data.experience.map((e, i) => (
            <div key={i} className={"pf-tl-item" + (e.placeholder ? " pf-tl-placeholder" : "")}>
              <div className="pf-tl-period">
                <div>
                  {e.period}
                </div>
                <span className="pf-tl-type">{T(UI.experience.typeLabels[e.type])}</span>
              </div>
              <div className="pf-tl-content">
                <h3 className="pf-tl-role">
                  {T(e.role)}
                  {e.placeholder && <span className="pf-tbc">{T(UI.experience.toFill)}</span>}
                </h3>
                <div className="pf-tl-org">{T(e.org)}</div>
                <p className="pf-tl-desc">{T(e.desc)}</p>
                {e.tags.length > 0 && (
                  <div className="pf-tl-tags">
                    {e.tags.map((t, j) => <span key={j} className="pf-stack-pill">{t}</span>)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
