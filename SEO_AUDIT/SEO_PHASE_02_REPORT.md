# ОТЧЁТ: SEO PHASE 02 — GA4, GSC, ПРОИЗВОДИТЕЛЬНОСТЬ И QA (`thewallbuilding.com`)

**Дата:** 2026-12-28  
**Продакшн-домен:** `https://thewallbuilding.com/`  
**Локальное окружение (GA4-фикс + отложенный TASK-004):** `http://127.0.0.1:4199/`  
**Ограничения соблюдены:** GBP не публиковался, Bing и IndexNow не подключались, бюджет **0 AED**, изменения производительности на production без согласования не публиковались.

---

## 1. Google Analytics 4 (`G-P20XGXD9G3`) — расследование и исправление

### 1.1. Первопричина дублирования `page_view` при загрузке и `F5`
1. В GA4 Admin (`Аккаунт 422065981`, `Ресурс 571820816`, `Поток 16641935679`) в разделе «Улучшенная статистика» опция **«Загрузка страниц»** принудительно включена и заблокирована в интерфейсе, а **«Изменения состояния страницы в истории браузера»** и **«Взаимодействия с формами»** выключены.
2. По факту перехвата сетевых запросов к `/g/collect` на живом `https://thewallbuilding.com/?ga_debug=1` установлено: передача `{ send_page_view: false }` только внутри `window.gtag('config', ga, ...)` **не блокирует** автоматический контейнерный хит Google Tag `za208`:
   - Запрос `_s=1` (`tfd=2263 ms`, `gtm=...za208`, `seg=0`, без `ep.*` и `dp`) уходил автоматически из `gtag.js`.
   - Запрос `_s=2` (`tfd=7287 ms`, `gtm=...za200`, `seg=1`, `ep.landing_path=/`, `ep.debug_mode=true`) уходил из `trackPageView()`.
3. Выявлены два сопутствующих дефекта SPA-отслеживания:
   - При переходе `/` → `/procurement` → `/contacts` функция `trackPageView()` в `LocaleRouteSync` вызывалась до того, как `<AnimatePresence mode="wait">` и `react-helmet-async` обновляли `<title>`, из-за чего в `dt` уходил заголовок предыдущей страницы.
   - Ключ дедупликации `lastTrackedPageView` хранил только `cleanPath`, игнорируя переключение языка (`EN → RU`) на маршрутах без префикса языка.

### 1.2. Первопричина `form_submit` при выключенном автоотслеживании
- В GA4 `form_interactions` действительно отключён (`OFF`), а `form_submit` **не** отмечен как ключевое или специальное событие в админ-панели GA4.
- Событие `form_submit` отправляется **явно нашим кодом** в [`src/lib/analytics.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/lib/analytics.js#L246-L269) внутри `trackLeadSubmission()` сразу после HTTP `200` от `/api/telegram` (`trackEvent('form_submit', baseProps, null)` перед `trackEvent('generate_lead', baseProps, 'Lead')`). Двойного учёта конверсий нет, так как ключевым отмечено только `generate_lead`.

### 1.3. Локальное исправление и проверка (`analytics.js`)
Внесено минимальное исправление в [`src/lib/analytics.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/lib/analytics.js):
- Перед `window.gtag('js', new Date())` добавлен вызов `window.gtag('set', { send_page_view: false })`, который подавляет фоновый `za208`.
- Ключ дедупликации обновлён на `${cleanPath}::${normLang}`.
- Для SPA-переходов добавлено ожидание мутации `<head>` (`MutationObserver` на `document.head` с защитным таймаутом `950 ms`) для фиксации актуального `document.title` нового маршрута.

**Проверка после пересборки на `http://127.0.0.1:4199/` (`npm run build` → `exit 0`):**
- `Decline`: `0` скриптов `gtag.js`, `0` запросов `/g/collect`.
- Первичное принятие `Accept`: ровно **1** `page_view` (`_s=1`), `0` дублей.
- Холодная загрузка с принятым согласием: ровно **1** `page_view` (`_s=1`).
- SPA `/procurement` → `/contacts` → переключение языка `RU`: строго по **1** `page_view` с точным новым `document.title` (`"Luxury Villa Procurement..."`, `"Contacts..."`, `"Контакты в Дубае..."`, `ul=ru`).
- Перезагрузка `F5`: ровно **1** `page_view` (`_s=1`).
- Все **8 бизнес-событий** (`generate_lead`, `whatsapp_click`, `phone_click`, `email_click`, `telegram_click`, `calculator_start`, `calculator_complete`, `specification_upload`) подтверждены в сетевых запросах к `/g/collect`.

*(На production GA4-фикс пока не выложен, чтобы не смешивать выгрузку с ожидающим визуального утверждения TASK-004; готов к точечному деплою после подтверждения.)*

---

## 2. Google Search Console (`sc-domain:thewallbuilding.com`) и техническое SEO

- **Sitemap / Robots:** `robots.txt` (`Allow: /`, `Sitemap: https://thewallbuilding.com/sitemap.xml`) отдан с HTTP `200`; `sitemap.xml` обработан в GSC (`Статус: Успешно`, **`1 032`** URL).
- **Редиректы и Soft 404:** `http://thewallbuilding.com/` и `https://www.thewallbuilding.com/` отдают `HTTP 301` на `https://thewallbuilding.com/`; `/nonexistent-seo-phase02-404` отдаёт `HTTP 404` с `noindex, nofollow`.
- **Canonical & Hreflang (Googlebot UA, 11 URL):** на всех индексируемых маршрутах присутствуют `uk`, `ru`, `en`, `ar-AE`, `x-default`, `hasEB: false`, корректный `<h1>`. На служебных безпрефиксных страницах (`/procurement`, `/brands/minotti`) установлен `noindex, follow` с canonical на `/en/...`.
- **Инспекция в GSC (7 приоритетных URL):**
  1. `https://thewallbuilding.com/`: индексный кэш (`19:01`) содержал конфликт canonical с `www.thewallbuilding.com` (сейчас `www` уже отдаёт `301`); **Live Test** — *«URL доступен Google»*, **переиндексация запрошена**.
  2. `https://thewallbuilding.com/ru/`: в индексе, HTTP `200`, без ErrorBoundary, Live Test PASS, **переиндексация запрошена**.
  3. `https://thewallbuilding.com/ua/`: в индексе, HTTP `200`, без ErrorBoundary, Live Test PASS, **переиндексация запрошена**.
  4. `https://thewallbuilding.com/ar/`: **важная находка** — в устаревшем кэше индексации от `18:13` (до выкладки фиксов Phase 01) тело содержало ErrorBoundary (`Щось пішло не так`), однако актуальный **Live Test (`21:47`)** прошёл (*«URL доступен Google»*), а живая симуляция `Googlebot-Smartphone` в Playwright отрендерила `6 647` символов на арабском (`dir="rtl"`, `hasErrorBoundary: false`). **Переиндексация запрошена**.
  5. `https://thewallbuilding.com/en/procurement`: в индексе (`317 KB` HTML), без ErrorBoundary, Live Test PASS, **переиндексация запрошена**.
  6. `https://thewallbuilding.com/en/procurement/premium-furniture`: статус *«Обнаружена, не проиндексирована»*; Live Test PASS (`121 859` символов, `Нет сообщений` в консоли, чистый скриншот `step_106.png`, без ErrorBoundary). При нажатии *«Запросить индексирование»* достигнута суточная квота GSC.
  7. `https://thewallbuilding.com/en/brands/minotti`: в индексе (`19:36`, `127 476` символов HTML, без ErrorBoundary), Live Test PASS; отправка в очередь пропущена из-за суточной квоты на шаге 6.

---

## 3. Сравнительный Lighthouse-аудит production (`runs=3`) и план снижения TBT / LCP

### 3.1. Сводная таблица (медиана и разброс по 3 прогонам)

| Страница (Production) | Mobile Perf (разброс) | Mobile LCP | Mobile TBT | Mobile CLS | Desktop Perf (разброс) | Desktop LCP | Desktop CLS | Статус vs Цель (90/95, ≤2.5s, ≤200ms, ≤0.1) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `/` (Главная EN) | **98** (96–98) | 1 163 ms | 101 ms (36–139) | 0.0188 | **98** (97–98) | 822 ms | 0.0002 | **PASS** *(было 97 / 97)* |
| `/ru/` | **98** (98–99) | 1 168 ms | 80 ms (33–83) | 0.0188 | **99** (97–99) | 484 ms | 0.0081 | **PASS** |
| `/ar/` | **87** (66–87) | **3 303 ms** | 52 ms (**1146 ms** в run1) | 0.0000 | **97** (97–97) | 730 ms | 0.0066 | **FAIL (Mobile LCP / Perf / TBT-пик)** |
| `/en/procurement` | **92** (92–95) | **2 696 ms** | **174 ms** (76–199) | 0.0003 | **98** (98–98) | 474 ms | 0.0010 | **FAIL (Mobile LCP > 2.5s)** *(было 94 / 80, Desktop CLS 0.391 → 0.001!)* |
| `/en/procurement/premium-furniture` | **98** (97–98) | 1 622 ms | 70 ms (5–106) | 0.0003 | **97** (96–97) | 933 ms | 0.0227 | **PASS** |
| `/en/brands/minotti` | **95** (92–95) | **2 655 ms** | 73 ms (62–83) | 0.0004 | **98** (98–99) | 564 ms | 0.0182 | **FAIL (Mobile LCP > 2.5s)** *(было Mobile 88 / TBT 299 ms)* |
| `/en/services/turnkey-construction` | **95** (95–98) | **2 553 ms** | 73 ms (9–83) | 0.0003 | **98** (97–98) | 665 ms | 0.0296 | **FAIL (Mobile LCP > 2.5s)** |
| `/en/estimate` | **97** (96–98) | 2 326 ms | 72 ms (68–100) | 0.0003 | **98** (98–98) | 508 ms | 0.0279 | **PASS** |

*На всех 8 страницах Accessibility = 100, Best Practices = 100, SEO = 100 (кроме нотифицированных лабораторных LCP/TBT).*

### 3.2. Подтверждённые первопричины TBT и задержки Mobile LCP
1. **`/ar/` — тяжёлый пересчёт стилей и компоновки RTL (`styleLayout: 2 582 ms`, одиночная длинная задача `974 ms`, `LCP = 3 303 ms`):**
   - Синхронный `<link id="twb-arabic-font" rel="stylesheet" href="/fonts/ibm-plex-sans-arabic.css">` в [`scripts/prerender.mjs`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/scripts/prerender.mjs#L78-L81) предзагружает только вес `500`, тогда как `<p class="home-hero__text">` (`LCP`-элемент в AR!) и `<h1>` используют `400` и `700`; подкачка начертаний вместе с отложенным `index-*.css` запускает полный RTL-шейпинг текста по **918** DOM-узлам.
2. **Единый стартовый бандл `index-24vK9PmW.js` (`632.8 KB` / `204 KB` gzip):**
   - Даёт `scriptEvaluation = 316–461 ms` и `UnusedJS = 49–58 KB` на первом экране, поскольку включает сразу все 4 словаря локализации (`i18n.js`), `framer-motion`, `lenis`, а также индексы каталога при старте.
3. **Удержание экрана загрузки `Loader.jsx` (`1 000–1 050 ms`):**
   - На `/en/procurement` (`2 696 ms`), `/en/brands/minotti` (`2 655 ms`) и `/en/services/turnkey-construction` (`2 553 ms`) и `/ar/` (`Render Delay 2 266–2 550 ms`) блокирует фиксацию отрисовки LCP на ~`1.0–1.5 s` при 4× замедлении CPU.
4. **Отсутствие `content-visibility: auto` на тяжёлых секциях вне первого экрана на `Home`:**
   - На длинной главной (`918` DOM-элементов, `30` отзывов, `12` FAQ-блоков с городами, марка клиентов) браузер строит layout до самого футера (`y ≈ 15 200 px`) в момент гидрации.

### 3.3. План оптимизации производительности (на согласование перед внедрением)
Без ухудшения качества изображений, дизайна, функциональности и удаления анимаций:
1. **Для `/ar/` (снижение `styleLayout` с 2 582 ms и LCP < 2.2 s):**
   - Инлайнить `@font-face` веса `400`, `500`, `700` `IBM Plex Sans Arabic` в критический CSS для `/ar/*` и добавить `<link rel="preload">` на `400` и `700`, убрав блокирующий `<link rel="stylesheet" href="/fonts/ibm-plex-sans-arabic.css">`.
2. **Изоляция тяжелых нижних секций:**
   - Добавить `content-visibility: auto; contain-intrinsic-size: auto <height>;` для секций ниже сгиба (`Clients`, `Testimonials`, `FAQ`, `Footer`) на главной и внутренних страницах — визуально ничего не меняется, но первоначальный RTL/Mobile layout сокращается в 2–3 раза.
3. **Сокращение стартового JS (`632 KB → ~320–380 KB`):**
   - Вынести языковые словари `uk`, `ru`, `ar` из `src/i18n.js` в лениво подгружаемые по активной локали чанки (предзагружая только 1 активный язык маршрута).
   - Инициализировать `Lenis` (`useLenis.js`) и `CookieConsent`/`FloatingDock` через `requestIdleCallback` / `pointerdown` после гидрации первого экрана, не блокируя основной поток при FCP/LCP.
4. **Проверка оптимизации `Loader.jsx` (строго после согласования с вами):**
   - Не блокировать атрибут/отрисовку первого контентного слоя за пределами `Loader` и рассмотреть `mix-blend`/прозрачность или сокращение минимального таймера удержания до 400–600 ms на мобильных для гарантированного Mobile LCP ≤ 2.0 s и TBT ≤ 100 ms.

---

## 4. Кросс-браузерный QA: `9 разрешений × 4 языка` и Доступность

- **Матрица Playwright на production (`64` проверки по `EN / RU / UA / AR`):**
  - Разрешения: `1440×900`, `1920×1080`, `768×1024`, `820×1180`, `1024×768`, `320×568`, `375×667`, `390×844`, `430×932`.
  - Результат: **`overflowX = 0`** (`64/64`), **`brokenImgs = 0`** (`64/64`), **`ErrorBoundary = 0`** (`64/64`), **`console/page/HTTP errors = 0`** (`64/64`), `dir="rtl"` на `/ar/*` и `ltr` на `EN/RU/UA`.
- **Доступность (`qa:accessibility`, `@axe-core/playwright` Mobile + Desktop):**
  - `/ar/`: **PASS** (`0` нарушений).
  - `/en/procurement/premium-furniture`: **PASS** (`0` нарушений).
