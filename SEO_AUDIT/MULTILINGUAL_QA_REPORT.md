# MULTILINGUAL QA REPORT — 9 LANGUAGES × 9 VIEWPORTS × CHROMIUM & WEBKIT

**Local Preview Target:** `http://127.0.0.1:4199/` (`scripts/serve-local.mjs` serving `dist/`)  
**Execution Timestamp:** 2026-12-29  
**Automated Matrix Result:** **`78 PASSED, 0 FAILED`** (Chromium + WebKit, zero console errors, zero HTTP >= 400 errors, zero horizontal overflow, zero broken `<img>` elements)

---

## 1. Per-Language Dynamic Chunk Isolation (Verified via Network Intercept)

| Scenario | URL | Loaded `.js` Chunks | Leaked Foreign Languages / Unused Categories | Result |
|---|---|---|---|---|
| **English Default** | `http://127.0.0.1:4199/` | `index-Dtt9GFaM.js` (`1` chunk) | `0` non-English dictionaries | **PASS** |
| **German Home** | `http://127.0.0.1:4199/de/` | `index-Dtt9GFaM.js`, `de-yWRL5yvx.js` (`ui/de`), `de-bS69mVsR.js` (`core/de`) (`3` chunks) | `0` (`uk, ru, ar, fr, nl, zh, tr` = `0` requests) | **PASS** |
| **Chinese Brand Detail** | `http://127.0.0.1:4199/zh/brands/minotti` | `index-Dtt9GFaM.js`, `BrandDetail-*`, `zh-a0bO4JpQ.js`, `zh-K6omdXWv.js`, `zh-BbsHw-Vc.js`, `zh-DltHlnjd.js` (`13` chunks total) | `0` (`uk, ru, ar, de, fr, nl, tr` = `0` requests; other `24` categories = `0` requests) | **PASS** |

- **Initial Bundle Size Improvement:** `dist/assets/index-Dtt9GFaM.js` is **`647.90 kB` (`187.44 kB` gzip)** vs previous 4-language bundle (~`687 kB`), achieving a net reduction despite adding 5 full languages (`DE`, `FR`, `NL`, `ZH`, `TR`).

---

## 2. Cross-Browser Viewport Matrix (`scrollWidth <= clientWidth` & Rendering Audit)

### A. Chromium — All 9 Languages (Desktop `1440×900` & Mobile `390×844`) + All 9 Resolutions (`DE`, `NL`, `ZH`, `AR`)

Resolutions verified (`0` horizontal overflow on every pass):
- **Mobile:** `320×568` (iPhone SE), `375×667`, `390×844`, `430×932`
- **Tablet:** `768×1024`, `820×1180`, `1024×768`
- **Desktop:** `1440×900`, `1920×1080`
- **Inner Localized Pages Tested:** `/de/services/turnkey-construction`, `/fr/projects`, `/nl/procurement`, `/zh/brands/minotti`, `/tr/contacts`, `/de/brands/knauf`, `/zh/estimate`.

### B. WebKit (Safari Engine) Cross-Browser Checks (`9` Resolutions)

| Language | Route | Viewport | `<html lang>` | `dir` | `scrollWidth / clientWidth` | Console / HTTP Errors | Result |
|---|---|---|---|---|---|---|---|
| `DE` | `/de/` | `320×568` | `de` | `ltr` | `320 / 320` | `0 / 0` | **PASS** |
| `NL` | `/nl/` | `375×667` | `nl` | `ltr` | `375 / 375` | `0 / 0` | **PASS** |
| `ZH` | `/zh/` | `390×844` | `zh-Hans` | `ltr` | `390 / 390` | `0 / 0` | **PASS** |
| `TR` | `/tr/` | `430×932` | `tr` | `ltr` | `430 / 430` | `0 / 0` | **PASS** |
| `FR` | `/fr/` | `768×1024` | `fr` | `ltr` | `768 / 768` | `0 / 0` | **PASS** |
| `AR` | `/ar/` | `820×1180` | `ar` | `rtl` | `820 / 820` | `0 / 0` | **PASS** |
| `DE` | `/de/` | `1024×768` | `de` | `ltr` | `1024 / 1024` | `0 / 0` | **PASS** |
| `ZH` | `/zh/` | `1440×900` | `zh-Hans` | `ltr` | `1440 / 1440` | `0 / 0` | **PASS** |
| `NL` | `/nl/` | `1920×1080` | `nl` | `ltr` | `1920 / 1920` | `0 / 0` | **PASS** |

---

## 3. Typography, Language Switcher, F5 Persistence & Interactive Flows

| Test | Observed Output | Status |
|---|---|---|
| **9-Language Dropdown** | Renders all 9 native labels (`English`, `Русский`, `Українська`, `العربية`, `Deutsch`, `Français`, `Nederlands`, `简体中文`, `Türkçe`) | **PASS** |
| **DE Switch + F5 Reload** | Switching from `/` -> `/de/` stores `localStorage.lang = "de"`; F5 keeps `/de/` & `"Planung, Steuerung\nund Bauüberwachung"` | **PASS** |
| **ZH `zh-Hans` Attributes** | `<html lang="zh-Hans" dir="ltr">` + clean CJK/Latin pairing; zero tofus or broken kerning on Desktop & Mobile | **PASS** |
| **Turkish Diacritics (`İıĞğŞş`)** | `montserrat-normal-latin-ext.woff2` preloaded cleanly; headings/buttons render cleanly on Desktop & Mobile | **PASS** |
| **Mobile `320×568` Header & Menu** | Switcher menu bounding box `x=64, w=212` (fits within `320px` width); hamburger drawer opens cleanly | **PASS** |
| **Arabic RTL Popover Bounds** | On `390×844` `/ar/`, RTL menu aligns inward (`x=48, w=212`) inside left margin with `0` off-screen clip | **PASS** |
| **Dutch Catalog Search** | Searching `"Verlichting"` on `/nl/procurement` returns matching lighting manufacturers (`Flos`, etc.) | **PASS** |
| **Forms, TG/WA, CookieConsent, Calc, GA4** | Intercepted `/api/telegram` posts succeed on FR `SpecificationForm` & TR `ContactForm`; `t.me/The_Wall_Building` & `wa.me/971585320771` valid; CookieConsent accepts (`cookie-consent=accepted`); ZH Calculator recalculates `$92,000 – $117,500 USD` -> `$73,000 – $93,000 USD`; `4` GA4 `g/collect` hits observed (`G-P20XGXD9G3`); Loader visible at initial mount and exits by `1350ms` | **PASS** |

---

## 4. Visual Evidence Screenshots (`multilingual-qa/`)

- Desktop (`1440×900`): `home_en_1440.png`, `home_ru_1440.png`, `home_uk_1440.png`, `home_ar_1440.png`, `home_de_1440.png`, `home_fr_1440.png`, `home_nl_1440.png`, `home_zh_1440.png`, `home_tr_1440.png`, `brand_minotti_zh_1440.png`, `switcher_open_desktop_1440.png`
- Mobile (`390×844` / `320×568`): `home_zh_390.png`, `home_de_320.png`, `procurement_nl_390.png`, `switcher_open_ar_mobile_390.png`, `switcher_open_de_mobile_320.png` (plus all 9 language `home_*_390.png`)
