"use client";

import { useEffect, useState } from "react";
import { UI } from "@/lib/lang";
import { useSettings } from "@/components/SettingsContext";
import Placeholder from "@/components/Placeholder";
import type { Project, MediaItem } from "@/lib/types";

interface PreviewModalProps {
  project: Project;
  onClose: () => void;
}

function vimeoEmbedUrl(src: string) {
  const match = src.match(/vimeo\.com\/(\d+)/);
  return match ? `https://player.vimeo.com/video/${match[1]}?autoplay=1&muted=1` : src;
}

function MediaMain({ item, title }: { item: MediaItem; title: string }) {
  if (item.type === "vimeo") {
    return (
      <iframe
        src={vimeoEmbedUrl(item.src)}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture"
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={item.src} alt={title} />;
}

function ThumbItem({ item, active, onClick }: { item: MediaItem; active: boolean; onClick: () => void }) {
  return (
    <button className={`pf-media-thumb${active ? " active" : ""}`} onClick={onClick}>
      {item.type === "vimeo" ? (
        <div className="pf-media-thumb-play" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.src} alt="" />
      )}
    </button>
  );
}

export default function PreviewModal({ project, onClose }: PreviewModalProps) {
  const { T } = useSettings();
  const [ratio, setRatio] = useState<"169" | "916">("169");
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const media = project.media ?? [];
  const hasMedia = media.length > 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Reset selection when project changes
  useEffect(() => { setSelectedIdx(0); }, [project.id]);

  const canEmbed = project.id === "tflext" && project.link;
  const cover = project.coverPortrait && ratio === "916" ? project.coverPortrait : project.cover;
  const linkLabel = typeof project.linkLabel === "string" ? project.linkLabel : T(project.linkLabel);

  if (hasMedia) {
    const selected = media[selectedIdx];
    return (
      <div className="pf-modal" onClick={(e) => { if ((e.target as HTMLElement).classList.contains("pf-modal")) onClose(); }}>
        <div className="pf-media-card">
          <div className="pf-media-bar">
            <div className="pf-modal-title">
              <span className="pf-brand-dot" />{project.title}
            </div>
            <div className="pf-modal-act">
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer">↗ {T(UI.modal.open)}</a>
              )}
              <button onClick={onClose}>✕ {T(UI.modal.close)}</button>
            </div>
          </div>
          <div className="pf-media-body">
            <div className="pf-media-main">
              <MediaMain item={selected} title={project.title} />
              {project.link && (
                <div className="pf-device-fallback" style={{ background: "transparent", justifyContent: "flex-end", paddingBottom: 22 }}>
                  <span className="pf-play-chip" style={{ pointerEvents: "auto" }}>
                    <a href={project.link} target="_blank" rel="noreferrer" style={{ color: "#fff", textDecoration: "none" }}>
                      ▶ {T(UI.modal.playLive)} — {linkLabel}
                    </a>
                  </span>
                </div>
              )}
            </div>
            <div className="pf-media-sidebar">
              {media.map((item, i) => (
                <ThumbItem key={i} item={item} active={selectedIdx === i} onClick={() => setSelectedIdx(i)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback: original layout for projects without media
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
            <button onClick={() => setReloadKey((k) => k + 1)}>⟳ {T(UI.modal.reload)}</button>
          )}
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer">↗ {T(UI.modal.open)}</a>
          )}
          <button onClick={onClose}>✕ {T(UI.modal.close)}</button>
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
                  ▶ {T(UI.modal.playLive)} — {linkLabel}
                </a>
              ) : (
                <span>{T(UI.modal.demoOnRequest)}</span>
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
