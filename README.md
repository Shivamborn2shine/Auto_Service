# Doon Auto Service × OneScan360 — "Interactive Digital Garage"

Mobile-first site for **Doon Auto Service (दून ऑटो सर्विस)**, Gandhi Road, Tehsil Chowk, Race Course,
Dehradun 248001 (Google category *Auto Accessories Store*). This is the flagship **automobile edition** of
OneScan360, built to be reused for garages, detailing studios and modification shops.

Stack (same as the Hunger Hub build): Vite + React 18 + TypeScript + Tailwind 3 + Framer Motion +
React Router + lucide-react, a Vercel function for the AI review (Groq, server-side key) with a
deterministic local fallback, and Vitest.

```bash
npm install
npm run dev        # http://localhost:5174
npm run typecheck
npm test
npm run build
```

`GROQ_API_KEY` (and optional `GROQ_MODEL`) go in the Vercel project env only — see `.env.example`.
Without it, or under `npm run dev` (no `/api`), the review assistant uses the local composer and
labels the draft "Smart draft".

## What's in it

Kept deliberately simple — a neighbourhood shop site, not an app (simplified on 2026-12-09).

| Route | Feature |
| --- | --- |
| `/` | "Ignite Your Ride" intro (≈2.5 s, skippable, once per session, sound off by default, static for reduced motion), then a one-time "Pit Stop" review invite. Hero with **Ask on WhatsApp** and **Call**, what we help with, review card, directions. `/?intro` replays the intro. |
| `/products` | Proposed catalogue (9 sections). Each item has an **Ask** button that opens WhatsApp with "do you have X? price / fit?". No prices on the site. |
| `/review` | Two-screen review: what you got done (at least one pick) → ready. EN / HI / Hinglish, edit, regenerate, Copy & open Google. |
| `/visit` | Address (EN/HI), directions, map, Call, WhatsApp; hours appear once confirmed. |

Header: logo, language switch, call button. Bottom nav: Home · Products · Review · Visit (hidden during the review).

Removed for simplicity (still in git history, commit `12e94be`, if ever wanted back): My Garage,
Build Your Ride configurator + wishlist, quote list, gallery / before-after slider.

### Every review is different
- The draft writer has many equivalent wordings per language (openers, ways to name the work, sentence
  order, optional location / closing line), giving roughly 1,000–75,000 distinct drafts for the same picks.
- The phone remembers short fingerprints (not the text) of every review it submitted or copied
  (`src/lib/reviewMemory.ts`, last 300). A new draft or "New version" skips any wording already used or
  already shown in that session, so a rider never gets the same review twice.
- Across different phones, repeats are very unlikely given the number of wordings; a hard cross-phone
  guarantee would need a server-side store (next milestone, alongside QR analytics).

### Honesty rules (carried over from Hunger Hub)
- Review chips are the customer's own first-person statements; the composer and the AI prompt never add
  claims, prices, fitment, or intent to return/recommend unless chosen. Negatives are always kept.
- **No star gating** — everyone gets the same path; stars are chosen on Google.
- No fitment/compatibility claims anywhere; product questions go to the shop on WhatsApp.
- Sample catalogue, gallery placeholders and the illustrated bike are clearly labelled.

### Google review handoff
One tap copies the review and opens Google, where people are usually signed in:
- **Android:** opens the shop in the **Google app** (intent to `com.google.android.googlequicksearchbox`);
  if the app isn't installed, Chrome falls back to Google's write-review box in the browser.
- **iPhone / desktop:** Google's write-review box (`search.google.com/local/writereview?placeid=…`) in a new
  tab. iOS has no documented way for a web page to open a link inside the Google app.
- The guide sheet always offers the **Google Maps app** as a backup (Android intent / iOS `comgooglemapsurl://`).

Place ID `ChIJQ1pjh4wpCTkRFH5eRFidp7k`, CID `13377834220557073940` (verified profile).

## ✅ Owner data checklist (pending)

All in `src/data/business.ts` unless noted. Empty = hidden/disabled in the UI.

- [x] **Phone / WhatsApp** — 84451 14082 (`phone`, `whatsapp`). Confirm with the owner that this number is on WhatsApp.
- [x] **Google Place ID** `ChIJQ1pjh4wpCTkRFH5eRFidp7k` + CID `13377834220557073940` (verified profile).
- [ ] **Opening hours** (`hours`).
- [ ] **Logo** — replace the placeholder speedometer mark (`src/components/Brand.tsx`, `public/favicon.svg`); add PNG icons + an OG image.
- [ ] **Real photos** — optional; a simple photo strip can be added on the homepage once there are real shop photos.
- [ ] **Actual inventory / services** — replace the proposed items in `src/data/catalogue.ts`, then set `sampleCatalogue: false`.
- [ ] Confirm whether cars are in scope (currently bike-focused).
- [ ] Instagram (optional), any verified fitment lists (only then may the UI say "fits").
- [x] Git remote — https://github.com/Shivamborn2shine/Auto_Service (branch `main`).

## Next milestones (out of scope for this build)
- QR analytics (per-QR scans → visits → quotes → reviews).
- Admin dashboard for the owner (catalogue, prices on request, gallery uploads, quote inbox).
- Service reminders were not selected for this edition.

## Notes for reuse
- Theme tokens live in `tailwind.config.js` (Carbon Black `#101114`, Racing Orange `#FF5C00`,
  Graphite `#292D32`, Metallic Silver `#C3C8CE`, White `#F7F7F7`); textures are pure CSS (`.carbon`, `.tread`, `.brushed`).
- SVG art uses **solid fills only** (shared gradient IDs render black on iOS Safari/Brave).
- Horizontal rails use plain overflow scroll — no scroll-snap, no per-card animations (iOS swipe stickiness).
- `color-scheme: dark` + `darkreader-lock` keep forced dark modes from re-tinting the theme.

## OneScan360 merchant core

Since 2026-12-25 this site runs on the shared OneScan360 core (`src/core/`). Everything specific to this business is in `merchants/doon-auto/`, which is the default merchant (`package.json → onescan360.merchant`). No Vercel env change is needed. `merchants/demo-salon/` is a fictional test fixture and is never deployed. To update the core, see [CORE.md](CORE.md). The synced template commit is in `CORE-VERSION`.
