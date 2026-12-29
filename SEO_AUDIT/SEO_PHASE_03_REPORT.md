# THE WALL BUILDING — SEO PHASE 03 REPORT

**Project:** The Wall Building (`https://thewallbuilding.com/`)  
**Phase:** SEO Phase 03 — Semantic Expansion (15 Languages / 626 Keywords), UAE/Global Demand Evidence Integration & Active-Locale On-Page SEO Implementation  
**Date:** 2026-12-28  
**Branch / Working Copy:** `integration/agent-bridge` (local staged build built & verified on `http://127.0.0.1:4199/`; live production untouched at `1790fd2525eb20ee00b21e77a2295a7d84324b4f`)  
**Tool Budget:** 0 AED (strictly preserved; no ad campaigns or paid subscriptions)

---

## 1. Demand Evidence Integration (`GOOGLE_DEMAND_EVIDENCE_2026-12-28.md`)

Fetched `origin/seo-research-handoff-2026-12-28` without merging branches and archived the source demand evidence to:
- [`SEO_AUDIT/GOOGLE_DEMAND_EVIDENCE_2026-12-28.md`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/GOOGLE_DEMAND_EVIDENCE_2026-12-28.md)

### Strict Data Hygiene Rules Enforced
1. **No Fabricated Numbers:** Zero-substitution count = `0` (`N/A` remains `N/A`; unmeasured terms remain explicitly flagged).
2. **Close Variant Separation:** Identical GKP metrics across grouped close variants (e.g., `CL-EN-CONST-5400`, `CL-EN-INT-5400`, `CL-AR-*`) are never summed together.
3. **Metric Semantics Preserved:** Google Ads advertiser `Competition` is recorded under `GKP_Ads_Competition_NOT_SEO_KD` (never treated as organic SEO difficulty); top-of-page bid bounds in AED (`GKP_Top_Page_Bid_Low_AED` / `High_AED`) are never treated as guaranteed CPCs.
4. **Geography vs Language Filter Separation:** Explicit `Geography` column distinguishes `United Arab Emirates` (EN GKP), `All locations` (RU/AR/DE/ZH), `Germany` (`deutsche bauunternehmen in dubai`: 40/mo vs 50/mo global), and `France`/`UAE` (`architecte d intérieur dubai`: 20/mo France vs 10/mo UAE), plus Google Trends relative index (`0–100`, not traffic).
5. **Routing Policy Respected:** Ukrainian routes preserve `/ua/` URL prefix with ISO `hreflang="uk"`; all 11 expansion languages remain **semantic/map proposals only** (`DO NOT Auto-Publish`).

---

## 2. Semantic Core Deliverables

### 2.1 `SEO_AUDIT/SEO_KEYWORDS_600.csv`
- **Total deduplicated rows:** `626` unique `(Language, Keyword)` entries across **15 languages**:
  - `EN`: 91 · `RU`: 44 · `AR`: 44 · `DE`: 44 · `UK`: 40 · `FR`: 37 · `ES`: 37 · `IT`: 37 · `ZH`: 36 · `TR`: 36 · `PT`: 36 · `PL`: 36 · `FA`: 36 · `HI`: 36 · `UR`: 36
- **By measurement status:**
  - `Measured — GKP UAE`: `65`
  - `Measured — GKP All Locations`: `34`
  - `Measured — GKP Germany`: `7`
  - `Measured — GKP France`: `1`
  - `Screened — GKP N/A`: `60`
  - `Unmeasured — Autocomplete/SERP`: `39`
  - `Unmeasured — Expansion Candidate`: `420`
- **By URL status:** `131` `Active Published`, `88` `PROPOSED New Page (Active Locales)`, `407` `PROPOSED Future Locale Page (DO NOT Publish)`.
- **Coverage by commercial direction:**
  - Interior Design & Fit-Out (`89`), UAE Construction & Fit-Out (`51`), Villa Renovation (`44`), Construction Supervision (`42`), Villa Construction & Turnkey Build (`41`), Apartment Renovation (`38`), Luxury & Italian Furniture (`38`), Commercial Fit-Out (`33`), Custom Joinery & Bespoke Furniture (`30`), Procurement Catalog (`30`), Geo Communities UAE (`29`), Turnkey Furnishing P1 (`28`), Construction Management (`27`), FF&E / OS&E & B2B Developers (`27`), Villa Furnishing P1 (`17`), Owner's Representative (`16`), Apartment Furnishing P1 (`16`), UAE Approvals & Compliance (`16`), Engineering Systems & MEP (`14`).

### 2.2 `SEO_AUDIT/SEO_TOP_100_KEYWORDS.csv`
- **Total rows:** `100` prioritized commercial queries restricted strictly to **active production locales**:
  - `EN`: `44` · `AR`: `22` · `RU`: `20` · `UK`: `14`
- **Page mapping split:** `72` anchored on existing `Active Published` URLs; `28` mapped to `PROPOSED New Page (Active Locales)` (e.g. dedicated Villa Renovation, Apartment Renovation, Villa Construction, Owner's Representative, Commercial Fit-Out, P1 Furnishing, and B2B FF&E pages).

### 2.3 `SEO_AUDIT/SEO_PAGE_MAP.csv`
- **Total page groups mapped:** `49` rows:
  - `10` core groups updated in Phase 03 (`Active EN/RU/UA/AR`)
  - `17` proposed specialized active-language landing/service/community pages (`PROPOSED Create New (Pending Approval)`)
  - `11` proposed international locale trees (`DE`, `FR`, `ZH`, `TR`, `ES`, `IT`, `PT`, `PL`, `FA`, `HI`, `UR`) flagged `PROPOSED Future Locale — Semantic & Map Only (DO NOT Auto-Publish)`
  - `1` planned Nginx 301 consolidation rule (`PROPOSED 301 Redirect (Phase 02)`)
  - `10` existing specialty hubs/clusters (Procurement Hub, 25 Categories, Brands Directory, Tier 1 & Tier 2 Brands, Projects, About, Estimate, Journal, Contacts) tracked from Phase 01/02.

---

## 3. On-Page SEO Implementation (Active `EN / RU / UA / AR` Site)

All changes preserve the approved design system, Header, Hero layout, `Loader` 1000ms timing, floating buttons, Footer, `TASK-004` Premium Furniture visual assets, and GA4 tracking (`G-P20XGXD9G3`), with **zero unapproved new routes/locales** added.

### 3.1 Service Pillars (`src/data/serviceSeoContent.js`, `src/data/services.js`, `src/pages/ServiceDetail.jsx`, `src/styles/components/_detail.scss`)
- Created [`src/data/serviceSeoContent.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/serviceSeoContent.js) and merged it into `services` in [`src/data/services.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/services.js) for all 7 service routes (`project-management`, `turnkey-construction`, `interior-design`, `engineering`, `supervision`, `furniture`, `procurement`) across all 4 active languages (`uk`, `en`, `ru`, `ar`):
  - Unique intent-isolated `seoTitle` and commercial `seoDescription` per service (zero cannibalization across `custom furniture`, `procurement process`, `project management`, `turnkey construction`, and `supervision`; zero official-dealer claims).
  - Structured `scopeHeading` (`<h2>`) and 3 detailed capability cards (`<h3>` + copy) per service referencing relevant Dubai authorities (`DM`, `Trakhees`, `DDA`, `DEWA`, `Civil Defence`, `Emaar`, `Nakheel`) and communities where applicable.
  - Contextual internal cross-links rendered as `.detail__links` / `.detail__link-pill` (`min-height: 44px` tap targets, full LTR/RTL arrow mirroring).
  - Service-specific 3-item `<FAQ>` block (`raw.faq`) paired with dynamically generated `FAQPage` JSON-LD (`buildFaqPageNode`) inside `<Seo jsonLd={[Service, FAQPage]} />`.

### 3.2 Guarantees & Compliance (`src/pages/Guarantees.jsx`)
- Replaced legacy Ukrainian standard label (`ДБН` / `DBN`) with **`DM, Trakhees & DDA — Dubai code compliance`** across `uk`, `en`, `ru`, `ar`.
- Upgraded `<Seo>` title (`<= 62` chars) & description around 5-year contractual warranty, fixed BOQ estimate, and UAE compliance.
- Added 3 contextual `.detail__link-pill` cross-links below certifications pointing to `/services/supervision`, `/services/turnkey-construction`, and `/estimate`.

### 3.3 Core Page Metadata, FAQ & Copy (`Seo.jsx`, `Services.jsx`, `About.jsx`, `Estimate.jsx`, `Projects.jsx`, `Contacts.jsx`, `faq.js`, `site.js`)
- Refined Arabic home default title and 4-language descriptions in [`src/components/Seo.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/Seo.jsx) while keeping canonical root `/` title synchronized.
- Upgraded metadata on [`Services.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Services.jsx), [`About.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/About.jsx), [`Estimate.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Estimate.jsx), [`Projects.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Projects.jsx), and [`Contacts.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Contacts.jsx) (all preserving verified Dubai NAP in Contacts).
- Enriched [`src/data/faq.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/faq.js) (`warranty` -> `/guarantees`; `permits` -> `DM / Trakhees / DDA / DEWA / Civil Defence / Emaar / Nakheel` + `/services/project-management`) and [`src/data/site.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/site.js) (`aboutTeaser.text`).

---

## 4. Build & Quality Verification Results

All checks below ran **after** the final code edit on the rebuilt bundle (`dist/`) served locally at `http://127.0.0.1:4199/`.

1. **Production Build & Static Prerender (`npm run build`):**
   - Exit code `0` (Vite client `5.58s` + SSR `1.83s` + `prerender.mjs`).
   - Output: **`1290` prerendered static HTML pages** (including `258` `/ar/*` RTL pages) and **`1032` localized sitemap URLs** with mutual `hreflang` alternates (`hreflang="uk"` mapped to `/ua/`).
2. **`website-quality-toolkit` Verification:**
   - `qa:seo` (`0` issues, `passed: true`) on `/en/services/turnkey-construction`, `/en/guarantees`, and `/ar/services/turnkey-construction`.
   - `qa:links` (`0` broken links, `passed: true`) across `58` unique URLs on `/en/services/turnkey-construction` and `39` unique URLs on `/en/guarantees`.
   - `qa:mobile`: confirmed `0` horizontal overflow, `0` console/network failures, and valid tap targets across `320–430px` portrait/landscape; flagged below-the-fold deferred native `loading="lazy"` `<img>` elements at `y=0` before scrolling (verified separately after scrolling in Playwright below).
3. **Cross-Browser Playwright Audit (`qa_phase03.mjs` — Chromium & WebKit):**
   - **`65 / 65` checks passed (`0` failures)** across `24` key `EN / RU / UA / AR` routes (`desktop-1440`, `mobile-390`, `mobile-320` narrow stress test, plus iOS WebKit checks on `turnkey-construction` EN/AR and `guarantees`).
   - **Title & Meta Hygiene:** `24 / 24` unique `<title>` tags (`53–71` chars), `<meta description>` (`111–180` chars), strict single `<h1>` (`h1Count === 1`) per page, valid `dir="rtl"` on all `/ar/*` routes.
   - **Schema & Content Assertions:** `FAQPage` JSON-LD present on all checked `/services/*`, `/services`, and `/` routes; `3` `.detail__scope-card` blocks per service; `0` occurrences of legacy `DBN`/`ДБН` on `/guarantees`; `DM / Trakhees / DDA` verified on `/guarantees`.
   - **Responsive, Media & Runtime Hygiene:** `maxOverflowX: 0`, `totalBrokenImgs: 0` (after scroll), `totalConsoleErrs: 0`, `totalFailedReqs: 0`, `totalBadStatuses: 0`, `.detail__link-pill` min height `45px` (`>= 44px`), `.faq__q` min height `66px`.
4. **Pre-Deploy Desktop / Tablet / Mobile Sweep (`qa_tablet_mobile_matrix.mjs` — Chromium & WebKit):**
   - **`100` checks across 10 viewports** (`1920×1080`, `1440×900`, `768×1024`, `1024×768`, `820×1180`, `1180×820`, `430×932`, `390×844`, `375×667`, `320×568`): `maxOverflowX: 0`, `minPillHeight: 45px`, `0` console/network errors across all 100 runs.
   - Isolated WebKit `768×1024` timing note on fast `90ms` programmatic scroll left 8 below-fold lazy `<img>` elements undecoded during the first sweep; direct `scrollIntoViewIfNeeded()` WebKit re-verification confirmed **`12 / 12` images loaded (`HTTP 200`, `broken: []`, `22` `/img/` requests, `0` errors >= 400)**.
   - Copy safety re-audit verified removal of unverified service wording (`FIDIC`, `DIP` district warehouse, `clinics`, `Lutron`/`DALI-2`/`24V`/laser hardware claims) prior to production release.
   - Zero proposed specialized pages (`17`) or future locale trees (`11`) in `dist/sitemap.xml` (`0` matches).

---

## 5. Deployment Status & Next Step Recommendations

- **Current Status:** All Phase 03 CSV deliverables (`SEO_KEYWORDS_600.csv`, `SEO_TOP_100_KEYWORDS.csv`, `SEO_PAGE_MAP.csv`, `GOOGLE_DEMAND_EVIDENCE_2026-12-28.md`), source edits, rebuilt `dist/` output, and QA checks are completed and staged locally (`http://127.0.0.1:4199/`). Live production (`https://thewallbuilding.com/`) was kept at the previously approved visual-check snapshot (`1790fd2525eb20ee00b21e77a2295a7d84324b4f`) pending owner visual confirmation.
- **Recommended Next Sequence (upon owner sign-off):**
  1. Commit and push Phase 03 SEO changes (`src/` + `SEO_AUDIT/`) to `main` and deploy `dist/` + server cache purge to `https://thewallbuilding.com/`.
  2. Review and approve priority `PROPOSED New Page (Active Locales)` URLs from `SEO_PAGE_MAP.csv` (starting with `/en/services/villa-renovation-dubai`, `/en/services/apartment-renovation-dubai`, `/en/services/villa-construction-dubai`, `/en/services/owners-representative-dubai`, `/en/locations/palm-jumeirah`, `/en/locations/emirates-hills`, and B2B `/en/b2b-procurement-ffe-ose`).
  3. Run formal native Google Keyword Planner + Search Console validation before unlocking any of the 11 proposed future locale trees.
