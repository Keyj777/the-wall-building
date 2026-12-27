# TASK-000-readonly-test — Read-Only Verification Report

**Task ID:** `TASK-000-readonly-test`  
**Project:** `the-wall-building`  
**Mode:** `readonly_audit`  
**Branch:** `integration/agent-bridge`  
**Completed At:** `2026-12-27T19:50:42Z`  
**Status:** `COMPLETED`

---

## 1. Git Branch & Main Integrity Verification

- **Current branch (`git branch --show-current`):** `integration/agent-bridge` (HEAD at `7274e09ad589d337e3aded6a2483da277cd92ecc`)
- **`main` branch (`git rev-parse main`):** `b26548800aaa324f49ec0e13509f531b14e3f8a3` (short: `b265488`, matching `origin/main`)
- **Pre-existing untracked files left untouched:** `public/fonts/montserrat.css`, `public/fonts/montserrat/`
- **Application source modifications:** None (strictly read-only outside `.handoff/`).

---

## 2. `package.json` Summary

- **Name:** `forma`
- **Version:** `1.0.0`
- **Type:** `module`
- **Description:** `Сайт будівельної студії Kasper. Vite + React, стилі на SCSS (BEM).`
- **Scripts:**
  - `dev`: `vite`
  - `build:client`: `vite build`
  - `build:ssr`: `vite build --ssr src/entry-prerender.jsx --outDir dist-ssr`
  - `build`: `vite build && vite build --ssr src/entry-prerender.jsx --outDir dist-ssr && node scripts/prerender.mjs`
  - `preview`: `vite preview`
- **Dependencies:** `framer-motion` (`^11.3.8`), `i18next` (`^23.12.2`), `lenis` (`^1.1.13`), `react` (`^18.3.1`), `react-dom` (`^18.3.1`), `react-helmet-async` (`^2.0.5`), `react-i18next` (`^15.0.1`), `react-router-dom` (`^6.26.1`)
- **DevDependencies:** `@vitejs/plugin-react` (`^4.3.1`), `sass` (`^1.77.8`), `sharp` (`^0.35.1`), `vite` (`^5.4.0`), `vite-plugin-singlefile` (`^2.3.3`)

---

## 3. Top-Level Routes & Pages (`src/App.jsx` & `src/pages/`)

Routes in `src/App.jsx` are mounted both at `/` (unprefixed) and `/:lang` (locale-prefixed via `PrefixedPage` / `normalizeUrlLang`, with `routeKey` matching `ua|en|ru|ar` for `/procurement`):

| Route Path | Page Component | Source File |
| --- | --- | --- |
| `/` (index) | `Home` | `src/pages/Home.jsx` |
| `/about` | `About` | `src/pages/About.jsx` |
| `/services` | `Services` | `src/pages/Services.jsx` |
| `/services/:slug` | `ServiceDetail` | `src/pages/ServiceDetail.jsx` |
| `/projects` | `Projects` | `src/pages/Projects.jsx` |
| `/projects/:slug` | `ProjectDetail` | `src/pages/ProjectDetail.jsx` |
| `/team` | `Team` | `src/pages/Team.jsx` |
| `/journal` | `Journal` | `src/pages/Journal.jsx` |
| `/journal/:slug` | `JournalPost` | `src/pages/JournalPost.jsx` |
| `/procurement` | `Procurement` | `src/pages/Procurement.jsx` |
| `/procurement/:categorySlug` | `Procurement` | `src/pages/Procurement.jsx` |
| `/brands` | `Brands` | `src/pages/Brands.jsx` |
| `/brands/:slug` | `BrandDetail` | `src/pages/BrandDetail.jsx` |
| `/estimate` | `Estimate` | `src/pages/Estimate.jsx` |
| `/guarantees` | `Guarantees` | `src/pages/Guarantees.jsx` |
| `/contacts` | `Contacts` | `src/pages/Contacts.jsx` |
| `/privacy` | `Legal` (`kind="privacy"`) | `src/pages/Legal.jsx` |
| `/cookies` | `Legal` (`kind="cookies"`) | `src/pages/Legal.jsx` |
| `*` | `NotFound` | `src/pages/NotFound.jsx` |
