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
- Status: **In Progress**
