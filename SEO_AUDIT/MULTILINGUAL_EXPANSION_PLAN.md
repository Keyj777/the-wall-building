# THE WALL BUILDING — MULTILINGUAL EXPANSION PLAN (9 LANGUAGES)

**Goal:** Expand `https://thewallbuilding.com/` cleanly from 4 languages (`EN`, `RU`, `UA/uk`, `AR`) to **9 full production languages** (`EN`, `RU`, `UA/uk`, `AR`, `DE`, `FR`, `NL`, `ZH/zh-Hans`, `TR`) with **independent dynamically loaded language dictionaries** (zero bundle bloat), full 196-brand + 25-category procurement localization, luxury responsive 9-language switcher, script-safe typography, international `hreflang`/sitemap SEO, 9-language semantic map (with Dutch research), and comprehensive Chromium + WebKit QA across 9 viewports.

---

## Global Constraints
- Budget: **0 AED** (zero paid tools/ads/SaaS).
- Approved design aesthetic, 1-second `Loader`, `TASK-004` images, GA4 `G-P20XGXD9G3`, Telegram/WhatsApp integrations preserved.
- URLs: preserve existing `/`, `/ua/`, `/ru/`, `/en/`, `/ar/`; add `/de/`, `/fr/`, `/nl/`, `/zh/`, `/tr/` cleanly without IP auto-redirect.
- `hreflang`: `en`, `ru`, `uk` (URL `/ua/`), `ar-AE`, `de`, `fr`, `nl`, `zh-Hans` (URL `/zh/`), `tr`, plus `x-default`.
- Dynamic loading: active locale chunks ONLY; zero mixing of languages; preserve all manufacturer & model names untouched.
- **No production deploy** until owner visually inspects local preview + reports.

---

## Architecture Decomposition
1. **Per-Language Dictionary Layout (`src/locales/`):**
   - `src/locales/ui/<lang>.js` (`9` files): i18next chrome (`nav`, `footer`, `cta`, `labels`, `form`, `cookie`, `sections`, `testimonials`, `faq`, `loaderTagline`, `specForm`, `specModal`, `errorBoundary`, `seoDefaults`, `serviceDetail`, `brandDetail`).
   - `src/locales/core/<lang>.js` (`9` files): site, services, serviceSeoContent, faq (`12` + geo), projects (`12`), journal (`7`), team (`4`), testimonials (`30`), brandsMeta, procurementCategories (`25` + meta), brandDrafts, serviceRelatedBrands, plus page-specific headings/sections.
   - `src/locales/catalog/<lang>.js` (`9` files): index summaries/aliases/productTypes/country/origin/leadTime for 196 brands (loaded cleanly on catalog/brand routes).
   - `src/locales/brandDetails/<categorySlug>/<lang>.js` (`25 × 9 = 225` chunks): full editorial copy per single category + single active language.
   - Canonical structural base files keep English (`en`) as fallback schema, stripping `uk`/`ru`/`ar` inline blobs from base chunks so runtime JS footprint **decreases** relative to 4-lang build while supporting **9 languages**.

2. **Runtime & Static Prerender (`vite build` + `prerender.mjs`):**
   - `src/lib/locale.js` + `src/lib/localeStore.js` + `src/lib/localize.js`: active-locale pack loader via `import.meta.glob`, keyed + content resolution, `<html lang="..." dir="...">` (`zh-Hans` for `/zh/`, `rtl` ONLY for `/ar/`).
   - `src/main.jsx`: awaits `preloadRouteChunk` + `ensureLocaleLoaded(lang, pathname)` before hydrating SSR HTML.
   - `scripts/prerender.mjs`: iterates all 9 URL prefixes grouped by language (`~2,322` static HTML pages + `404.html` + `sitemap.xml` with `9` mutual `hreflang` + `x-default`).

3. **9-Language Switcher (`LanguageToggle.jsx` + `_ui.scss`):**
   - Compact dark-glass trigger in Header (`EN ▾` with subtle architectural globe/chevron) -> zero horizontal overflow at `320px`, zero nav collisions on Desktop.
   - Accessible popover (`role="menu"`, `aria-expanded`, Escape/click-outside/Arrow keys, `>= 44px` tap targets, RTL-safe alignment) listing all 9 languages with **native script names** (`English`, `Русский`, `Українська`, `العربية`, `Deutsch`, `Français`, `Nederlands`, `简体中文`, `Türkçe`), active gold highlight, and progressive `<a href>` preserving exact subpage path + `localStorage` choice.

4. **Typography (`_fonts.scss` + `_typography.scss`):**
   - Montserrat (`latin`, `latin-ext`, `cyrillic`, `cyrillic-ext`) handles DE/FR/NL/TR/EN/RU/UK; verify Turkish `İ ı Ğ ğ Ş ş` & French `Œ œ Ÿ` rendering.
   - Dedicated `html[lang^="zh"]` rule (Montserrat for Latin/brand numbers + `'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif`, `0` uppercase transform, comfortable line-height & letter-spacing).
   - `html[lang="de"]`, `html[lang="nl"]` safe word wrapping (`hyphens: auto; overflow-wrap: break-word`) preventing 320px overflow on compound words.

5. **Verification & Reporting Deliverables (`SEO_AUDIT/`):**
   - `MULTILINGUAL_EXPANSION_REPORT.md`
   - `TRANSLATION_COMPLETENESS_REPORT.csv`
   - `INTERNATIONAL_SEO_REPORT.md`
   - `MULTILINGUAL_QA_REPORT.md`
   - `SEO_KEYWORD_LANGUAGE_MAP.csv`
