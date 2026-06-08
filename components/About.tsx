"use client";

import { data } from "@/lib/data";
import { useSettings } from "@/components/SettingsContext";

export default function About() {
  const { lang, T } = useSettings();

  return (
    <section id="about" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-section-head">
          <div>
            <span className="pf-kicker">{lang === "vi" ? "Giới thiệu" : "About"}</span>
            <h2 className="pf-h2" style={{ whiteSpace: "pre-line" }}>
              {lang === "vi" ? "Người đứng sau\ncác sản phẩm" : "The maker\nbehind the work"}
            </h2>
          </div>
          <span className="pf-section-no">02 — {lang === "vi" ? "GIỚI THIỆU" : "ABOUT"}</span>
        </div>

        <div className="pf-about">
          <p className="pf-about-lead">
            {lang === "vi" ? (
              <>Solo maker. Tôi xây những thứ <span className="accent">nhỏ, scrappy và hoàn chỉnh</span> — rồi đưa lên public.</>
            ) : (
              <>Solo maker. I build things that are <span className="accent">small, scrappy &amp; complete</span> — then put them out.</>
            )}
          </p>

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
