# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

HiMart — a single-page site + admin panel for a Korean/Asian store & café in Tashkent.
Two **separate** npm projects in one repo:

- **Frontend** (repo root): React 18 + Vite + Tailwind CSS. Public site + admin panel.
- **Backend** (`server/`): Express + JWT + Multer, with a plain JSON-file store (no DB, no native deps).

There is **no TypeScript, no ESLint, no test runner**. Code is plain `.jsx`/`.js`. There is nothing to typecheck or lint — don't invent those commands.

## Commands

Frontend (run from repo root):
```bash
npm install
cp .env.example .env      # sets VITE_API_URL=http://localhost:4000
npm run dev               # http://localhost:5173
npm run build             # → dist/ (static hosting)
npm run preview
```

Backend (run from `server/`, separate install):
```bash
cd server
npm install
cp .env.example .env      # set ADMIN_PASSWORD + JWT_SECRET
npm run seed              # ONE TIME — writes initial data/himart.json
npm start                 # http://localhost:4000  (npm run dev = node --watch)
```

Admin panel: `http://localhost:5173/#/admin` — login `admin` / `himart2026` (from `server/.env`).

## Architecture

**Routing** — `src/App.jsx` is a tiny hash router: `#/admin*` renders `AdminApp`, everything else renders `Site`. No react-router.

**Data flow** — `src/api.js` is the *single* backend client; every request goes through it. The site calls `useSiteData()` (`src/useSiteData.js`), which fetches products + gallery + settings. **If the backend is offline, the site still renders** using fallback data from `src/data/content.js` plus a hardcoded `fallbackSettings`. So the public site degrades gracefully; the admin panel does not (it needs the API).

**Images** — `imgUrl()` in `api.js` resolves three forms: full `http…` URLs pass through; `/uploads/…` paths are prefixed with the backend base; anything else is treated as a name and resolved to `public/assets/<name>.jpg` (the seeded/default images like `kimchi`, `samyang`, `ig1`). New uploads from the admin go to `server/uploads/` and come back as `/uploads/…`. **Bundled product images must be `.jpg` with clean names (no spaces, no `.png`)** — `imgUrl` always appends `.jpg`, so a `.png` asset or a name with spaces/parens won't resolve. (The original `photo (N).png` exports were converted to clean jpgs like `nacho-sourcream.jpg`, `bibigo-crispy-seaweed.jpg`.)

**Seed catalog** — `server/seed.js` builds ~69 products from every product image in `public/assets/` via the `R()`/`D()`/`S()` (ramen/drink/snack) helpers. Re-running `npm run seed` rebuilds `himart.json` from scratch (wipes admin edits), so only re-seed deliberately. Non-product assets excluded from the catalog: `hero-ramen` (Hero), `ig1–ig8` (Gallery), `storefront` (Location), `Screenshot*`.

**Auth** — single admin user from `server/.env`. `POST /api/login` returns a 7-day JWT, stored in `localStorage` under `himart_token`. Read endpoints (`GET /api/products|gallery|settings`) are public; all writes + `/api/upload` require the `auth` middleware (Bearer token).

**Backend store** — `server/db.js` reads/writes the entire `server/data/himart.json` on every call (no concurrency control — fine for this single-admin use). Shape: `{ products, gallery, settings, _seq }`. IDs auto-increment via `_seq`. Backup = copy that one JSON file. `server/index.js` parses `.env` with a tiny hand-rolled parser (no dotenv dependency) and allows CORS from any `localhost:*` origin.

**Product shape** — `{ cat, kr, name, label, desc, badge, tone, img, price, spicy, available, sort }`. `label` is the short one-liner on the card; `desc` is the longer text shown only in the product modal. `price` is a number in so'm (0/empty → hidden). `spicy` is 0–3 (rendered as 🌶️). `available` is a bool (false → greyed-out card + "mavjud emas" overlay on the site, "Sotuvda yo'q" warning on the dashboard). The POST `/api/products` handler **whitelists** fields, so any new product field must be added there (PUT spreads `req.body` and only coerces types).

**Product modal** — clicking a product card on the site opens `src/components/ProductModal.jsx` (big image, desc, spiciness, price, "order via Instagram" CTA → `settings.instagram`). Closes on Esc/backdrop; locks body scroll while open.

**Landing sections** — `Site.jsx` order: Hero → Marquee → About → Products → Reviews → Gallery → FAQ → Location → Footer, plus a fixed `ContactFab`. `Reviews.jsx` (static testimonials) and `FAQ.jsx` (accordion) are fully i18n'd; their strings live under `reviews.*` / `faq.*` in `translations.js`.

**Open/closed badge** — `src/openStatus.js` (`getOpenStatus(settings, now)`) parses `hours_weekday` / `hours_weekend` ("10:00 – 22:00", en-dash or hyphen) against the current day/time (Mon–Fri = weekday, Sat–Sun = weekend; handles past-midnight ranges) and returns `{ open, time }`. `OpenBadge.jsx` renders it green/red; used in Hero and Location.

**Contact FAB** — `ContactFab.jsx` (fixed bottom-right) expands to Instagram + Telegram + phone. Telegram/phone come from the optional `settings.telegram` / `settings.phone` keys (editable in SettingsAdmin → Aloqa; seeded with samples) and only render when present; Instagram always shows. `status.*` / `fab.*` strings are in `translations.js`.

**CountUp** — `CountUp.jsx` animates a number 0→`end` when it scrolls into view (IntersectionObserver + easeOutCubic; respects `prefers-reduced-motion`). Used for the Hero stats (20+, 100%).

**i18n** — UI is trilingual (uz / ru / en). All interface strings live in `src/i18n/translations.js`; components read them via `useT()` → `t('section.key')` dot-path lookup. Language is persisted in `localStorage` (`himart_lang`) and auto-detected from the browser on first visit. Provider is `I18nProvider` (wraps the app in `main.jsx`). **Product names/descriptions are NOT translated** — they are stored in whatever single language the admin typed.

**Styling** — Tailwind with a custom theme in `tailwind.config.js`: brand palette (`orange.brand/deep`, `ink`, `cream`, `beige`, `pink`), fonts (`han` = Black Han Sans, `body` = Plus Jakarta Sans, `doodle` = Gaegu — all loaded via Google Fonts in `index.html`), and custom keyframes/animations (`bob`, `marquee`, `pulse2`). `src/useReveal.jsx` provides IntersectionObserver scroll-reveal (`Reveal` component / `useReveal()` hook).

## Conventions & gotchas

- Two installs: changing a dependency means `npm install` in the right project (root **or** `server/`).
- After cloning/resetting, run `npm run seed` once or the API returns empty arrays (site then shows fallback data).
- Code comments and admin UI text are written in **Uzbek** — match that when editing.
- The Yandex map iframe only loads in a real browser, not in SSR/preview snapshots.
