"use client";

import { data } from "@/lib/data";
import { useSettings } from "@/components/SettingsContext";
import type { Project } from "@/lib/types";

interface ProjectsProps {
  onPreview: (project: Project) => void;
}

export default function Projects({ onPreview }: ProjectsProps) {
  const { lang, T } = useSettings();

  return (
    <section id="projects" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-section-head">
          <div>
            <span className="pf-kicker">{lang === "vi" ? "Dự án" : "Selected work"}</span>
            <h2 className="pf-h2" style={{ whiteSpace: "pre-line" }}>
              {lang === "vi" ? "Ba dự án\nđã ship" : "Three shipped\nprojects"}
            </h2>
          </div>
          <span className="pf-section-no">03 — {lang === "vi" ? "DỰ ÁN" : "PROJECTS"}</span>
        </div>

        <div className="pf-projects">
          {data.projects.map((p, i) => {
            const linkLabel = typeof p.linkLabel === "string" ? p.linkLabel : T(p.linkLabel);
            return (
              <div key={p.id} className="pf-proj">
                <div className="pf-proj-no">0{i + 1}</div>
                <div className="pf-proj-main">
                  <div className="pf-proj-tagrow">
                    <span className="pf-proj-kind">{p.tag}</span>
                    <span className="pf-proj-year">{p.year}</span>
                  </div>
                  <div className="pf-proj-title">{p.title}</div>
                  <div className="pf-proj-sub">{T(p.sub)}</div>
                  <div className="pf-proj-stack">
                    {p.stack.map((s, j) => <span key={j} className="pf-stack-pill">{s}</span>)}
                  </div>
                </div>
                <div className="pf-proj-desc">{T(p.summary)}</div>
                <div className="pf-proj-actions">
                  <button className="pf-proj-btn pf-proj-btn-primary" onClick={() => onPreview(p)}>
                    {lang === "vi" ? "Xem preview" : "Preview"}
                  </button>
                  {p.link ? (
                    <a className="pf-proj-btn" href={p.link} target="_blank" rel="noreferrer">{linkLabel} ↗</a>
                  ) : (
                    <span className="pf-proj-btn pf-proj-btn-off">{linkLabel}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
