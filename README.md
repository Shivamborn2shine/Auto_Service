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

| Route | Feature |
| --- | --- |
| `/` | "Ignite Your Ride" intro (≈2.5 s; skippable from the first frame by button, tap or Esc; once per session; sound off by default and only from a tap; static for reduced motion; never blocks the page). Hero, quick tiles, categories, before/after, review CTA, directions. `/?intro` replays the intro. |
| `/products` | Proposed catalogue (9 categories), **price on enquiry**, add to quote. Categories reorder by the rider's bike segment. |
| `/garage` | My Garage: brand → model (or type it) → "ideas to explore", always with *ask the shop to confirm fit*. |
| `/build` | Build Your Ride: solid-fill SVG motorcycle, swap headlight / mirrors / seat / guard / styling + paint, headlight on/off, wishlist (localStorage), send the parts to the quote. |
| `/quote` | Smart quote: vehicle + items + extra requests + note + "I'll attach a photo" → WhatsApp prefilled message. **Send is disabled until a WhatsApp number is confirmed**; "Copy" works now. |
| `/gallery` | Before/after slider (drag or keyboard), build ideas (illustrations), photo placeholders. |
| `/review` | AI review assistant: mood → vehicle → what you got done → what was great → what could be better → own words → ready. EN / HI / Hinglish, short/detailed, edit, regenerate, Copy & open Google. |
| `/visit` | Address (EN/HI), Google Maps directions + map embed. Call / WhatsApp / hours appear only once confirmed. |

Bottom nav: Home · Products · Review · Visit (hidden on focused flows: Review, Garage, Build, Quote).

### Honesty rules (carried over from Hunger Hub)
- Review chips are the customer's own first-person statements; the composer and the AI prompt never add
  claims, prices, fitment, or intent to return/recommend unless chosen. Negatives are always kept.
- **No star gating** — everyone gets the same path; stars are chosen on Google.
- No fitment/compatibility claims anywhere: "Ideas" are by riding style, labelled *ask the shop to confirm fit*.
- Sample catalogue, gallery placeholders and the illustrated bike are clearly labelled.

### Google review handoff
Copies the review synchronously, opens the Google Maps app on the verified listing (CID link; Android
intent with the write-review page as web fallback, iOS `comgooglemapsurl://`), and shows a 3-step paste
guide. Place ID `ChIJQ1pjh4wpCTkRFH5eRFidp7k`, CID `13377834220557073940` (verified profile).
If `placeId` is ever cleared, it falls back to an address-qualified Maps search with a matching guide.

## ✅ Owner data checklist (pending)

All in `src/data/business.ts` unless noted. Empty = hidden/disabled in the UI.

- [x] **Phone / WhatsApp** — 84451 14082 (`phone`, `whatsapp`). Confirm with the owner that this number is on WhatsApp.
- [x] **Google Place ID** `ChIJQ1pjh4wpCTkRFH5eRFidp7k` + CID `13377834220557073940` (verified profile).
- [ ] **Opening hours** (`hours`).
- [ ] **Logo** — replace the placeholder speedometer mark (`src/components/Brand.tsx`, `public/favicon.svg`); add PNG icons + an OG image.
- [ ] **Real photos** — gallery placeholders (`src/features/Gallery.tsx`), then set `sampleGallery: false`.
- [ ] **Actual inventory / services** — replace the proposed items in `src/data/catalogue.ts`, then set `sampleCatalogue: false`.
- [ ] Confirm which brands/models they actually serve (`src/data/vehicles.ts`) and whether cars are in scope.
- [ ] Instagram (optional), any verified fitment lists (only then may the UI say "fits").
- [ ] Git remote — the repo is initialised locally with no remote; add one when the repo URL is ready.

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
