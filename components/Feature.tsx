"use client";

import { useSettings } from "@/components/SettingsContext";
import Placeholder from "@/components/Placeholder";
import type { Project } from "@/lib/types";

interface FeatureProps {
  project: Project;
  onPreview: (project: Project) => void;
}

export default function Feature({ project, onPreview }: FeatureProps) {
  const { lang, T } = useSettings();
  const linkLabel = typeof project.linkLabel === "string" ? project.linkLabel : T(project.linkLabel);

  return (
    <section id="highlight" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-section-head">
          <div>
            <span className="pf-kicker">{lang === "vi" ? "Nổi bật" : "Featured"}</span>
            <h2 className="pf-h2">{lang === "vi" ? "Dự án tiêu biểu" : "Featured project"}</h2>
          </div>
          <span className="pf-section-no">01 — {lang === "vi" ? "NỔI BẬT" : "HIGHLIGHT"}</span>
        </div>

        <div className="pf-feature">
          <div className="pf-feature-media" onClick={() => onPreview(project)}>
            {project.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.cover} alt={project.title} />
            ) : (
              <Placeholder title={project.title} tag={project.tag} />
            )}
            <div className="pf-feature-play">
              <span className="pf-play-chip">▶ {lang === "vi" ? "Mở preview" : "Open preview"}</span>
            </div>
          </div>

          <div className="pf-feature-body">
            <div className="pf-feature-tag">{project.tag} · {project.year}</div>
            <h3 className="pf-feature-title">{project.title}</h3>
            <p className="pf-feature-desc">{T(project.summary)}</p>

            <div className="pf-feature-meta">
              <div className="pf-meta-item">
                <span className="pf-meta-k">{lang === "vi" ? "Vai trò" : "Role"}</span>
                <span className="pf-meta-v">{T(project.role)}</span>
              </div>
              <div className="pf-meta-item">
                <span className="pf-meta-k">Stack</span>
                <span className="pf-meta-v">{project.stack.join(" · ")}</span>
              </div>
            </div>

            <div className="pf-hero-cta" style={{ marginTop: 0 }}>
              <button className="pf-btn pf-btn-primary" onClick={() => onPreview(project)}>
                {lang === "vi" ? "Xem preview" : "Live preview"} ▶
              </button>
              {project.link && (
                <a className="pf-btn" href={project.link} target="_blank" rel="noreferrer">{linkLabel} ↗</a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
