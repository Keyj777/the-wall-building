# ОТЧЁТ О ВЫПОЛНЕНИИ: SEO IMPLEMENTATION — PHASE 01

**Проект:** THE WALL BUILDING (`https://thewallbuilding.com/`)  
**Репозиторий:** `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building` (ветка `integration/agent-bridge`)  
**Дата:** 2026-12-28  
**Статус публикации:** **ЛОКАЛЬНО СОБРАНО И ПРОВЕРЕНО · PRODUCTION DEPLOY НЕ ВЫПОЛНЯЛСЯ (ожидается подтверждение владельца и реальный ID GA4/GSC)**

---

## 1. Итоги Phase 01 и обновление технического балла SEO

### Что устранено в Phase 01
1. **Soft 404 (код сайта + подготовленный Nginx конфиг):**
   - Исправлен пререндер [`scripts/prerender.mjs`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/scripts/prerender.mjs): вместо копирования главной страницы `dist/index.html` в `dist/404.html` теперь рендерится полноценная страница [`NotFound.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/NotFound.jsx) в дизайн-системе сайта с `<meta name="robots" content="noindex, nofollow" />`, без `canonical` и `hreflang`.
   - Устранён скрытый конфликт маршрутизации в [`App.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/App.jsx) и [`entry-prerender.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/entry-prerender.jsx): жадный маршрут `/:lang` перехватывал URL вида `/services/procurement` как `lang="services"` и отдавал 404. После замены на явные префиксы `/ua`, `/ru`, `/en`, `/ar` все 1 290 статических страниц рендерятся корректно.
   - Несуществующие динамические слаги на клиенте (`BrandDetail`, `Procurement`, `ServiceDetail`, `ProjectDetail`, `JournalPost`) отображают `<NotFound />` вместо скрытого редиректа.
   - Подготовлена новая конфигурация Nginx [`nginx-thewallbuilding.com.conf.proposed`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/nginx-thewallbuilding.com.conf.proposed) и diff [`nginx-soft404.diff`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/nginx-soft404.diff) с `try_files $uri $uri/index.html =404;` и `error_page 404 /404.html;`. **На VPS `31.131.24.253` изменения ещё не применялись.**
2. **CLS на `/procurement` и `/en/procurement` (`0.391–0.406 → 0.000`):**
   - В [`scripts/prerender.mjs`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/scripts/prerender.mjs#L21-L45) в `criticalVariants.procurement` включён `@use 'src/styles/components/procurement';` (`critical CSS procurement = 41 166 B`).
   - В 3-кратном прогоне Lighthouse Desktop CLS снизился с **`0.3912–0.4064`** до **`0.000`** (`0` во всех 3 прогонах), Mobile CLS составил **`0.0002`** (`0.0002–0.0003`), Playwright `PerformanceObserver` на 6 разрешениях зафиксировал **`CLS = 0`**.
3. **Страницы 196 брендов (756 пустых ссылок и Accessibility 6 → 0 ошибок):**
   - В [`BrandDetail.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/BrandDetail.jsx) добавлено резервное разрешение локализованного названия категории (`resolvedCategoryLabel`) через `getProcurementCategory(raw.category)`. Все **984** статические страницы брендов (`784` в `sitemap.xml`) теперь содержат осмысленный текст ссылки на категорию и корректный eyebrow-заголовок секции.
   - В [`SpecificationForm.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/SpecificationForm.jsx), [`ContactForm.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/ContactForm.jsx) и [`_contacts.scss`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/styles/components/_contacts.scss) добавлены `aria-label` для поля телефона и honeypot-поля (размер off-screen поля `44×44px`), а скрытый `<input type="file">` переведён в `hidden` без потери работы кнопки загрузки.
   - Проверка `qa:accessibility` на `/en/brands/molteni-c`, `/en/brands/minotti`, `/ar/brands/molteni-c`, `/en/procurement` и `/` прошла со статусом **`PASS` (`0` нарушений WCAG 2.2 AA)**.
4. **Google Analytics 4 (GA4) и Google Search Console (GSC):**
   - Реализована архитектура GA4 в [`src/lib/analytics.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/lib/analytics.js) и подключена ко всем формам, звонкам, WhatsApp, email, кнопкам расчёта стоимости и SPA-переходам. Meta Pixel (`1789198265410934`) и защита согласия cookie сохранены.
   - В [`src/components/Seo.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/Seo.jsx) и `.env.production` / `.env.example` добавлена необязательная переменная `VITE_GSC_VERIFICATION` и `VITE_GA_ID` (фиктивные значения в репозитории отсутствуют).

### Обновление оценки разделов аудита

| Направление | До Phase 01 | Локально / После деплоя Phase 01 | Причина изменения и открытые зависимости |
| :--- | :---: | :---: | :--- |
| Техническое SEO, индексация и CWV | **58 / 100** | **~82 / 100** *(после применения Nginx diff на VPS)* | Устранены CLS `0.406 → 0.000`, Soft 404 и скрытый баг маршрута `/services/procurement`. Остаются для Phase 02: замена `258` `noindex` зеркал на `301`, нормализация trailing slash и оптимизация Mobile LCP (включая preloader `1000 ms`) |
| SEO раздела Procurement и брендов | **48 / 100** | **~62 / 100** | Устранены `756` пустых ссылок и 6 ошибок Accessibility на страницах брендов. Остаются вне Phase 01: загрузка фото для 189 брендов, расширение текстов 25 категорий, индексация |
| Аналитика и отслеживание конверсий | **24 / 100** | **~78 / 100** *(после ввода реального `VITE_GA_ID`)* | Весь код 8 GA4-событий, SPA `page_view` без дублей и cookie gating готов и проверен на стенде. Ожидается реальный Measurement ID (`G-XXXXXXXXXX`) и настройка GSC |

---

## 2. Проверка аудит-комплекта и сохранность параллельных задач

- Изучены все 7 документов в `SEO_AUDIT/`: `SEO_AUDIT_REPORT.md`, `TECHNICAL_SEO_REPORT.md`, `PROCUREMENT_SEO_REPORT.md`, `COMPETITOR_ANALYSIS.md`, `KEYWORD_RESEARCH.csv`, `SEO_PAGE_MAP.csv`, `SEO_ROADMAP_90_DAYS.md`.
- Созданы полные резервные копии исходных файлов и текущего живого конфига Nginx (`/etc/nginx/conf.d/thewallbuilding.com.conf`) до внесения правок:  
  `/Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/scratch/backup-pre-phase01/`
- Проверка `git status -- public/img src/data/` подтвердила **`0` изменений** в фотографиях и файлах данных параллельной интеграции Premium Furniture.
- Телефон `+971 58 532 0771`, действующие URL, визуальный дизайн и нормы `ДБН` на `/guarantees` в Phase 01 не изменялись.

---

## 3. Сравнение ДО / ПОСЛЕ: CLS и Lighthouse (3 прогона на URL)

> [!NOTE]
> Базовые замеры ДО в `TECHNICAL_SEO_REPORT.md` выполнялись по живому HTTPS-серверу (Nginx HTTP/2 + gzip), тогда как локальная проверка ПОСЛЕ выполнялась на стенде HTTP/1.1 без сжатия gzip (`serve-dist-nginx.mjs`). По этой причине лабораторные FCP/LCP на медленной сети localhost выше (дополнительно влияет обязательный Preloader `1000 ms`), а независимая от сжатия метрика **CLS** и категории **Accessibility / Best Practices / SEO** сопоставляются напрямую.

| URL | Метрика | ДО (живой Nginx) | ПОСЛЕ (локальный стенд, 3 прогона: медиана и диапазон) |
| :--- | :--- | :---: | :--- |
| **`/en/procurement`** | Desktop CLS | **0.3912** *(0.4064 на `/procurement`)* | **`0.000`** (`0 – 0`) |
| **`/en/procurement`** | Mobile CLS | 0.0003 | **`0.0002`** (`0.0002 – 0.0003`) |
| **`/en/procurement`** | Desktop Perf / A11y / BP / SEO | 80 / 100 / 100 / 100 | **90** (`90–90`) / **100** / **100** / **100** *(TBT `0 ms`, LCP `1 683 ms`)* |
| **`/en/procurement`** | Mobile Perf / A11y / BP / SEO | 94 / 100 / 100 / 100 | **65** (`60–66`, несжатый HTTP) / **100** / **100** / **100** *(TBT `38 ms`)* |
| **`/`** | Desktop Perf / A11y / BP / SEO / CLS | 97 / 100 / 100 / 100 / 0.0002 | **92** (`91–93`) / **100** / **100** / **100** / **`0.000`** |
| **`/`** | Mobile A11y / BP / SEO / CLS / TBT | 100 / 100 / 100 / 0.0052 / 30 ms | **100** / **100** / **100** / **`0.0188`** (`0.0045–0.0188`) / `11 ms` |
| **`/en/brands/minotti`** | Desktop Perf / A11y / BP / SEO / CLS | 98 / 100 / 100 / 100 / — | **92** (`91–92`) / **100** / **100** / **100** / **`0.000`** |
| **`/en/brands/minotti`** | Mobile A11y / BP / SEO / CLS / TBT | 100 / 100 / 100 / 0.0003 / 299 ms | **100** / **100** / **100** / **`0.0004`** (`0.0002–0.0004`) / `23 ms` |
| **`/en/brands/molteni-c`** | Desktop Perf / A11y / BP / SEO / CLS | — | **92** (`91–93`) / **100** / **100** / **100** / **`0.000`** |
| **`/en/brands/molteni-c`** | Mobile A11y / BP / SEO / CLS / TBT | — | **100** / **100** / **100** / **`0.0003`** (`0–0.0004`) / `67 ms` |

---

## 4. Краулинг, HTTP-статусы, Accessibility и E2E (320px–1920px)

- **Аудит всех 1 290 HTML-файлов (`dist/`) и `dist/404.html`:**
  - `htmlCount`: **`1 290`** (из них **`984`** страниц брендов, `258` `/ar/*` RTL-страниц).
  - Пустые ссылки (`trulyEmptyLinksCount`, `zeroTitleOrEmptyStripBrandCount`): **`0`** *(было `756`)*.
  - Вхождения `undefined` в `<head>`: **`0`**.
  - Отсутствующий `canonical` на рабочих страницах: **`0` / `1 290`** *(включая исправленный `/services/procurement`)*.
  - `sitemap.xml`: **`1 032`** URL, `/404` отсутствует.
  - `dist/404.html`: `<meta name="robots" content="noindex, nofollow">` присутствует, `canonical` = `0`, `hreflang` = `0`, `<h1>Page not found</h1>`.
- **Эмуляция маршрутизации Nginx (`nginx-thewallbuilding.com.conf.proposed` на `127.0.0.1:4192`):**
  - `HTTP 200`: `/`, `/en/procurement`, `/en/brands/molteni-c`, `/ua/brands/molteni-c`, `/services/procurement`.
  - `HTTP 404` с телом `/404.html`: `/nonexistent-seo-test`, `/nonexistent-test-url`, `/en/brands/fake-brand-check`, прямой запрос `/404.html`.
- **`qa:accessibility` (WCAG 2.2 AA, `390×844` + `1440×900`):**
  - `/`, `/en/procurement`, `/en/brands/molteni-c`, `/en/brands/minotti`, `/ar/brands/molteni-c` -> **все 5 маршрутов `PASS`, `0` нарушений** *(было 6 нарушений на `molteni-c`)*.
- **`qa:seo`:**
  - `/`, `/en/procurement`, `/en/brands/molteni-c` -> **все `PASS` (`0` high/medium замечаний; 1 low на длину `<title>` 72 символа у Molteni&C)**.
- **Playwright E2E (`320×568`, `375×667`, `390×844`, `430×932`, `1440×900`, `1920×1080` на `/procurement`, `/en/brands/molteni-c`, `/nonexistent-seo-test`):**
  - Горизонтальный скролл: **`0` нарушений** на всех 18 проверках.
  - Битые изображения (`naturalWidth === 0`): **`0`**.
  - `CLS` (`PerformanceObserver`): **`0`** на всех 18 проверках.
  - Нажатие `Back home` на странице 404 переводит SPA на главную (`/`).

---

## 5. Проверка GA4, дедупликации событий и согласия cookie

Для проверки GA4 и GSC без изменения рабочего `dist/` был выполнен изолированный тестовый билд `.dist-ga-verify` с параметрами `VITE_GA_ID=G-TWBVERIFY1` и `VITE_GSC_VERIFICATION=twb-gsc-verify-token` (после теста `.dist-ga-verify` удалён):
- **Отказ от cookie (`cookie-consent = declined`):** `window.gtag` не инициализирован, запросов к `googletagmanager.com` — **`0`**.
- **Принятие cookie (`Accept`):** выполняется `gtag('config', 'G-TWBVERIFY1', { send_page_view: false, anonymize_ip: true })` и ровно **`1`** событие `page_view`; при SPA-переходе добавляется ровно **`1`** новое `page_view` (дубли в `StrictMode` исключены).
- **Все 8 целевых событий GA4 подтверждены в `window.dataLayer` (с сохранением Meta Pixel `fbq` и общего `event_id`):**
  1. `generate_lead` — единично при отправке `ContactForm` и `SpecificationForm`.
  2. `form_submit` — единично при успешной отправке любой из двух форм.
  3. `whatsapp_click` — при клике по ссылкам WhatsApp (в т.ч. Header/Footer/Dock/Contacts/Brand/FAQ/ServiceDetail).
  4. `phone_click` — при клике по `tel:`.
  5. `email_click` — при клике по `mailto:`.
  6. `request_quotation` — при клике по расчёту сметы на `Estimate`, `BrandDetail`, `Brands`, `Procurement`.
  7. `b2b_lead` — при выборе коммерческого типа объекта в `ContactForm` или B2B-запросах.
  8. `procurement_lead` — при отправке `SpecificationForm` или выборе направления FF&E в `ContactForm`.

---

## 6. Пошаговая инструкция для владельца: Google Search Console и Google Analytics 4

### Google Search Console (GSC)
1. Откройте [Google Search Console](https://search.google.com/search-console/) под вашим Google-аккаунтом.
2. Нажмите **«Добавить ресурс» (Add property)** → выберите тип **«Домен» (Domain)** → введите `thewallbuilding.com`.
3. Скопируйте выданную TXT-запись вида `google-site-verification=XXXXXXXXXXXX`.
4. **Рекомендуемый способ (DNS TXT):** откройте панель управления DNS вашего домена (Cloudflare или регистратор домена) → добавьте новую запись типа **`TXT`**, имя `@`, значение — скопированная строка → сохраните и нажмите **«Подтвердить»** в GSC (обычно обновляется за 5–30 минут).
   - *Альтернативный способ (через HTML-тег):* передайте мне строку токена, я добавлю её в `.env.production` (`VITE_GSC_VERIFICATION=...`) при финальной сборке.
5. После подтверждения перейдите в раздел **«Файлы Sitemap»** → введите **`https://thewallbuilding.com/sitemap.xml`** → нажмите **«Отправить»** (загрузит все `1 032` URL на EN/RU/UA/AR).
6. Через инструмент **«Проверка URL» (URL Inspection)** последовательно нажмите **«Запросить индексирование»** для приоритетных страниц: `https://thewallbuilding.com/`, `/en/procurement`, `/ua/`, `/ru/`, `/ar/`, `/en/brands/minotti`, `/en/services/turnkey-construction`.

### Google Analytics 4 (GA4)
1. Откройте [Google Analytics](https://analytics.google.com/) → **Администратор → Создать ресурс → Веб-поток** (`https://thewallbuilding.com`, часовой пояс `Dubai (GMT+4)`, валюта `AED` или `USD`).
2. Скопируйте ваш **Идентификатор показателя (Measurement ID)** формата **`G-XXXXXXXXXX`**.
3. Передайте мне этот идентификатор, чтобы я прописал его в `.env.production` (`VITE_GA_ID=G-XXXXXXXXXX`) перед финальной сборкой и деплоем.
4. После публикации в интерфейсе GA4 перейдите в **Администратор → События** и отметьте как ключевые (Conversions): `generate_lead`, `procurement_lead`, `b2b_lead`, `request_quotation`, `whatsapp_click`, `phone_click`.

---

## 7. Скриншоты верификации

- [phase01-procurement-1440.png](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/phase01-procurement-1440.png) — `/procurement` (Desktop `1440×900`, CLS = 0)
- [phase01-procurement-390.png](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/phase01-procurement-390.png) — `/procurement` (Mobile `390×844`)
- [phase01-molteni-1440.png](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/phase01-molteni-1440.png) — `/en/brands/molteni-c` (Desktop `1440×900`, восстановленная ссылка `Premium Furniture →` и kicker)
- [phase01-molteni-390.png](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/phase01-molteni-390.png) — `/en/brands/molteni-c` (Mobile `390×844`)
- [phase01-404-1440.png](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/phase01-404-1440.png) — `/nonexistent-seo-test` (`HTTP 404`, Desktop `1440×900`)
- [phase01-404-390.png](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/phase01-404-390.png) — `/nonexistent-seo-test` (`HTTP 404`, Mobile `390×844`)

---

## 8. Изменённые файлы и действия до production-публикации

### Изменённые и созданные файлы
- Конфигурация и сборка: [`.env.production`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.env.production), [`.env.example`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.env.example), [`scripts/prerender.mjs`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/scripts/prerender.mjs)
- Ядро маршрутизации, SEO и аналитики: [`src/App.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/App.jsx), [`src/entry-prerender.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/entry-prerender.jsx), [`src/components/Seo.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/Seo.jsx), [`src/lib/analytics.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/lib/analytics.js)
- Страницы, формы и стили: [`src/pages/NotFound.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/NotFound.jsx), [`src/pages/BrandDetail.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/BrandDetail.jsx), [`src/pages/Brands.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Brands.jsx), [`src/pages/Procurement.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Procurement.jsx), [`src/pages/Estimate.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Estimate.jsx), [`src/pages/ServiceDetail.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/ServiceDetail.jsx), [`src/pages/ProjectDetail.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/ProjectDetail.jsx), [`src/pages/JournalPost.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/JournalPost.jsx), [`src/components/ContactForm.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/ContactForm.jsx), [`src/components/SpecificationForm.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/SpecificationForm.jsx), [`src/components/FAQ.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/FAQ.jsx), [`src/styles/components/_contacts.scss`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/styles/components/_contacts.scss)
- Конфиги и отчёт: [`nginx-thewallbuilding.com.conf.proposed`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/nginx-thewallbuilding.com.conf.proposed), [`nginx-soft404.diff`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/nginx-soft404.diff), [`SEO_PHASE_01_REPORT.md`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_PHASE_01_REPORT.md)

### Что нужно для публикации Phase 01 на сервер
1. Передайте реальный **`VITE_GA_ID` (`G-XXXXXXXXXX`)** и при необходимости токен **`VITE_GSC_VERIFICATION`** (или подтвердите настройку DNS TXT-записи в GSC).
2. Подтвердите применение новой конфигурации Nginx ([`nginx-soft404.diff`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/nginx-soft404.diff)) и загрузку финальной сборки `dist/` на production VPS.
