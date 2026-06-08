"use client";

import { useEffect, useState } from "react";
import { useSettings } from "@/components/SettingsContext";
import Placeholder from "@/components/Placeholder";
import type { Project } from "@/lib/types";

interface PreviewModalProps {
  project: Project;
  onClose: () => void;
}

export default function PreviewModal({ project, onClose }: PreviewModalProps) {
  const { lang, T } = useSettings();
  const [ratio, setRatio] = useState<"169" | "916">("169");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // itch.io and many sites block being embedded in an iframe (X-Frame-Options),
  // so we only attempt a live embed for the web tool. Games show their cover +
  // a link out to play.
  const canEmbed = project.id === "tflext" && project.link;
  const cover = project.coverPortrait && ratio === "916" ? project.coverPortrait : project.cover;
  const linkLabel = typeof project.linkLabel === "string" ? project.linkLabel : T(project.linkLabel);

  return (
    <div className="pf-modal" onClick={(e) => { if ((e.target as HTMLElement).classList.contains("pf-modal")) onClose(); }}>
      <div className="pf-modal-bar">
        <div className="pf-modal-title">
          <span className="pf-brand-dot" />{project.title}
        </div>
        <div className="pf-modal-toggle">
          <button className={ratio === "916" ? "on" : ""} onClick={() => setRatio("916")}>9:16</button>
          <button className={ratio === "169" ? "on" : ""} onClick={() => setRatio("169")}>16:9</button>
        </div>
        <div className="pf-modal-act">
          {canEmbed && (
            <button onClick={() => setReloadKey((k) => k + 1)}>⟳ {lang === "vi" ? "Tải lại" : "Reload"}</button>
          )}
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer">↗ {lang === "vi" ? "Mở" : "Open"}</a>
          )}
          <button onClick={onClose}>✕ {lang === "vi" ? "Đóng" : "Close"}</button>
        </div>
      </div>

      <div className={"pf-device r-" + ratio} onClick={(e) => e.stopPropagation()}>
        {canEmbed ? (
          <iframe
            key={reloadKey}
            src={project.link!}
            title={project.title}
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        ) : cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="pf-device-img" src={cover} alt={project.title} />
        ) : (
          <Placeholder title={project.title} tag={project.tag} />
        )}

        {!canEmbed && (
          <div className="pf-device-fallback" style={{ background: "transparent", justifyContent: "flex-end", paddingBottom: 22 }}>
            <span className="pf-play-chip" style={{ pointerEvents: "auto" }}>
              {project.link ? (
                <a href={project.link} target="_blank" rel="noreferrer" style={{ color: "#fff", textDecoration: "none" }}>
                  ▶ {lang === "vi" ? "Chơi / mở bản thật" : "Play / open live"} — {linkLabel}
                </a>
              ) : (
                <span>{lang === "vi" ? "Demo theo yêu cầu" : "Demo on request"}</span>
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
