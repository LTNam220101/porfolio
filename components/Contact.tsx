"use client";

import { useState } from "react";
import { data } from "@/lib/data";
import { useSettings } from "@/components/SettingsContext";
import type { Lang } from "@/lib/types";

export default function Contact() {
  const { lang } = useSettings();

  return (
    <section id="contact" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-section-head">
          <div>
            <span className="pf-kicker">{lang === "vi" ? "Liên hệ" : "Contact"}</span>
          </div>
          <span className="pf-section-no">05 — {lang === "vi" ? "LIÊN HỆ" : "CONTACT"}</span>
        </div>

        <div className="pf-contact">
          <div>
            <h2 className="pf-contact-lead" style={{ whiteSpace: "pre-line" }}>
              {lang === "vi" ? "Cùng làm\nđiều gì đó." : "Let's build\nsomething."}
            </h2>
            <div className="pf-contact-links">
              {data.contact.map((c, i) => (
                <a key={i} href={c.href} target="_blank" rel="noreferrer" className="pf-contact-row">
                  <span className="pf-contact-kind">{c.kind}</span>
                  <span className="pf-contact-val">{c.value}</span>
                  {c.placeholder && <span className="pf-tbc">{lang === "vi" ? "Cần điền" : "TBC"}</span>}
                  <span className="pf-contact-arrow">↗</span>
                </a>
              ))}
            </div>
          </div>

          <ContactForm lang={lang} />
        </div>
      </div>
    </section>
  );
}

function ContactForm({ lang }: { lang: Lang }) {
  const [sent, setSent] = useState(false);
  const [vals, setVals] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend: composes an email. Swap for a real endpoint (Formspree, Resend, route handler) when ready.
    const to = data.contact.find((c) => c.kind === "Email")?.href?.replace("mailto:", "") ?? "";
    const subject = encodeURIComponent(`Portfolio — ${vals.name || "message"}`);
    const body = encodeURIComponent(`${vals.message}\n\n— ${vals.name} (${vals.email})`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form className="pf-form" onSubmit={submit}>
      <div className="pf-field">
        <label className="pf-label">{lang === "vi" ? "Tên" : "Name"}</label>
        <input className="pf-input" value={vals.name}
          onChange={(e) => setVals({ ...vals, name: e.target.value })}
          placeholder={lang === "vi" ? "Tên của bạn" : "Your name"} required />
      </div>
      <div className="pf-field">
        <label className="pf-label">Email</label>
        <input className="pf-input" type="email" value={vals.email}
          onChange={(e) => setVals({ ...vals, email: e.target.value })}
          placeholder="[email protected]" required />
      </div>
      <div className="pf-field">
        <label className="pf-label">{lang === "vi" ? "Lời nhắn" : "Message"}</label>
        <textarea className="pf-textarea" value={vals.message}
          onChange={(e) => setVals({ ...vals, message: e.target.value })}
          placeholder={lang === "vi" ? "Viết gì đó..." : "Write something..."} required />
      </div>
      <button type="submit" className="pf-btn pf-btn-primary" style={{ justifyContent: "center" }}>
        {sent ? (lang === "vi" ? "Đang mở email..." : "Opening email...") : (lang === "vi" ? "Gửi lời nhắn" : "Send message")} →
      </button>
      <div className="pf-form-note">
        {lang === "vi" ? "Form mở app email của bạn — chưa kết nối backend." : "Form opens your email app — no backend wired yet."}
      </div>
    </form>
  );
}
