# ОТЧЁТ: GOOGLE ANALYTICS 4 (`G-P20XGXD9G3`), GSC И PRODUCTION DEPLOY — THE WALL BUILDING

**Проект:** THE WALL BUILDING (`https://thewallbuilding.com/`)  
**Дата обновления:** 2026-12-28 (`20:10 GST`)  
**База Git:** ветка `integration/agent-bridge`, коммит `27049b2` + локальные изменения SEO Phase 01 и GA4 (`VITE_GA_ID=G-P20XGXD9G3`, выгружено на production `31.131.24.253`, ожидает финального Git-коммита после утверждения владельцем)  
**Изоляция параллельных работ:** `TASK-004 | Premium Furniture` (`87` мастеров WebP + `725` адаптивных файлов `29` брендов) сохранена исключительно в локальном стэше (`task004_stash`) и **на production не выгружалась** (`0` файлов `/img/brands` в `dist/`).  
**Статус GA4 (`G-P20XGXD9G3`) и интеграций Phase 01:** **GA4 READY (`10/10` проверок пройдено) · PRODUCTION LIVE** *(с честным указанием остаточных фоновых наблюдений по DNS-окну Openprovider, baseline Lighthouse Mobile TBT и приостановленному по согласованию GBP)*.

> [!NOTE]
> По решению владельца **Bing Webmaster Tools** и **IndexNow** отключены и не используются; **Google Business Profile (GBP)** приостановлен до согласования данных и не публиковался; бюджет строго **0 AED**.

---

## 1. Подключение и настройка Google Analytics 4 (`G-P20XGXD9G3`)

| Параметр / Требование | Фактический результат | Подтверждение |
| :--- | :--- | :--- |
| **1. `VITE_GA_ID` в production** | `VITE_GA_ID=G-P20XGXD9G3` в [`.env.production`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.env.production); в живом JS-бандле подтверждён именно `G-P20XGXD9G3` | `curl` живого `assets/index-24vK9PmW.js` |
| **2. Отсутствие дублей и чужих ID** | В `dist/` найден только `G-P20XGXD9G3` (`0` GTM / посторонних ID); в DOM на странице ровно `1` `<script src="https://www.googletagmanager.com/gtag/js?id=G-P20XGXD9G3">`; в GA4 `Подключенные теги сайта` = **`0`**; в коде добавлен guard `window.__twbGaConfigured !== ga` | Скан `dist/`, DOM check, скриншот `step_204.png` |
| **3. Все 8 событий в коде и live-сети** | Передаются строго целевые события с уникальным `event_id` и атрибуцией; живой контейнер `https://www.googletagmanager.com/gtag/js?id=G-P20XGXD9G3` отвечает HTTP 200; все `/g/collect` возвращают HTTP `204` | `verify-ga4-dist-consent.mjs`, `qa-ga4-live-e2e.mjs`, `task-7399` |
| **4. Ключевое событие `generate_lead`** | Создано и отмечено как ключевое событие в `Ключевые события`; в коде вызывается строго после HTTP `200` от `/api/telegram` (на HTTP `500` и при honeypot не срабатывает); `form_submit` как ключевое событие не отмечено (`0` двойного учёта) | Скриншоты `step_224.png`, `step_294_shot_1.png` (`generate_lead: 1 / 100 %`) |
| **5. Связь GA4 ↔ Google Search Console** | Аккаунт **`THE WALL BUILDING` (`422065981`)**, ресурс **`571820816`**, поток **`16641935679`** связан с Доменным ресурсом `sc-domain:thewallbuilding.com` (`sazonovprofessional@gmail.com`) | Скриншот `step_247.png` |
| **6. Срок хранения данных** | `Данные о событиях` и `Пользовательские данные` переведены на **`14 мес.`** (`Сбросить при новом действии пользователя: ON`) | Скриншот `step_210_shot_1.png` |
| **7. Автоотслеживание форм OFF** | В `Улучшенная статистика` отключены `Взаимодействия с формами` (и `Изменения состояния страницы в истории браузера`); подтверждено в live `gtag/js` (`form_interactions: false`) | Скриншот `step_202_shot_1.png` + анализ live `gtag/js` |
| **8. Строгий Cookie Consent** | До выбора пользователя и после нажатия `Decline` (вкл. перезагрузку `F5` и клики по `tel:`/`wa.me`): `script[src*="googletagmanager"]` = **`0`**, `typeof window.gtag === "undefined"`, сетевых запросов в Google Analytics = **`0`** | `qa-ga4-live-e2e.mjs` (`beforeAccept` & `afterDecline`) |
| **9. Резервная копия и деплой** | На VPS `31.131.24.253` создана копия `/var/www/thewallbuilding.com/backups/pre-ga4-20261228-174526`; выгружен свежий `dist/` + `.gz` и обновлён `SEO_AUDIT/twb-security-headers.conf.proposed` (`https://analytics.google.com` добавлен в CSP `connect-src`); `nginx -t` → OK, `systemctl reload nginx`, `thewallbuilding-api` `active` | SSH deploy log `task-7376` + live `curl -I` |
| **10. Реальные события в GA4 Realtime и DebugView** | В интерактивном WebView-браузере с `?ga_debug=1` (`src/lib/analytics.js`) все **8/8** целевых событий приняты живой аналитикой **`G-P20XGXD9G3`** | Скриншоты `step_304_shot_1.png`, `step_306_shot_1.png`, `step_306_shot_2.png`, `step_308_shot_1.png`, `step_312_shot_1.png` |

---

## 2. Подтверждённые данные из GA4 Realtime и DebugView (`28.12.2026`)

- **GA4 Realtime (`Обзор в режиме реального времени`, ресурс `571820816`, `G-P20XGXD9G3`):**
  - Активные пользователи: **`1`** (30 мин. / 5 мин.).
  - Зафиксированные события (`1–15 из 15`): **`page_view` (`12`)**, **`calculator_complete` (`4`)**, `scroll` (`3`), **`calculator_start` (`2`)**, `click` (`2`), `user_engagement` (`2`), **`email_click` (`1`)**, `first_visit` (`1`), `form_submit` (`1`), **`generate_lead` (`1`)**, **`phone_click` (`1`)**, `session_start` (`1`), **`specification_upload` (`1`)**, **`telegram_click` (`1`)**, **`whatsapp_click` (`1`)**.
  - Ключевые события (`1–1 из 1`): **`generate_lead` — `1` (`100 %`)**.
- **GA4 DebugView (`Устройство для отладки`: `Apple`, `0` ошибок):**
  - Всего за 30 мин.: **`21`** событие (`20` обычных, **`1` зелёное ключевое `generate_lead`**, **`0` ошибок**).
  - В списке и таймлайне DebugView подтверждены: `page_view` (`8`), `calculator_complete` (`4`), `calculator_start` (`2`), `email_click` (`1`), `form_submit` (`1`), `generate_lead` (`1`), `phone_click` (`1`), `specification_upload` (`1`), `telegram_click` (`1`), `whatsapp_click` (`1`).
- *Техническое примечание:*
  - На самой первой загрузке страницы в браузере GA4 Enhanced Measurement `Просмотры страниц -> Загрузка страниц` дополнительно отправляет начальный `_s=1 page_view` рядом с явным `trackPageView` (поэтому в Realtime `page_view: 12`, а в DebugView `page_view: 8`); переходы SPA по маршрутам и все 8 бизнес-событий не дублируются.
  - Трафик от headless Playwright (`HeadlessChrome`) корректно отфильтровывается встроенной защитой от ботов GA4, поэтому живая приёмка проводилась через интерактивный WebView-браузер (при проверке с `?ga_debug=1` контактные протоколы `mailto:` / `wa.me` / `t.me` сработали в React и отправили `/g/collect` HTTP 204 до системного перехвата схем `mailto:`/`whatsapp:`/`tg:`).

---

## 3. Финальная пост-деплойная проверка сайта (`EN / RU / UA / AR`) и SEO/GSC

- **Desktop / Tablet / Mobile × 4 языка (`qa-ga4-live-e2e.mjs` после выкладки `G-P20XGXD9G3`):**
  - Проверены `1440×900` (`/`, `/ru/`, `/ua/`, `/ar/`), `768×1024` (`/`, `/ar/`), `390×844` (`/`, `/ru/`, `/ua/`, `/ar/`) и `320×568` (`/en/procurement`) — **11/11**: `HTTP 200`, `overflow: false`, `brokenImgs: []` (после скролла), ровно `1` скрипт `G-P20XGXD9G3`, `consoleErrors: []`, `networkErrors: []`.
  - Проверенный H1 на `/en/procurement`: `"Furnishing & object procurement"` (пробел восстановлен).
  - Сохранность параллельных изменений подтверждена визуально по свежим скриншотам: [Desktop EN 1440×900](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-ga4-home-1440x900.png), [Desktop AR RTL 1440×900](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-ga4-ar-1440x900.png), [Tablet EN 768×1024](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-ga4-home-768x1024.png), [Tablet AR 768×1024](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-ga4-ar-768x1024.png), [Mobile EN 390×844](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-ga4-home-390x844.png), [Mobile AR 390×844](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-ga4-ar-390x844.png), [Procurement 320×568](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/prod-ga4-en-procurement-320x568.png).
- **Пост-деплойные проверки `website-quality-toolkit` (после выкладки `G-P20XGXD9G3`):**
  - `qa:headers` (`/`): **PASS** (`0` замечаний).
  - `qa:links` (`/`): **PASS** (`57` уникальных URL, `0` битых).
  - `qa:seo` (`/` и `/en/procurement`): **PASS** (`0` замечаний).
  - `qa:accessibility` (`/`): **PASS** (`0` нарушений WCAG 2.2 AA).
  - `qa:quick` (`/`): отметил ожидаемые отложенные `loading="lazy"` изображения при `scrollY = 0` (`8` на `390×844`, `2` на `1440×900`), при скролле все загружаются с `0` битых.
- **Google Search Console (`sc-domain:thewallbuilding.com`) и DNS HOSTiQ:**
  - `6/6` индексируемых URL (`/`, `/ru/`, `/ua/`, `/ar/`, `/en/procurement`, `/en/brands/minotti`) прошли живой тест (`URL доступен Google`, canonical главной очищен от `kasper.ua` → `https://thewallbuilding.com/`) и поставлены в очередь переиндексирования; `sitemap.xml` — `Успешно` (`1 032` URL); `/nonexistent-seo-audit-404` — `Не найдено (404)`.
  - Запись Bing CNAME удалена в панели HOSTiQ (`@8.8.8.8` пусто), на авторитативном `ns1.openprovider.nl` на момент проверки ещё действует `verify.bing.com.` в рамках окна синхронизации `2–48 ч`.
- **Baseline Lighthouse `runs=3` (выполнен на пред-GA4 сборке SEO Phase 01, приведён для прозрачности):**
  - `/` Desktop **97** (`0 ms` TBT, **PASS**); `/` Mobile **66** (`2 282 ms` Lab TBT при 4× замедлении CPU из-за синхронного бандла `Home` + 1000 ms прелоудера + Framer Motion + Meta Pixel, LCP `1 572 ms`, CLS `0.0196`); `/en/procurement` Desktop **93** / BP **93** (блокировка A/B-телеметрии Meta Pixel в CSP), Mobile **85** (LCP `2 703 ms`, CLS `0.0003`).
- **Незавершённые/отложенные работы вне текущей GA4-задачи:** **GBP** (приостановлен до подтверждения данных) и **TASK-004 | Premium Furniture** (`29` брендов готовы локально в стэше, `5` неоднозначных брендов шкафов/спален ждут решения по табличке [`task004_ambiguous_closets_plate.jpg`](file:///Users/mr.sazonov/.gemini/antigravity/brain/52e77ae4-d2e1-4075-ae94-4660e63958ee/task004_ambiguous_closets_plate.jpg)).
