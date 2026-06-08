"use client";

import { data } from "@/lib/data";
import { useSettings } from "@/components/SettingsContext";
import type { BilingualString, ExperienceType } from "@/lib/types";

const TYPE_LABEL: Record<ExperienceType, BilingualString> = {
  work:      { en: "Work",      vi: "Công việc" },
  project:   { en: "Projects",  vi: "Dự án" },
  education: { en: "Education", vi: "Học vấn" },
};

export default function Experience() {
  const { lang, T } = useSettings();

  return (
    <section id="experience" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-section-head">
          <div>
            <span className="pf-kicker">{lang === "vi" ? "Hành trình" : "Journey"}</span>
            <h2 className="pf-h2" style={{ whiteSpace: "pre-line" }}>
              {lang === "vi" ? "Kinh nghiệm\n& học vấn" : "Experience\n& education"}
            </h2>
          </div>
          <span className="pf-section-no">04 — {lang === "vi" ? "KINH NGHIỆM" : "EXPERIENCE"}</span>
        </div>

        <div className="pf-timeline">
          {data.experience.map((e, i) => (
            <div key={i} className={"pf-tl-item" + (e.placeholder ? " pf-tl-placeholder" : "")}>
              <div className="pf-tl-period">
                {e.period}
                <span className="pf-tl-type">{T(TYPE_LABEL[e.type])}</span>
              </div>
              <div className="pf-tl-content">
                <h3 className="pf-tl-role">
                  {T(e.role)}
                  {e.placeholder && <span className="pf-tbc">{lang === "vi" ? "Cần điền" : "To fill"}</span>}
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
