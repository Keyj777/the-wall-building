# TASK-002-performance-seo — Отчёт об оптимизации производительности, английского дефолта, международного SEO и мобильного UX

**Task ID:** `TASK-002-performance-seo`  
**Ветка исполнения:** `integration/agent-bridge` (без переключения на `main` и без деплоя в production)  
**Исходный коммит (до правок):** `8747c55d926e1116b696cbab74c22d0714171c3b`  
**Дата завершения (UTC):** `2026-12-28T08:12:47Z`  
**Режим:** `implementation` (изменены только разрешённые пути в `integration/agent-bridge`; прелоудер `Loader.jsx` и `#twb-early-loader` сохранены полностью; формы в рабочий Telegram не отправлялись)

---

## 1. Выполненные исправления по задачам

### 1.1. Английский по умолчанию на `/` и международное SEO (`src/i18n.js`, `src/lib/locale.js`, `src/components/Seo.jsx`, `src/entry-prerender.jsx`, `src/data/brandsMeta.js`, `index.html`)
- **Причина расхождения на `/`:** Пререндеренный `dist/index.html` отдавался на `en`, однако клиентская гидрация в `src/i18n.js` и `src/lib/locale.js` (`getSavedLtrLang()`) при пустом `localStorage`/`sessionStorage` сбрасывала язык на `'uk'` (`fallbackLng: 'uk'`). Исправлено на `'en'` по умолчанию при первом визите на `/` с полным сохранением пользовательского выбора в `localStorage`/`sessionStorage` и приоритетом явных языковых префиксов (`/ua/*`, `/ru/*`, `/en/*`, `/ar/*`), порядка переключателя `UA / RU / EN / AR`, RTL на `/ar/*` и без георедиректов.
- **Устранение конкуренции `/` и `/en/`:**
  - `https://thewallbuilding.com/` закреплён как единый канонический URL английской главной страницы (`canonical="https://thewallbuilding.com/"`, `hreflang="en"` -> `/`, `hreflang="x-default"` -> `/`).
  - `/en/` сохранён как живой маршрут `200 OK` без редиректов, но переведён на `canonical="https://thewallbuilding.com/"` + `<meta name="robots" content="noindex, follow" />` и исключён из `sitemap.xml` (`1033 -> 1032` URL).
  - В JSON-LD (`BreadcrumbList`, `WebSite.url` в `Seo.jsx`, `Brands.jsx`, `BrandDetail.jsx`, `Procurement.jsx`) для `/en/*` корневая ссылка согласована на `https://thewallbuilding.com/`, а в `JournalPost.jsx` `Article.image` приведён к абсолютному HTTPS URL.
- **Сокращение title `/en/brands`:** `brandsCatalog.seo.en.title` в `src/data/brandsMeta.js` сокращён до `'Brands & Materials in Dubai, UAE'` — итоговый `<title>` составляет **`Brands & Materials in Dubai, UAE — The Wall Building`** (`52` символа с сохранением `Dubai` и `UAE`).
- **Синхронизация `index.html`:** Fallback `<title>`, `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description` приведены в соответствие с `ROOT_HOME_TITLE` / `ROOT_HOME_DESC`.

### 1.2. LCP, критический CSS, preload и сохранение прелоудера (`scripts/prerender.mjs`, `src/styles/critical.scss`, `src/components/PageWrap.jsx`, `src/components/BrandVisualPlate.jsx`)
- **Баг прелоада `/procurement`:** В `scripts/prerender.mjs` regex `procurement-hero__bg` заменён на `procurement-hero__media`, благодаря чему `/procurement` и все 25 категорий `/procurement/:slug` теперь получают `<link rel="preload" as="image" type="image/avif" ... fetchpriority="high">` в пререндеренном `<head>`.
- **Статический preload `HomeHero`:** На маршрутах `/` и `/{ua,ru,en,ar}/` 3 адаптивных `<link rel="preload" as="image" type="image/avif" media="...">` встраиваются статически в `<head>` при пререндере (без runtime JS-инъекции в production), оставляя dev-скрипт только для `vite dev`.
- **Устранение блокирующего CSS:** Выделен маршрутно-адаптированный критический CSS (`src/styles/components/_procurement-hero.scss`, `_brand-cta.scss`, `_dock.scss`, компилируемый в `scripts/prerender.mjs`: `home=32,166 B`, `procurement=26,882 B`, `brands=27,175 B`), а полный `/assets/index-*.css` (`113.21 KB`) переведён на неблокирующий `<link rel="preload" as="style" ... onload="this.onload=null;this.rel='stylesheet'">` с `<noscript>` fallback.
- **Оптимизация гидрации и HTML-веса:** `PageWrap.jsx` пропускает стартовый `initial={{ opacity: 0, y: 18 }}` при первой гидрации (`hasHydratedOnce`), сохраняя анимацию на клиентских переходах. В `BrandVisualPlate.jsx` добавлен `<BrandPlateSprite />` (`<symbol>` + `<use>`), что уменьшило вес пререндеренных `/brands` с `484 KB` до `409 KB` и `/procurement` с `407 KB` до `303 KB` без изменения внешнего вида.
- **Прелоудер (`Loader.jsx` и `#twb-early-loader`):** Не изменялся (минимум `1000 ms`, логотип, анимация, плавность и показ один раз за сессию сохранены полностью).

### 1.3. Адаптивные изображения карточек услуг (`scripts/optimize-images.mjs`, `ServiceCard.jsx` и др.)
- Измерение контейнеров показало: на `390x844` (`dpr=2`) ширина `.service-card__img` составляет `348×358 px` (на `320x568` — `278×358 px`, на `1440x900` — `383×358 px`). Из-за `sizes="... 100vw"` браузер на `390x844` (`390*2 = 780 > 768`) скачивал `service-*-1200.avif`.
- В `scripts/optimize-images.mjs` для `SERVICE_CARD_PRESET` добавлен набор ширин `[320, 480, 640, 768, 800, 960, 1200, 1600]` (без upscale, с сохранением 2K-оригиналов), обновлён `GENERATED_VARIANT_RE`, а `sha256File` переведён на потоковое чтение `fs.createReadStream` для масштабирования на `1,000–10,000+` фото без пиков памяти.
- В `ServiceCard.jsx`, `ProjectCard.jsx`, `BrandCard.jsx`, `TeamCard.jsx`, `Brands.jsx`, `BrandDetail.jsx`, `ServiceDetail.jsx`, `Procurement.jsx`, `Journal.jsx` уточнён атрибут `sizes` под реальную сетку контейнера (`calc(100vw - 42px)` на мобильных, `384px` на десктопе `>=1280px`).
- Подтверждённый `currentSrc` карточек услуг после правок: `320x568 (dpr=2)` -> `*-640.avif` (`2.3x`), `390x844 (dpr=2)` -> `*-768.avif` (`2.2x`), `1440x900 (dpr=1)` -> `*-480.avif`.

### 1.4. Cookie-баннер + `FloatingDock` и CLS (`CookieConsent.jsx`, `_dock.scss`, `_home-hero.scss`, `index.html`)
- `CookieConsent.jsx` через `ResizeObserver` и обработчик `resize` измеряет фактическую высоту `.cookie` на текущем языке (`uk/ru/en/ar`) и ширине экрана и выставляет CSS-переменную `--twb-cookie-h` на `document.documentElement`.
- `_dock.scss` поднимает `.dock` на `calc(max(10px, env(safe-area-inset-bottom)) + var(--twb-cookie-h, 136px) + 14px)` на мобильных и `calc(18px + env(safe-area-inset-bottom) + var(--twb-cookie-h, 96px) + 14px)` на планшетах, плавно возвращая кнопку при закрытии (`transition: bottom 300ms ease-in-out`).
- При визуальной проверке первого прогона на `/ar/` mobile (`390x844`) выявлено касание правой RTL-кнопки CTA (`ابدأ مشروعك`) кнопкой `FloatingDock`; `padding-bottom` у `body.cookie-open .home-hero` увеличен (`+ 78px` / `+ 72px` на `max-height: 620px`), полностью исключив пересечение на LTR и RTL.
- Для устранения стартового сдвига на первом экране (`0.0199` CLS на desktop при добавлении `cookie-open`) в `index.html` добавлена синхронная до-рендерная проверка `!localStorage.getItem('cookie-consent')` перед первым кадром; итоговый CLS на всех десктопных прогонах стал `0.0000`.

### 1.5. Аналитика и Meta Pixel (`index.html`, `src/lib/analytics.js`, `src/components/CookieConsent.jsx`, `src/pages/BrandDetail.jsx`)
- Проверены `index.html` и `src/lib/analytics.js`: сторонних GTM/Clarity не подключено; GA4/Plausible в `analytics.js` активируются только при `VITE_GA_ID`/`VITE_PLAUSIBLE_DOMAIN` и согласии (`cookie-consent === 'accepted'`).
- Исправлена ошибка в `index.html`: `requestIdleCallback(injectPixel, {timeout: 5500})` срабатывал сразу после `load` (~300 мс), вызывая загрузку `fbevents.js` + `signals/config` (`276 KB`, `299 ms` на основном потоке) и установку сторонней cookie `fr` прямо в критическом окне первой загрузки. Теперь:
  - Синхронный stub `fbq('init', '1789198265410934')` и `fbq('track', 'PageView')` сохраняет все события до загрузки скрипта.
  - При `localStorage.getItem('cookie-consent') === 'declined'` скрипт не загружается и вызывается `fbq('consent', 'revoke')`.
  - При взаимодействии пользователя (`pointerdown`, `touchstart`, `keydown`, `scroll`) или нажатии «Принять» (`window.__twbLoadPixel`) `fbevents.js` грузится немедленно; для пассивных визитов после `load` используется `setTimeout(injectPixel, 4500)`.
- В `BrandDetail.jsx` добавлен вызов `trackContactClick('whatsapp', ...)` на кнопки WhatsApp в верхнем CTA-баре и боковой панели.

---

## 2. Проверка `sitemap.xml` (1032 URL)

- Проверены все **1032** `<loc>` локальной сборки `dist/sitemap.xml` (скрипт `verify-seo-sitemap.mjs`):
  - **Причина изменения `1033 -> 1032`:** из `sitemap.xml` удалён дублирующий `/en/` (теперь он имеет `canonical="https://thewallbuilding.com/"` и `noindex, follow`), в карте оставлены канонические `/` (`x-default` и `en`), `/ua/`, `/ru/`, `/ar/` и 257 внутренних маршрутов на 4 языках (`4 + 1028 = 1032`).
  - **Ошибок: `0`** по всем 1032 URL: совпадают `<html lang>` и `dir`, self-referencing `canonical === loc`, взаимные и собственные `hreflang` (`uk`, `ru`, `en`, `ar-AE`, `x-default`), `og:url === loc`, `og:title`, `og:description`, `og:image`, наличие `<h1>`, валидный JSON-LD, отсутствие `noindex`, наличие AVIF-preload на всех страницах комплектации.

---

## 3. Замеры Lighthouse (3 прогона до и 3 прогона после на локальной сборке)

> **Важно (разделение локальных и production-замеров):**
> Все замеры ниже выполнены локально против `http://127.0.0.1:4175` (простой Node HTTP-сервер без gzip/brotli и без долгосрочного кэша). На живом production `https://thewallbuilding.com/` (Nginx `h2` + `gzip`, см. `TASK-001-audit.md`) HTML, CSS и JS сжимаются в ~3.5–9 раз (например, `/` HTML `16.1 KB` вместо `109 KB`, `index.js` `143 KB` вместо `434 KB`, `index.css` `20 KB` вместо `113 KB`). В скобках указаны `(min–max)` по 3 сопоставимым прогонам Lighthouse (эмуляция Mobile Slow 4G + 4x CPU, Desktop без 4G).

| Страница | Профиль | Фаза | Perf | A11y | BP | SEO | FCP (мс) | LCP (мс) | TBT (мс) | CLS | Вес (KB) | JS (KB) | 3rd-party | Фактический LCP-элемент |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | Mobile | **До** | **61** (59–67) | 100 | 79 | 100 | 5215 (4513–5250) | 7864 (5638–7878) | 143 (118–225) | 0.0014 | 1567 | 873 | 270 KB / 299 ms | `unknown` (скрыто за лоадером) |
| `/` | Mobile | **После** | **71** (62–71) | 100 | **100** | 100 | **4268** (4210–5342) | **5110** (5093–7737) | **18** (16–86) | 0.0188 | **1313** | **607** | 0 KB / 0 ms | `p.home-hero__text` / `unknown` |
| `/` | Desktop | **До** | **91** (91–91) | 100 | 78 | 100 | 941 (921–973) | 1650 (1595–1659) | 4 (4–18) | 0.0001 | 1666 | 873 | 270 KB / 81 ms | `img.home-hero__img` / `p.home-hero__text` |
| `/` | Desktop | **После** | **92** (91–96) | 100 | **100** | 100 | 1006 (898–1046) | **1584** (1198–1587) | **0** (0–0) | **0** | **1412** | **607** | 0 KB / 0 ms | `span.home-hero__line-inner` |
| `/ru/procurement` | Mobile | **До** | **58** (58–61) | 100 | 79 | 100 | 6494 (5506–6495) | 9158 (6793–9159) | 140 (136–156) | 0.0014 | 1838 | 964 | 270 KB / 397 ms | `unknown` |
| `/ru/procurement` | Mobile | **После** | **62** (57–62) | 100 | **100** | 100 | **5346** (5283–6055) | **9051** (8885–9070) | **55** (47–206) | **0.0003** | **1517** | **699** | 0 KB / 0 ms | **`img.procurement-hero__img`** |
| `/ru/procurement` | Desktop | **До** | **90** (89–94) | 100 | 78 | 100 | 1105 (1027–1161) | 1681 (1211–1713) | 24 (23–27) | 0 | 1766 | 964 | 270 KB / 101 ms | `img.procurement-hero__img` |
| `/ru/procurement` | Desktop | **После** | **93** (90–95) | 100 | **100** | 100 | **1038** (969–1157) | **1406** (1152–1694) | **0** (0–0) | **0** | **1426** | **699** | 0 KB / 0 ms | `img.procurement-hero__img` |
| `/ru/brands` | Mobile | **До** | **54** (53–54) | 100 | 79 | 100 | 7859 (7858–7860) | 11134 (11059–11136) | 211 (210–243) | 0.0015 | 2195 | 1288 | 270 KB / 371 ms | `span.loader__tagline` / `unknown` |
| `/ru/brands` | Mobile | **После** | **59** (57–60) | 100 | **100** | 100 | **6324** (6029–7595) | **10765** (10697–10796) | **58** (55–118) | **0.0003** | **1856** | **1023** | 0 KB / 0 ms | **`img.page-hero__img`** |
| `/ru/brands` | Desktop | **До** | **86** (85–87) | 100 | 78 | 100 | 1244 (1174–1379) | 1977 (1946–1992) | 22 (21–40) | 0 | 2146 | 1288 | 270 KB / 93 ms | `p.cookie__text` / `img.page-hero__img` |
| `/ru/brands` | Desktop | **После** | **88** (85–92) | 100 | **100** | 100 | **1137** (1130–1367) | **1959** (1466–1963) | **0** (0–0) | **0** | **1807** | **1023** | 0 KB / 0 ms | **`img.page-hero__img`** |
| `/ru/brands/minotti` | Mobile | **До** | **59** (58–61) | 100 | 79 | 100 | 5622 (5576–5639) | 7865 (7847–7897) | 180 (110–206) | 0.0014 | 1443 | 1093 | 270 KB / 310 ms | `unknown` |
| `/ru/brands/minotti` | Mobile | **После** | **63** (61–64) | 100 | **100** | 100 | **5204** (4601–5736) | 7930 (7706–7946) | **22** (16–24) | **0.0003** | **1205** | **828** | 0 KB / 0 ms | **`img.page-hero__img`** |
| `/ru/brands/minotti` | Desktop | **До** | **92** (90–97) | 100 | 78 | 100 | 908 (813–1067) | 1665 (993–1687) | 10 (6–11) | 0 | 1589 | 1093 | 270 KB / 80 ms | `h2.brand-section-title` / `img.page-hero__img` |
| `/ru/brands/minotti` | Desktop | **После** | 91 (91–91) | 100 | **100** | 100 | 1072 (1062–1109) | **1610** (1603–1630) | **0** (0–0) | **0** | **1351** | **828** | 0 KB / 0 ms | **`img.page-hero__img`** |
| `/en/brands` | Mobile | **После** | **63** (58–63) | 100 | **100** | 100 | 5417 (5417–7158) | 6778 (6628–10411) | **26** (23–27) | **0.0003** | 1810 | 1023 | 0 KB / 0 ms | `img.page-hero__img` |
| `/en/brands` | Desktop | **После** | **86** (86–88) | 100 | **100** | 100 | 1363 (1120–1378) | 1909 (1907–1910) | **0** (0–0) | **0** | 1761 | 1023 | 0 KB / 0 ms | `img.page-hero__img` |

### Ограничения и причины отклонения от целевых порогов Mobile `>=90` / Desktop `>=95` на локальном сервере
1. **Отсутствие сжатия в `serve-local.mjs`:** На локальном сервере (`127.0.0.1`) статика отдаётся без `gzip`/`brotli` (`1.2–1.9 MB` на страницу вместо `~350–500 KB` в production). При эмуляции Slow 4G (`1.6 Mbps = 200 KB/s`) одна передача несжатого HTML (`109–409 KB`) + JS (`434 KB` + `299 KB` на `/brands`) занимает `4–9 сек`, что ограничивает локальный Mobile Performance на уровне `59–71`.
2. **Обязательный прелоудер (`>= 1000 ms` + `360 ms` выход):** По требованию задачи (`forbidden_actions: ["modify_preloader"]`) полноэкранный splash-экран сохранён без сокращения и без манипуляций LCP, что добавляет `~1.0–1.4 сек` до показа основного hero-контента при первом визите.
3. **TTFB и INP:** На локальном HTTP-сервере TTFB составляет `1–2 мс` (на production по данным TASK-001 — `158–314 мс`). Полевой показатель `INP` требует реальных пользовательских данных CrUX; в лабораторных условиях измерен `TBT` (`0 мс` Desktop, `18–58 мс` Mobile).

---

## 4. Кросс-браузерный функциональный QA (Chromium, WebKit, Firefox)

Проверена матрица разрешений **`320×568`, `375×667`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1440×900`, `1920×1080`** в трёх движках (`Chromium`, `WebKit`, `Firefox`):
- **Итог автотестов (`qa-functional.mjs`):** **`303 / 303` проверок пройдено, `0` падений**.
- **Проверено во всех 3 браузерах:**
  - Первый визит на `/` -> `lang="en"`, порядок переключателя `UA / RU / EN / AR`;
  - Переключение на `RU`, перезагрузка (`F5`) -> выбор сохранён; переход на `/ua/about` -> явный URL приоритетнее;
  - `/ar/` RTL (`dir="rtl"`, нулевой `scrollWidth > clientWidth`, сохранение позиции `FloatingDock` справа без перекрытия CTA и cookie);
  - Отсутствие горизонтального overflow на всех 8 разрешениях в `/` и `/ar/`;
  - Размер тач-таргетов интерактивных элементов шапки, cookie, `FloatingDock` и hero-кнопок `>= 44×44 px`;
  - Отсутствие пересечения cookie-баннера и `FloatingDock` на всех 8 разрешениях и языках; плавный возврат кнопки после нажатия `Accept`; работа меню чата (WhatsApp `wa.me/971585320771`, Telegram `t.me/The_Wall_Building`) и прокрутки вверх;
  - Мобильное меню (бургер -> переход на `/estimate`), калькулятор сметы (`/estimate`), каталог и поиск `/procurement` (25 категорий + поиск `Minotti`) и `/brands` (поиск `Gessi`);
  - Валидация и отправка `ContactForm` на `/contacts` **с перехватом `POST /api/telegram` в Playwright** (реальные заявки в Telegram не отправлялись);
  - `0` ошибок консоли, `0` `pageerror`, `0` неуспешных локальных HTTP-запросов.

---

## 5. Скриншоты (`.handoff/screenshots/TASK-002-performance-seo/`)

- `.handoff/screenshots/TASK-002-performance-seo/home-desktop.png`
- `.handoff/screenshots/TASK-002-performance-seo/home-mobile.png`
- `.handoff/screenshots/TASK-002-performance-seo/home-ar-rtl-desktop.png`
- `.handoff/screenshots/TASK-002-performance-seo/home-ar-rtl-mobile.png`
- `.handoff/screenshots/TASK-002-performance-seo/procurement-desktop.png`
- `.handoff/screenshots/TASK-002-performance-seo/procurement-mobile.png`
- `.handoff/screenshots/TASK-002-performance-seo/brands-desktop.png`
- `.handoff/screenshots/TASK-002-performance-seo/brands-mobile.png`
- `.handoff/screenshots/TASK-002-performance-seo/brand-minotti-desktop.png`
- `.handoff/screenshots/TASK-002-performance-seo/brand-minotti-mobile.png`
