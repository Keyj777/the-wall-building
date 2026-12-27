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

### Stage 1 — First 25 Manufacturers (`9592b6f`)
- Status: **Completed, QA Verified & Committed**
- Published Count: **25 / 196** (`171` drafts remaining)
- Brands Added (`18`): `molteni-c`, `poliform`, `bb-italia`, `boffi`, `bulthaup`, `valcucine`, `artemide`, `occhio`, `lutron`, `dornbracht`, `axor`, `toto`, `grass`, `cosentino`, `antolini`, `armani-casa`, `rimadesio`, `gaggenau`.

### Stage 2 — Expand to 50 Manufacturers (`25 -> 50`, +25 brands)
- Status: **Completed, Verified & Committed**
- Published Count: **50 / 196** (`146` drafts remaining)
- Newly Added Brands (`25`, codes `26`–`50`):
  - Architectural & Living Systems (`premium-furniture`): `flexform`, `cassina`, `giorgetti`, `baxter`, `maxalto`, `living-divani`, `porro`, `riva-1920`
  - Kitchens (`kitchens`): `siematic`, `poggenpohl`, `scavolini`, `arclinea`, `dada`, `ernestomeda`, `pedini`
  - Lighting (`lighting`): `vibia`, `delta-light`, `iguzzini`, `foscarini`, `tom-dixon`, `bocci`, `lasvit`, `preciosa`, `louis-poulsen`, `davide-groppi`
- Build & QA Result:
  - Vite client `4.02s`, SSR `1.07s`, `560` prerendered HTML pages (`112` `/ar/*` RTL), `449` sitemap URLs (`200` brand detail pages × `__TWB_BRAND__`), `0` errors.
  - Optimized `sync-catalog-index.mjs` index payload (stripped duplicate `tagline`/`subcategories` fields).

### Stage 3 — Expand to 100 Manufacturers (`50 -> 100`, +50 brands)
- Status: **Completed, Verified & Committed**
- Published Count: **100 / 196** (`96` drafts remaining across remaining `home-appliances` + 15 technical/finishing categories)
- Newly Added Brands (`50`, codes `51`–`100`):
  - Sanitaryware (`sanitaryware`, `51`–`61`): `hansgrohe`, `grohe`, `fantini`, `vola`, `thg-paris`, `kohler`, `duravit`, `villeroy-boch`, `antoniolupi`, `agape`, `cea-design`
  - Furniture Hardware (`furniture-hardware`, `62`–`66`): `salice`, `fgv`, `kessebohmer`, `vauth-sagel`, `sugatsune`
  - Stone & Surfaces (`stone-surfaces`, `67`–`73`): `dekton`, `silestone`, `neolith`, `caesarstone`, `sapienstone`, `lapitec`, `technistone`
  - Ultra Luxury (`ultra-luxury`, `74`–`83`): `bentley-home`, `visionnaire`, `roberto-cavalli-home`, `versace-home`, `dolce-gabbana-casa`, `henge`, `boca-do-lobo`, `turri`, `longhi`, `rugiano`
  - Designer Furniture (`designer-furniture`, `84`–`91`): `poltrona-frau`, `edra`, `roche-bobois`, `cappellini`, `knoll`, `vitra`, `walter-knoll`, `ligne-roset`
  - Dressing Systems (`dressing-systems`, `92`–`94`): `lema`, `misuraemme`, `pianca`
  - Home Appliances (`home-appliances`, `95`–`100`): `miele`, `sub-zero`, `wolf`, `v-zug`, `smeg`, `liebherr`
- Build & QA Result:
  - Vite client + SSR `1.09s`, `810` prerendered HTML pages (`162` `/ar/*` RTL), `649` sitemap URLs (`400/400` brand detail pages × `__TWB_BRAND__`), `0` errors.
  - Verified Playwright Chromium (`1440` & `390`) across `/ru/brands`, `/ar/brands`, `/ua/brands/knoll`, `/ua/procurement/designer-furniture`, `/ru/brands/hansgrohe`, `/ru/brands/dekton`, `/ar/brands/visionnaire`, `/en/brands/miele`, `/en/brands/sub-zero`, `/ru/brands/lema`, `/en/brands/v-zug`: `100` catalog cards, `0` horizontal overflow, `0` console/network errors.

### Stage 4 — Complete 196 Manufacturers (`100 -> 196`, +96 brands, `draft = 0`)
- Status: **Completed, Verified & Committed**
- Published Count: **196 / 196** (`0` drafts remaining across all `25` categories)
- Newly Added Brands (`96`, codes `101`–`196`):
  - Home Appliances completion (`home-appliances`, `101`–`103`): `siemens`, `bosch`, `fisher-paykel`
  - Tiles & Porcelain (`tiles-porcelain`, `104`–`113`): `marazzi`, `atlas-concorde`, `florim`, `mutina`, `bisazza`, `sicis`, `emilceramica`, `porcelanosa`, `aparici`, `laminam`
  - Parquet & Flooring (`parquet-flooring`, `114`–`121`): `kahrs`, `boen`, `listone-giordano`, `bauwerk`, `coswick`, `wood-bee`, `admonter`, `mafi`
  - Doors & Partitions (`doors-partitions`, `122`–`127`): `lualdi`, `barausse`, `garofoli`, `adl`, `eclisse`, `scrigno`
  - Door Hardware (`door-hardware`, `128`–`134`): `olivari`, `fsb`, `colombo-design`, `valli`, `d-line`, `dormakaba`, `assa-abloy`
  - Windows & Facade Systems (`windows-facades`, `135`–`143`): `schuco`, `reynaers`, `technal`, `aluprof`, `cortizo`, `jansen`, `vitrocsa`, `sky-frame`, `minimal-windows`
  - Outdoor Furniture (`outdoor-furniture`, `144`–`152`): `kettal`, `roda`, `tribu`, `dedon`, `paola-lenti`, `talenti`, `royal-botania`, `ethimo`, `gandia-blasco`
  - Smart Home (`smart-home`, `153`–`157`): `crestron`, `control4`, `savant`, `gira`, `jung`
  - Electrical & Wiring (`electrical`, `158`–`161`): `schneider-electric`, `abb`, `legrand`, `bticino`
  - HVAC & Ventilation (`hvac`, `162`–`166`): `daikin`, `mitsubishi-electric`, `carrier`, `trane`, `lg`
  - Plumbing & Water Systems (`plumbing-water`, `167`–`171`): `geberit`, `rehau`, `viega`, `uponor`, `tece`
  - Construction Materials (`construction-materials`, `172`–`176`): `knauf`, `sika`, `mapei`, `saint-gobain`, `weber`
  - Decorative Coatings (`decorative-coatings`, `177`–`180`): `oikos`, `novacolor`, `san-marco`, `giorgio-graesan`
  - Wallpaper & Textiles (`wallpaper-textiles`, `181`–`186`): `dedar`, `elitis`, `rubelli`, `zoffany`, `pierre-frey`, `arte`
  - Pools & SPA (`pools-spa`, `187`–`191`): `jacuzzi`, `astralpool`, `hayward`, `pentair`, `klafs`
  - Audio & Home Cinema (`audio-home-cinema`, `192`–`196`): `bang-olufsen`, `bowers-wilkins`, `sonos`, `bose`, `focal`
- Build & Verification:
  - Fixed schema uniformity across Waves 4B/4C/4D (`materialsAndTech.specs`, `applications.spaces`) and guarded optional `.intro` paragraphs in `BrandDetail.jsx`.
  - `node scripts/sync-catalog-index.mjs` -> `196` published brands verified (`0` duplicates, full 4-lang integrity).
  - `npm run build` -> Vite client `3.64s`, SSR `1.62s`, `1290` prerendered HTML pages (`258` `/ar/*` RTL), `1033` sitemap URLs (`uk`, `ru`, `en`, `ar-AE`, `x-default`).
  - Verified all **`892` direction pages** (`8/8` core, `100/100` categories, `784/784` brand pages with `__TWB_BRAND__`, canonical, H1, mutual hreflang).
  - Zero production deployment (`main` / VPS `31.131.24.253` untouched pending approval).

### Final QA, Registry & Mobile Grid Fix (Post-Stage 4)
- Status: **Completed & Committed**
- **Unified Visual Asset Registry (`PROCUREMENT_IMAGE_REGISTRY.md`):**
  - Full production inventory across **1** main hero, **25** categories (`1024×1024`, `25/25` distinct temp assets, zero intra-category duplicates) and **196** manufacturers (`7` `existing_photo` pilot houses + `189` `needs_google_flow` houses using unique `BrandVisualPlate` SVG schematics, zero duplicate photos across `008..196`).
  - Audited **17** cross-entity temporary image overlaps (`main hero` + `25 categories` vs `7 pilot brands`) and organized **Waves G0–G4** Google Flow generation queue (without running paid image generation).
- **Mobile CSS Grid Overflow Fix (`_procurement.scss`, `_brands.scss`):**
  - Caught via visual screenshot inspection on `/ru/procurement/pools-spa@390x844`: `repeat(2, 1fr)` without `minmax(0, 1fr)` expanded mobile right-column category tiles (`203px`/`210px`) when all 25 categories were rendered with long terms (`электроустановочные`), clipping right-column arrows inside section wrappers.
  - Updated `.procurement-cats`, `.procurement-brands__grid`, `.procurement-sourcing__cards`, and `.brands-grid` to `minmax(0, 1fr)` with `min-width: 0` + `overflow-wrap: anywhere` / `hyphens: auto` and mobile `@media (max-width: 479px)` title sizing (`0.82rem–0.94rem`).
  - Rebuilt (`vite build` + `vite build --ssr` + `1290` prerendered HTMLs + `1033` sitemap URLs) and verified `clippedCount: 0` (`150/150` at `320px`, `163/163` at `375px`, `170/170` at `390px` across `ru/ua/en/ar`, `189/189` at `430px`, `384/384` at `1440px`, plus WebKit `390×844` `clipped: 0`).
- **Final Cross-Browser & Functional QA (`qa-final-196.mjs`):**
  - **Chromium (`9` viewports):** `320×568`, `375×667`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1280×720`, `1440×900`, `1920×1080` -> `0` horizontal overflow, `0` broken images, `1` `<h1/>` per page, `0` console/page/HTTP errors.
  - **Touch Targets (`>= 44×44 px`):** `0` visible UI touch targets under `44×44 px` across `/ru/procurement` (`0`), `/ru/procurement/pools-spa` (`0`); `/ru/brands`, `/ru/brands/focal`, `/ar/brands/klafs` flagged only `1` hidden `<input class="visually-hidden">` (`1×1 px` offscreen accessible file input paired with full-size `Select files` dropzone).
  - **Catalog & Search:** All `25/25` category routes returned `200`, active index `01..25`, `overflowX = 0`; `/ru/brands` rendered all `196` manufacturer cards; multi-stage live search (`Blum`, `Poliform`, `Lasvit`, `Sub-Zero`, `Marazzi`, `Schüco`, `Crestron`, `Knauf`, `Dedar`, `KLAFS`, `Focal`, `Bang & Olufsen`, plus empty state) passed `100%`.
  - **Arabic `/ar/*` RTL & `F5` Reload:** Verified `dir="rtl"`, `0` overflow on Desktop `1440×900` & Mobile `390×844`, `F5` persistence on `/ua/procurement/pools-spa` & `/ar/brands/klafs`.
  - **Specification Upload & Live `TEST` Telegram Delivery:** Validated client rejection of `.txt` (`Формат не поддерживается`), attached `.pdf` spec, submitted `TEST QA` lead through `/api/telegram` returning `HTTP 200` (`{"success":true,"message":"Sent successfully","filesCount":1}`), and cleaned temporary server uploads.
  - **WebKit (`3` viewports):** `1440×900`, `768×1024`, `390×844` passed with `0` overflow, `0` broken images, `0` console/network errors, interactive category filter verified (`Focal` card visible).
  - **Firefox:** Blocked from launching in headless OS sandbox (`browserType.launch: Failed to launch the browser process`) — reported honestly as sandbox-blocked.
