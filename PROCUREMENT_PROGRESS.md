# Procurement Catalog Implementation Progress

Branch: `feature/procurement-catalog`
Production (`main` / VPS `31.131.24.253`): untouched (per pre-release hold until content & media readiness review)

## Target Scale
- Categories: **25** (`100` localized category pages across `ua`, `ru`, `en`, `ar`)
- Manufacturers: **196** (`784` localized brand pages across `ua`, `ru`, `en`, `ar`)
- Core Direction Pages: **8** (`/procurement` & `/brands` × 4 languages)
- Total Direction Pages Target: **892**

## Stage Log

### Stage 0 — Foundation & Approved Design (`19eb846`)
- Status: **Completed & Committed**
- Scope: `/procurement` approved UI, 25 categories taxonomy, 7 pilot brands (`minotti`, `fendi-casa`, `gessi`, `flos`, `blum`, `hettich`, `hafele`), 4-lang localization (`ua`, `ru`, `en`, `ar` RTL), Specification upload modal/form, WebKit + Chromium QA, `PROCUREMENT_IMAGE_REQUIREMENTS.md`.

### Stage 1 — First 25 Manufacturers (`7 -> 25`, +18 flagship houses)
- Status: **Completed, QA Verified & Committed**
- Published Count: **25 / 196** (`171` awaiting expansion in Stages 2–4)
- Newly Added Brands (18):
  - Architectural & Living Systems (`premium-furniture`): `molteni-c`, `poliform`, `bb-italia`
  - Kitchens (`kitchens`): `boffi`, `bulthaup`, `valcucine`
  - Lighting (`lighting`): `artemide`, `occhio`, `lutron`
  - Sanitaryware (`sanitaryware`): `dornbracht`, `axor`, `toto`
  - Furniture Hardware (`furniture-hardware`): `grass`
  - Stone & Surfaces (`stone-surfaces`): `cosentino`, `antolini`
  - Ultra-Luxury (`ultra-luxury`): `armani-casa`
  - Dressing Systems (`dressing-systems`): `rimadesio`
  - Home Appliances (`home-appliances`): `gaggenau`
- Architecture & Fixes Verified:
  - Per-category lazy-loaded brand detail modules (`src/data/brandDetails/*.js`) + synchronous SSR JSON hydration (`<script id="__TWB_BRAND__">`)
  - Architectural Blueprint Specification Plate (`BrandVisualPlate`) for brands queued for Google Flow photography (0 duplicate photos across catalog)
  - Automated catalog validation & index sync (`scripts/sync-catalog-index.mjs`)
  - Merged `indexEntry` + `detail` cleanly in `BrandDetail.jsx` so derived `categoryLabel` renders in all 4 languages (`<span class="section-head__kicker">` & badge strings)
  - Hardened all visible interactive controls (`procurement-search__input`, `cookie__more`, category filters, links) to strictly `>= 44×44 px`
- Verification Result:
  - Build: Vite client `4.50s`, SSR `1.85s`, `435` prerendered HTML pages (`87` `/ar/*` RTL), `349` sitemap URLs (`0` missing files on disk, `100/100` brand JSON payloads, `0` brand SEO errors).
  - Playwright: Chromium (`1440`, `768`, `390`, `320`) + WebKit (`1440`, `390`) — `0` overflow, `0` broken images, `0` console/network errors, `0` visible interactive elements `< 44×44 px`.

### Stage 2 — Expand to 50 Manufacturers (`25 -> 50`, +25 brands)
- Status: **In Progress**

### Stage 3 — Expand to 100 Manufacturers (`50 -> 100`, +50 brands)
- Status: Pending

### Stage 4 — Complete 196 Manufacturers (`100 -> 196`, +96 brands, `draft = 0`)
- Status: Pending
