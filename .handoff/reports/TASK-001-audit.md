# TASK-001-audit — Аудит производительности, SEO и последних оптимизаций

**Task ID:** `TASK-001-audit`  
**Ветка исполнения:** `integration/agent-bridge` (HEAD `98a9ff995863cf5430eb86be5009a4236c9147c4`, без переключения на `main` и без деплоя)  
**Ревью `main`:** `066ee76417bf9ce43cb5ea8eeae30a659413cbe7` (`066ee76`) vs `b26548800aaa324f49ec0e13509f531b14e3f8a3` (`b265488`)  
**Дата аудита (UTC):** `2026-12-28T07:25:33Z`  
**Режим:** `readonly_audit` (исходный код не изменялся, формы не отправлялись)

---

## 1. Методика и границы данных

- **Инструмент живого аудита:** Playwright Chromium (`Google Chrome for Testing`, headless, без сети/CPU-троттлинга, отдельный чистый incognito-контекст на каждый URL и viewport). Встроенный `webview_browser` субагент был недоступен в API-сессии без окна Hub (`conversation is not open in any Hub window`).
- **Viewports:** Desktop `1440x900` (`dpr=1`) и Mobile `390x844` (`isMobile: true`, `hasTouch: true`, `dpr=2`).
- **Метрики:** `PerformanceNavigationTiming` (`TTFB = responseStart - requestStart`, отдельно указано время от `startTime` с учётом DNS/TCP/TLS), `PerformanceResourceTiming` (`transferSize`), `PerformanceObserver` (`paint`, `largest-contentful-paint`, `layout-shift`) через `addInitScript` до навигации; выдержка `3.2s` после события `load`.
- **Отсутствующие / неизмеренные данные (явно):**
  - `INP` и `FID`: не измерялись (пассивное посещение без синтетических кликов и отправки форм).
  - Полевые данные **CrUX** и серверный access/Nginx конфиг: недоступны в рамках `readonly_audit`.
  - Троттлинг 4G / Slow 4x CPU (как в Lighthouse Mobile): не применялся; приведённые тайминги отражают холодный первый визит без локального кэша на текущем канале.

---

## 2. Подтверждение задеплоенного состояния (Код vs Живой сайт)

По живым ответам `https://thewallbuilding.com/` подтверждается, что изменения коммита `066ee76` **задеплоены в production**:
1. В сыром HTML присутствуют `#twb-early-loader`, локальные предзагрузки `/fonts/montserrat/*.woff2` и preload AVIF-героя, а ссылки на `fonts.googleapis.com` / `fonts.gstatic.com` отсутствуют.
2. Загружаются новые чанки с разбиением: `/assets/index-Ch3ZB0ju.js` (`142.1 KB` transfer), `/assets/procurementBrandsIndex-CKHeuvX2.js` (`24.2 KB`), `/assets/Brands-BBexmIwW.js` (`116.4 KB`), `/assets/BrandDetail-CJikiNkl.js` (`8.6 KB`).
3. Массивный бандл полного каталога `brands-*.js` (`821 KB` несжатый в локальном `dist/assets/`) **не загружается** при открытии `/ru/procurement`, `/ru/brands` и `/ru/brands/minotti`.

---

## 3. Code Review (`b265488..066ee76` на `main`, read-only)

### Шрифты (`index.html`, `src/styles/base/_fonts.scss`, `scripts/prerender.mjs`)
- **Код:** Google Fonts удалён из `index.html`. В `public/fonts/montserrat/` добавлены 8 self-hosted variable WOFF2 сабсетов (`normal` и `italic` × `latin`, `latin-ext`, `cyrillic`, `cyrillic-ext`), подключён `font-display: swap` и метрически подогнанный fallback `@font-face` `MontserratFallback` (`size-adjust: 112%`, `ascent-override: 86%`, `descent-override: 23%`). `scripts/prerender.mjs` добавляет `<link rel="preload" as="font">` только для активного языка маршрута (`cyrillic` + `latin` для `uk`/`ru`).
- **Живой сайт:** Запросов к `fonts.googleapis.com` нет; на `/ru/*` грузятся только `montserrat-normal-cyrillic.woff2` (`24.1 KB`) и `montserrat-normal-latin.woff2` (`38.3 KB`), на `/` дополнительно `latin-ext` (`71.0 KB`). Шрифтового сдвига (`CLS`) не зафиксировано.

### Пайплайн изображений (`scripts/optimize-images.mjs`, `src/components/Img.jsx`, `HomeHero.jsx`)
- **Код:** `optimize-images.mjs` переведён на инкрементальный SHA-256 кэш (`.image-opt-cache.json`) с генерацией AVIF primary + WebP fallback (`640/1024/1600/2000w`, сервисные карточки `480/768/1200/1600w`, skyline `420/840w`, hero 9:16 и 3:4). `Img.jsx` рендерит `<picture>` с `<source type="image/avif">` и `<source type="image/webp">` и явными `width`/`height`. `HomeHero.jsx` и `index.html` переведены на AVIF `srcSet` на mobile/tablet вместо тяжёлых `.jpg`.
- **Живой сайт:** Все hero и карточные изображения отдаются в `.avif` (`hero-palm-villa-1440-v1.avif` `182.2 KB`, `hero-palm-villa-mobile-9x16-v2-1125.avif` `102.9 KB`, `palm-jumeirah-11-1600.avif` `66.5 KB`, `palm-jumeirah-11-1024.avif` `30.8 KB`). Битых изображений: `0`.
- **Выявленный баг в коде (`scripts/prerender.mjs`):** Regex поиска hero-изображения ищет `class="(?:page-hero__media|procurement-hero__bg)"`, тогда как `src/pages/Procurement.jsx` использует `className="procurement-hero__media"`. В результате страницы `/ru/procurement` (и категории комплектации) **не получают** `<link rel="preload" as="image" type="image/avif" fetchpriority="high">` в пререндеренном `<head>` (подтверждено в живом HTML и `dist/ru/procurement/index.html`).

### Разделение бандлов брендов (`Brands.jsx`, `Procurement.jsx`, `BrandDetail.jsx`, `brandDetailContext.jsx`)
- **Код:** Выделены индексные модули `brandsDirIndex.js` (`409 KB` исходник), `procurementBrandsIndex.js` (`112 KB` исходник) и `brandsMeta.js` (`12 KB`). Тяжёлый `src/data/brands` (подтягивающий `publishedIndex.js` `917 KB` и `brandDrafts.js` `82 KB`) загружается динамически только при поиске/фильтрации. На `BrandDetail` данные подхватываются из SSR `<script id="__TWB_BRAND__">` или динамически по категории из `src/data/brandDetails/<category>.js`.
- **Живой сайт:** При первом рендере `/ru/procurement`, `/ru/brands` и `/ru/brands/minotti` чанк `brands-*.js` не запрашивается.

### Блокировка первого экрана, CLS и аналитика (`Loader.jsx`, `routePreload.js`, `main.jsx`, `index.html`)
- **Код:** `preloadRouteChunk()` в `main.jsx` прогревает ленивый чанк маршрута до `createRoot().render()`, убирая обнуление высоты при `Suspense`. Hero-анимации `framer-motion` с `opacity: 0` сняты в `HomeHero.jsx` и `PageHero.jsx`. Meta Pixel перенесён на загрузку после пользовательского события или `load` + `requestIdleCallback(5500)` / `setTimeout(4800)`.
- **Живой сайт:** CLS практически устранён (`0`–`0.00238`, максимум `0.02286` на `/ru/brands/minotti` desktop). Однако splash-экран (`#twb-early-loader` + `Loader.jsx`, минимум `780ms + 220ms + 360ms` при первом визите) задерживает реальный визуальный `FCP`/`LCP` до `1.2s–2.1s` на mobile и стал причиной нетипичного `LCP` на `/ru/procurement` mobile (`SPAN.loader__tagline`) и `/` desktop (`SPAN.header__logo-text` на `3328 ms`).

---

## 4. Живые замеры (Desktop `1440x900` и Mobile `390x844`)

| Страница | Viewport | HTTP | TTFB (req / start) | FCP | LCP (элемент) | CLS | Transfer (всего / doc) | Overflow |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | `1440x900` | `200` | `312.1 / 649.8 ms` | `2328 ms` | `3328 ms` (`SPAN.header__logo-text`) | `0` | `972.6 KB` (`16.1 KB`) | Нет |
| `/` | `390x844` | `200` | `160.2 / 501.3 ms` | `1200 ms` | `2124 ms` (`IMG.home-hero__img`) | `0.00238` | `1043.0 KB` (`16.1 KB`) | Нет |
| `/ru/procurement` | `1440x900` | `200` | `158.2 / 781.2 ms` | `1744 ms` | `2148 ms` (`IMG.procurement-cat__img`) | `0` | `802.3 KB` (`27.2 KB`) | Нет |
| `/ru/procurement` | `390x844` | `200` | `163.2 / 514.1 ms` | `1444 ms` | `1480 ms` (`SPAN.loader__tagline`) | `0.00043` | `772.9 KB` (`27.2 KB`) | Нет |
| `/ru/brands` | `1440x900` | `200` | `157.7 / 525.3 ms` | `1160 ms` | `1200 ms` (`IMG.page-hero__img`) | `0.00172` | `897.8 KB` (`53.1 KB`) | Нет |
| `/ru/brands` | `390x844` | `200` | `162.2 / 514.3 ms` | `1232 ms` | `1232 ms` (`IMG.page-hero__img`) | `0` | `825.6 KB` (`53.1 KB`) | Нет |
| `/ru/brands/minotti` | `1440x900` | `200` | `313.6 / 653.1 ms` | `1188 ms` | `1220 ms` (`IMG.page-hero__img`) | `0.02286` | `725.3 KB` (`32.2 KB`) | Нет |
| `/ru/brands/minotti` | `390x844` | `200` | `160.9 / 507.9 ms` | `1176 ms` | `1220 ms` (`IMG.page-hero__img`) | `0.00031` | `689.6 KB` (`32.2 KB`) | Нет |

*Примечание по transfer size:* В общий объём входит сторонний Meta Pixel (`fbevents.js` `102.2 KB` + `signals/config/...` `170.1 KB` = `272.4 KB`), подгружающийся в фоне после `load` через `requestIdleCallback`. Протокол: HTTP/2 (`h2`), сжатие HTML: `gzip`, `cache-control: no-cache, must-revalidate`. Ошибок консоли, `pageerror` и HTTP `4xx/5xx` не зафиксировано.

---

## 5. SEO-проверка, `robots.txt` и `sitemap.xml`

| URL | `<html lang>` | `Title` | `Canonical` | `robots` meta | `H1` | `hreflang` |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | `uk` | `The Wall Building — Turnkey Villa Construction & Design in Dubai` | `https://thewallbuilding.com/` | отсутствует | `Організація, управління та нагляд за будівництвом` (1 шт.) | `uk -> /ua/`, `ru -> /ru/`, `en -> /en/`, `ar-AE -> /ar/`, `x-default -> /` |
| `/ru/procurement` | `ru` | `Комплектация и меблировка объектов в Дубае | The Wall Building` | отсутствует | `Меблировка и комплектация объектов` (1 шт.) | `uk`, `ru`, `en`, `ar-AE`, `x-default -> /en/procurement` |
| `/ru/brands` | `ru` | `Бренды и материалы — комплектация вилл в Дубае под ключ — The Wall Building` | `https://thewallbuilding.com/ru/brands` | отсутствует | `Бренды и материалы для объектов в Дубае` (1 шт.) | `uk`, `ru`, `en`, `ar-AE`, `x-default -> /en/brands` |
| `/ru/brands/minotti` | `ru` | `Комплектация вилл мебелью Minotti в Дубае под ключ — The Wall Building` | `https://thewallbuilding.com/ru/brands/minotti` | отсутствует | `Minotti — комплектация вилл в Дубае под ключ` (1 шт.) | `uk`, `ru`, `en`, `ar-AE`, `x-default -> /en/brands/minotti` |

- **`robots.txt` (`200 OK`, `text/plain`):** `User-agent: *`, `Allow: /`, `Sitemap: https://thewallbuilding.com/sitemap.xml`.
- **`sitemap.xml` (`200 OK`, `text/xml`, `662,430 B`):** содержит **1033** `<loc>` URL; все 4 проверенные страницы (`/`, `/ru/procurement`, `/ru/brands`, `/ru/brands/minotti`) присутствуют.

---

## 6. Находки и приоритеты доработок

1. **[P1 · Performance / LCP] Устранить пропуск preload на `/ru/procurement` и пересмотреть задержку `Loader` (`~1.0–1.3s`)**
   - В `scripts/prerender.mjs` заменить `procurement-hero__bg` на `procurement-hero__media`, чтобы `/procurement` и категории получали `<link rel="preload" as="image" type="image/avif" fetchpriority="high">`.
   - `Loader` + `#twb-early-loader` при первом визите удерживает полноэкранный overlay минимум `1000ms + 360ms`, из-за чего на `/` desktop LCP ушёл на `3328 ms` (`header__logo-text`), а на `/ru/procurement` mobile LCP зафиксировался на `loader__tagline` (`1480 ms`) вместо hero. Рекомендуется проверить, почему `home-hero__img` (desktop) и `procurement-hero__img` не регистрируются как LCP (влияние `Loader` / `z-index: -1` / `scrim` перекрытия), и сократить/убрать принудительный минимальный холд `780ms` для LCP.
2. **[P1 · SEO] Языковое несоответствие на корневом `/` (`lang="uk"` + украинский `<h1>` при английском `<title>` и `<meta description>`)**
   - На `https://thewallbuilding.com/` в `Seo.jsx` заданы английские `ROOT_HOME_TITLE` и `ROOT_HOME_DESC`, тогда как рендер i18n по умолчанию отдаёт украинский (`lang="uk"`, `<h1>` и весь контент на украинском). Для международного/дубайского индекса (`x-default`) целесообразно синхронизировать язык `<title>`/`description` с видимым контентом `/` (либо отдавать `/` на `en`, а `uk` оставить на `/ua/`).
3. **[P2 · UX / Mobile `390x844`] Небольшое наложение FloatingDock на cookie-баннер**
   - На всех 4 мобильных скриншотах круглая кнопка чата (`FloatingDock`) справа слегка перекрывает правый верхний угол cookie-бара.
4. **[P2 · Performance / CLS] Микро-сдвиг `0.02286` на `/ru/brands/minotti` desktop**
   - `CLS = 0.02286` (в пределах нормы `< 0.1`, но заметно выше остальных страниц): источники — `SECTION.section`, `DIV.page-hero__inner`, `DIV.brand-cta-strip` на `1198ms` (момент гидрации/выхода `Loader`). Стоит проверить стабилизацию высоты `BrandDetail` hero / CTA-полосы.
5. **[P3 · Performance / Network] Кэширование и сторонний Meta Pixel**
   - На `/` при `390x844` подгружаются `service-*-1200.avif` (~77–118 KB каждая) вместо `480/768w` из-за `dpr=2` + `sizes="100vw"` на мобильных карточках услуг; Meta Pixel добавляет `272.4 KB` после `load` (не блокирует рендер, но увеличивает суммарный трафик).

---

## 7. Скриншоты (`.handoff/screenshots/TASK-001-audit/`)

- `.handoff/screenshots/TASK-001-audit/home-desktop.png`
- `.handoff/screenshots/TASK-001-audit/home-mobile.png`
- `.handoff/screenshots/TASK-001-audit/procurement-desktop.png`
- `.handoff/screenshots/TASK-001-audit/procurement-mobile.png`
- `.handoff/screenshots/TASK-001-audit/brands-desktop.png`
- `.handoff/screenshots/TASK-001-audit/brands-mobile.png`
- `.handoff/screenshots/TASK-001-audit/brand-minotti-desktop.png`
- `.handoff/screenshots/TASK-001-audit/brand-minotti-mobile.png`
