# Nam.LuongThai — Portfolio (Next.js)

A single-page portfolio built with **Next.js (App Router)** and plain CSS.
Dark cyber-tech theme with EN/VN language toggle, dark/light mode, an accent-color
switcher, and a project preview modal (9:16 / 16:9 device frame).

---

## 1. Run locally

You need **Node.js 18.18+** (or 20+).

```bash
cd portfolio-nextjs
npm install
npm run dev
```

Open <http://localhost:3000>.

---

## 2. Where to edit things

Almost everything you'll touch lives in **`lib/data.js`** — it's all content, no layout:

| What | Field in `lib/data.js` |
|------|------------------------|
| Email / GitHub / LinkedIn | `contact[].value` and `contact[].href` (remove `placeholder: true` once real) |
| CV button link | `cvUrl` |
| Education entry | the `type: "education"` item in `experience` |
| Project covers | put an image in `public/` and set the project's `cover` to e.g. `"/okap-cover.png"` |
| Any text | every field is `{ en, vi }` — edit both languages |

Visual design (colors, type, spacing) is in **`app/globals.css`**.
Accent colors are defined in **`components/SettingsContext.js`** (`ACCENTS`).

### Project structure
```
portfolio-nextjs/
├─ app/
│  ├─ layout.js        ← fonts (next/font) + <SettingsProvider>
│  ├─ page.js          ← composes all sections
│  └─ globals.css      ← all styling + design tokens
├─ components/
│  ├─ SettingsContext.js  ← lang / theme / accent state (localStorage)
│  ├─ Nav.js  Hero.js  Feature.js  About.js
│  ├─ Projects.js  Experience.js  Contact.js
│  ├─ PreviewModal.js  Placeholder.js
├─ lib/data.js         ← ALL content (edit here)
└─ public/             ← images (malware covers included)
```

---

## 3. A note on the preview modal

`itch.io` and most sites block being shown inside an `<iframe>`
(`X-Frame-Options`), so games can't be embedded live — they show their cover
image plus a "Play / open live" link. The **TFLext** web tool is embedded live
(see `canEmbed` in `components/PreviewModal.js`). If a site refuses to load in
the frame, just rely on the "Open ↗" button.

---

## 4. Self-hosting

### Option A — Node server (VPS, Docker, Railway, Render…)
```bash
npm run build
npm run start        # serves on port 3000
```
Put it behind nginx/Caddy as a reverse proxy, or keep it alive with `pm2`:
```bash
pm2 start "npm run start" --name portfolio
```

### Option B — Static export (GitHub Pages, Netlify, Cloudflare Pages, any static host)
1. In `next.config.mjs`, uncomment:
   ```js
   output: "export",
   images: { unoptimized: true },
   ```
2. Build:
   ```bash
   npm run build
   ```
3. Upload the generated **`out/`** folder to any static host.

> This project uses plain `<img>` tags (not `next/image`), so static export
> works with no extra config.

### Option C — Vercel (easiest)
Push to GitHub and import the repo at <https://vercel.com/new>.
Zero config — it detects Next.js automatically.

---

## 5. Hooking up the contact form

Right now the form opens the visitor's email client (`mailto:`). To collect
submissions instead, swap the `submit()` handler in `components/Contact.js` for:
- a hosted form service (Formspree, Web3Forms), or
- a Next.js route handler at `app/api/contact/route.js` + an email API (Resend, etc).
