# THE WALL BUILDING — 9-LANGUAGE PRODUCTION DEPLOYMENT REPORT

**Project:** `https://thewallbuilding.com/`  
**Deployment Timestamp:** `2026-12-29T10:19Z` (`2026-12-29 14:19 +04`)  
**Release Commit SHA (`main` & `integration/agent-bridge`):** `126805daa9d92a283152256f8cd4067d6451a0d6`  
**Scope:** 9 languages (`EN`, `RU`, `UA`, `AR`, `DE`, `FR`, `NL`, `ZH`, `TR`), `2,580` prerendered HTML routes (`2,581` HTML files incl. `404.html`), `2,322` indexable URLs in `sitemap.xml` (`/en/` `noindex`). Budget: `0 AED`.

---

## 1. Pre-Deploy Backup, Git & Atomic Rollout

| Item | Verified State |
|---|---|
| **Git Branches Pushed** | `origin/main` (`5319da7..126805d`) & `origin/integration/agent-bridge` (`9348369..126805d`) |
| **VPS Backup Directory** | `/var/www/thewallbuilding.com/backups/pre-multilingual-9lang-20261229/` |
| **Backup Contents Verified** | `dist.tar.gz` (`306,556,417 B`), `rollback.sh` (`656 B`, executable), `thewallbuilding.com.conf` (`4,611 B`), `twb-security-headers.conf` (`1,516 B`) |
| **Atomic Deploy Target** | `/var/www/thewallbuilding.com/dist` via `rsync` -> `dist.staging` -> atomic directory swap |
| **Post-Swap Nginx Check** | `nginx: configuration file /etc/nginx/nginx.conf test is successful` + `systemctl reload nginx` |
| **Live Server Artifact Counts** | `DEPLOY_LIVE_HTML=2581` (`2,580` pages + `/404.html`), `DEPLOY_LIVE_SITEMAP_URLS=2322` |

**Emergency Rollback Command (VPS):**
```bash
ssh root@31.131.24.253 "bash /var/www/thewallbuilding.com/backups/pre-multilingual-9lang-20261229/rollback.sh"
```

---

## 2. Live HTTP, SEO, Headers & Endpoints Verification

Executed directly against `https://thewallbuilding.com/` after production swap:

- **9-Language Root Routes (`HTTP 200`):** `/`, `/ru/`, `/ua/`, `/ar/`, `/de/`, `/fr/`, `/nl/`, `/zh/`, `/tr/`
- **Sampled Inner New-Language Routes (`HTTP 200`):** `/de/services/turnkey-construction`, `/nl/procurement`, `/zh/brands/minotti`
- **Crawler & Sitemap Assets (`HTTP 200`):** `/robots.txt`, `/sitemap.xml` (`2,322` `<url>` entries)
- **Soft 404 Protection (`HTTP 404`):** `https://thewallbuilding.com/nonexistent-9lang-check-20261229` -> `HTTP 404`
- **Legacy `/en/` Alias (`noindex`):** `https://thewallbuilding.com/en/` contains `noindex`
- **Lead Form Backend Health (Zero Spam Test):** `POST https://thewallbuilding.com/api/telegram` `{}` -> `HTTP 400` (`{"error":"Missing required contact fields"}`)
- **Toolkit `qa:headers` (`https://thewallbuilding.com/`):** `PASSED` (`findingsCount: 0`, `HTTP 200, redirects=0, cache="no-cache, must-revalidate", encoding=gzip`)
- **Toolkit `qa:seo` (`/`):** `PASSED` (`findingsCount: 0`, `title="The Wall Building — Turnkey Villa C", h1=1, desc=ok, altMissing=0`)
- **Toolkit `qa:seo` (`/de/`):** `PASSED` (`findingsCount: 0`, `title="The Wall Building — Luxus-Villenbau", h1=1, desc=ok, altMissing=0`)
- **Toolkit `qa:links` (`/`):** `PASSED` (`findingsCount: 0`, `Checked 57 unique URL(s); 0 broken`)

---

## 3. Live Production Lighthouse Benchmarks (3 Runs per Form Factor)

Measured cleanly on live HTTPS + HTTP/2 + Nginx gzip without concurrent browser load:

### A. Root Page — `https://thewallbuilding.com/`
- **Report:** `/Users/mr.sazonov/Developer/website-quality-toolkit/reports/thewallbuilding.com/2026-12-29_14-24-52/`
- **Mobile (`3` runs):** Performance **`96`** (`95–98`, runs `[95, 98, 96]`) | Accessibility **`100`** | Best Practices **`100`** | SEO **`100`** | Lab LCP **`1180 ms`** (`1103–1228 ms`) | CLS **`0.0004`** (`0.0004–0.0045`) | Lab TBT **`158 ms`** (`41–198 ms`) | FCP **`1180 ms`**
- **Desktop (`3` runs):** Performance **`97`** (`97–98`, runs `[97, 98, 97]`) | Accessibility **`100`** | Best Practices **`100`** | SEO **`100`** | Lab LCP **`786 ms`** (`654–813 ms`) | CLS **`0.0229`** (`0.0002–0.0456`) | Lab TBT **`0 ms`** (`0–0 ms`) | FCP **`335 ms`**
- **Note:** Toolkit marked overall status `FAIL` strictly on `[mobile] Lab TBT median 158ms > 150ms` (`+8 ms` above 150 ms threshold).

### B. New Language Root — `https://thewallbuilding.com/de/`
- **Report:** `/Users/mr.sazonov/Developer/website-quality-toolkit/reports/thewallbuilding.com_de/2026-12-29_14-26-46/`
- **Mobile (`3` runs):** Performance **`91`** (`89–94`, runs `[89, 94, 91]`) | Accessibility **`100`** | Best Practices **`100`** | SEO **`100`** | Lab LCP **`3003 ms`** (`2880–3091 ms`) | CLS **`0.0207`** (`0.0019–0.0207`) | Lab TBT **`79 ms`** (`64–194 ms`) | FCP **`1145 ms`**
- **Desktop (`3` runs):** Performance **`98`** (`98–99`, runs `[98, 98, 99]`) | Accessibility **`100`** | Best Practices **`100`** | SEO **`100`** | Lab LCP **`382 ms`** (`312–385 ms`) | CLS **`0.0005`** (`0.0005–0.0487`) | Lab TBT **`0 ms`** (`0–0 ms`) | FCP **`382 ms`**
- **Note:** Toolkit marked overall status `FAIL` on `[mobile] Lab LCP median 3003ms > 2500ms` under simulated Slow 4G (`TTFB 828 ms` + `Render Delay 2176 ms` during dynamic `de` chunk hydration + mandatory `1000 ms` Preloader). Lab TBT is reported strictly as a Lab metric; real-world INP requires Field/CrUX data.

---

## 4. Cross-Browser Live Verification (Chromium + WebKit) & GA4

- **Viewport Matrix Tested Live (`qa_prod_9lang_matrix.mjs`):** `47` checks (`38` Chromium + `9` WebKit) covering all `9` languages (`EN, RU, UA, AR, DE, FR, NL, ZH, TR`), resolutions `320×568` to `1920×1080`, and inner routes (`/de/services/turnkey-construction`, `/nl/procurement`, `/zh/brands/minotti`, `/tr/contacts`, `/fr/projects`, `/zh/estimate`):
  - Horizontal overflow: **`0`**
  - Broken visible images: **`0`**
  - Cyrillic/Arabic script leaks in `DE/FR/NL/ZH/TR`: **`0`**
  - Missing `html[lang]`, `dir`, `og:locale`, or `hreflang` (`>=10` incl. `zh-Hans`, `de`, `fr`, `nl`, `tr`): **`0`**
- **Locale Chunk Isolation Verified Live:**
  - `/` loaded `1` JS bundle (`/assets/index-DU6vuR15.js`)
  - `/de/` loaded `3` JS bundles (`index-*.js` + `2` `de-*.js` bundles)
  - `/zh/brands/minotti` loaded `13` JS bundles (route chunks + `4` `zh-*.js` bundles, `0` other-language bundles)
- **Loader & Interactive Flows:**
  - Cold Preloader (`.loader`) verified visible & completing cleanly within `2384 ms` cold load.
  - 9-language Header dropdown, `DE` switch + `F5` persistence (`localStorage.lang === "de"`), `AR` RTL mobile dropdown bounds (`x: 48, w: 212` inside `390 px`), `FR` `SpecificationForm` submission (mocked `/api/telegram`), and `ZH` Estimate calculator recalculation all passed.
- **GA4 (`G-P20XGXD9G3`) Zero-Duplication Proof:**
  - Verified directly on live `https://thewallbuilding.com/` and `https://thewallbuilding.com/de/` reload (`Array.from(entry)` on `window.dataLayer` + `google-analytics.com/g/collect` network inspection): strictly **1 `page_view` per page load** (`tid: G-P20XGXD9G3`, `"send_page_view": false` on `config`), zero duplication.
- **Observed CSP Console Note (Pre-Existing Security Policy):**
  - When `cookie-consent=accepted` initializes Meta Pixel (`connect.facebook.net/en_US/fbevents.js`), `fbevents.js` asynchronously probes `2c-1138a2e087744ef69e662051fe044c44.ecs.us-west-1.on.aws/events?cee=no` and `vwdb33u4tj1q.cloud.run/events?cee=no`, which the existing Nginx CSP (`twb-security-headers.conf`) blocks cleanly in browser console (`10` viewport rows in the live matrix reported this pre-existing third-party CSP block; zero other console/HTTP errors).

---

## 5. Google Search Console Status (`sc-domain:thewallbuilding.com`)

- **Sitemap Resubmission (`https://thewallbuilding.com/sitemap.xml`):** Submitted via browser in Google Search Console; UI reported updated status **`Успешно`** on **`29 дек. 2026 г.`** with **`2 322`** discovered URLs (updated from `1 032` URLs on `28 дек. 2026 г.`).
- **Live URL Test (`https://thewallbuilding.com/de/`):** Host-verified via `final_step_20.png` (`Проверено: 29 дек. 2026 г., 14:30`) -> **`URL доступен Google` / `Доступность страницы: Эту страницу можно проиндексировать`**.
- **Manual Request Indexing (`Запросить индексирование`):** Clicking Request Indexing on `#1 https://thewallbuilding.com/de/` triggered a Google bot-verification / CAPTCHA dialog. Per policy, execution stopped immediately without solving or bypassing the challenge; manual indexing requests for `/de/`, `/fr/`, `/nl/`, `/zh/`, `/tr/`, `/de/services/turnkey-construction`, `/nl/procurement`, and `/zh/brands/minotti` remain open for manual CAPTCHA completion if desired (all `2,322` URLs are already submitted via `sitemap.xml`).

---

## 6. Evidence Screenshots

- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_home_de_1440.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_home_de_768.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_home_de_390.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_home_fr_1440.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_home_nl_1440.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_home_zh_1440.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_home_tr_390.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_home_ar_390.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_brand_minotti_zh_1440.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_procurement_nl_390.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-9lang-qa/live_switcher_open_desktop_1440.png`
- `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/browser_evidence/decd7f79-0df3-4a49-8aeb-ef15d2b74efe/final_step_20.png`
