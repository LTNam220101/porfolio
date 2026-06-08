"use client";

import { useState } from "react";
import { data } from "@/lib/data";
import { useSettings } from "@/components/SettingsContext";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Feature from "@/components/Feature";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import PreviewModal from "@/components/PreviewModal";
import type { Project } from "@/lib/types";

export default function Page() {
  const { theme, lang } = useSettings();
  const [preview, setPreview] = useState<Project | null>(null);

  const featured = data.projects.find((p) => p.id === "malware") ?? data.projects[0];

  return (
    <div className={"pf-root theme-" + theme}>
      <div className="pf-bg" />

      <Nav />
      <Hero />
      <Feature project={featured} onPreview={setPreview} />
      <About />
      <Projects onPreview={setPreview} />
      <Experience />
      <Contact />

      <footer className="pf-footer">
        <div className="pf-wrap pf-footer-inner">
          <span>© {new Date().getFullYear()} Nam.LuongThai</span>
          <span>{lang === "vi" ? "Thiết kế & xây dựng bởi chính tôi" : "Designed & built by me"}</span>
          <a href="#hero">{lang === "vi" ? "Lên đầu trang ↑" : "Back to top ↑"}</a>
        </div>
      </footer>

      {preview && <PreviewModal project={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}
