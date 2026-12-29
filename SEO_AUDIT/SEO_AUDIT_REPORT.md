# ИТОГОВЫЙ SEO-АУДИТ САЙТА THE WALL BUILDING

**Домен:** `https://thewallbuilding.com/`  
**Локальный проект:** `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building` (ветка `main`, коммит `c52fbcf`)  
**Дата аудита:** 2026-12-28  
**Статус:** Read-Only аудит завершён. Изменения кода, дизайна, БД, сервера или деплоя не выполнялись.

---

## Состав комплекта отчётности в папке `SEO_AUDIT/`
1. [SEO_AUDIT_REPORT.md](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_AUDIT_REPORT.md) — сводный аудит, методика оценки, 12 обязательных блоков.
2. [TECHNICAL_SEO_REPORT.md](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/TECHNICAL_SEO_REPORT.md) — полный технический аудит (1 290 HTML, Soft 404, CWV, Lighthouse, Axe, JS Rendering, JSON-LD, сервер).
3. [PROCUREMENT_SEO_REPORT.md](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/PROCUREMENT_SEO_REPORT.md) — детальный аудит 25 категорий, `/procurement`, `/brands` и 196 страниц производителей (784 URL).
4. [COMPETITOR_ANALYSIS.md](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/COMPETITOR_ANALYSIS.md) — анализ 5 заданных конкурентов + ТОП-10 лидеров выдачи Google в Дубае, Keyword/Content Gap.
5. [KEYWORD_RESEARCH.csv](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/KEYWORD_RESEARCH.csv) — семантическое ядро (65 коммерческих/гео/B2B-кластеров на RU / EN / AR с приоритетами P0–P3).
6. [SEO_PAGE_MAP.csv](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_PAGE_MAP.csv) — целевая структура URL (сохранить / оптимизировать / создать / переадресовать, антиканнибализация).
7. [SEO_ROADMAP_90_DAYS.md](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_ROADMAP_90_DAYS.md) — детальный план работ на 7, 30, 60 и 90 дней с оценкой трудозатрат и KPI.

---

## 1. Общая оценка SEO сайта (39 / 100) и методика расчёта

Общий балл рассчитывается как **взвешенная сумма по 6 направлениям SEO** (`0–100`), где базовые 100 баллов каждого блока снижаются только за **инструментально подтверждённые** дефекты (краулер `dist/` + живые HTTP/Lighthouse/Axe/SERP-проверки):

| № | Направление аудита | Вес | Оценка (0–100) | Вклад в итог | Ключевые причины снижения балла |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | Техническое SEO, индексация и CWV | 20% | **58** | 11.6 | Soft 404 на Nginx (`200 OK`), `258` `noindex` зеркал вместо `301`, Desktop CLS `0.406` на `/procurement`, Mobile LCP `2.5–2.8s` на внутренних страницах, дубли со слэшем |
| 2 | Контент, семантика и On-Page SEO | 18% | **54** | 9.7 | `864` длинных `Title` (>65 симв.), тонкие услуги (`311` сл.), проекты (`180` сл.) и статьи (`157` сл.), нормы `ДБН` на `/guarantees`, нет отдельных страниц под ремонт/B2B/Owner's Rep |
| 3 | SEO раздела Procurement и брендов | 18% | **48** | 8.6 | `0` проиндексированных URL в Google, пустой анкор `→` на **756** страницах брендов + Axe FAIL, нет фото на **189 / 196** брендах, тонкие 25 категорий (`349` сл.), пустые `alt=""` на карточках категорий |
| 4 | Географическое и Local SEO (GBP / NAP) | 16% | **22** | 3.5 | **Коллизия телефона `+971 58 532 0771` с сайтом автопроката `theroyalrental.ae`**, отсутствие GBP / Clutch / Houzz / 2GIS, 0 гео-посадочных Дубая, устаревший кэш Малаги в Google |
| 5 | Аналитика и отслеживание конверсий | 14% | **24** | 3.4 | `VITE_GA_ID`, `VITE_PLAUSIBLE_DOMAIN` и GTM **не подключены в production-бандле** (`0` органик-атрибуции), нет DNS/HTML верификации GSC, неполная проверка `POST /api/telegram` |
| 6 | Внешний авторитет и конкурентность в SERP | 14% | **18** | 2.5 | Отсутствие в ТОП-20 по проверенным запросам Дубая, только `1 / 11` кейс в Дубае, смешение бренда в поиске с `thewalls.ae`, отсутствие ссылочного профиля |
| **—** | **ИТОГОВЫЙ БАЛЛ SEO** | **100%** | — | **39.3 -> 39 / 100** | **Критический коммерческий разрыв на сильной пререндер-основе главной страницы** |

---

## 2. Ключевые показатели охвата и индексации

- **Проверено страниц (полный аудит):** **1 290** статических HTML-документов (`dist/`), **1 032** живых URL в `https://thewallbuilding.com/sitemap.xml`, `11` edge-URL (Soft 404, trailing slash, `/en/`, `/robots.txt`), **`qa:links`** (69 уникальных ссылок на `/`), **`qa:headers`**, **`qa:seo`**, **`qa:accessibility`**, **`qa:performance`** (`/` + `/procurement` + `/en/procurement` + `/en/brands/minotti`), **15** сайтов конкурентов.
- **Количество индексируемых страниц (готовых к индексу):** **1 032** канонических URL (`258` уникальных маршрутов × 4 языка: `/`, `/ua/`, `/ru/`, `/ar/`, включая 784 страницы брендов и 100 страниц категорий комплектации). Ещё **258** страниц (`/en/` + legacy без префикса) закрыты через `noindex, follow`.
- **Количество подтверждённо проиндексированных страниц в Google (на 28.12.2026):**
  - В открытом поиске Google по оператору `site:thewallbuilding.com` отображается лишь **~6 устаревших сниппетов** со старым испанским адресом (*Málaga, C. Marqués de Larios, 9*).
  - Операторы `site:thewallbuilding.com/procurement`, `site:thewallbuilding.com/brands`, `site:thewallbuilding.com/ua/`, `site:thewallbuilding.com/ru/`, `site:thewallbuilding.com/ar/` возвращают **`0` результатов**.
  - Точное количество страниц в статусе Google Search Console (*Indexed*, *Crawled — currently not indexed*, *Discovered*) **недоступно** до предоставления доступа к GSC или подключения верификации домена.

---

## 3. Критические ошибки (`P0`) — немедленное устранение перед масштабированием трафика

1. **Конфликт NAP и путаница сущности (Local SEO):** телефон **`+971 58 532 0771`** физически опубликован на действующем сайте автопроката в Дубае **`theroyalrental.ae`** (проверено в HTML `https://theroyalrental.ae/` и индексе Google). Одновременно отсутствует профиль Google Business Profile (GBP), а имя бренда в выдаче пересекается с `thewalls.ae`.
2. **Слепое пятно аналитики (GA4 / GSC отсутствуют в production):** в `.env.production` задан только `VITE_FORM_ENDPOINT=/api/telegram`, поэтому GA4 (`VITE_GA_ID`), GTM и Plausible в скомпилированном JS **полностью отключены**. Невозможно измерить ни органический трафик в разрезе посадочных, ни органические лиды из форм, WhatsApp, телефона и калькулятора. Нет DNS TXT / HTML-верификации GSC.
3. **Soft 404 на всех несуществующих адресах:** Nginx fallback `try_files $uri $uri/index.html /index.html;` отдаёт **`HTTP 200 OK` с полным HTML главной** на любые битые/старые URL (`/nonexistent`, удалённые слаги), отравляя краулинг.
4. **Провал Desktop `CLS = 0.391–0.406` на `/procurement` и `/en/procurement`:** из-за отсутствия `_procurement.scss` в критическом CSS `prerender.mjs` 6 карточек категорий прыгают при перестройке в сетку на 950 мс (`Desktop Perf = 79–80` при `97` на главной).
5. **Пустой анкор (`→`) на 756 из 784 страниц брендов + fail Accessibility (`Axe link-name`):** у 189 брендов в `procurementBrandsIndex.js` и `brandDetails/` отсутствует `categoryLabel`, поэтому обратная ссылка на категорию в `BrandDetail.jsx` рендерится без текста.
6. **Несоответствие доверительного контента рынку ОАЭ:**
   - На `/guarantees` (UA/RU/EN) указаны **украинские нормы `ДБН / DBN`** вместо регламентов ОАЭ (**Dubai Municipality / Trakhees / DDA / Emaar ECM / Civil Defence**).
   - `10` из `11` проектов в `/projects` находятся в Испании и лишь `1` — в Дубае.
7. **Массовое усечение метатегов и тонкие деньги-страницы:** `864 / 1 032` (83.7%) `<title>` превышают 65 символов; основные услуги в `/services/*` содержат в среднем **311 слов** вместо 1 200–1 800, а `POST /api/telegram` при пустом JSON `{}` отвечает `HTTP 200 {"success":true}` (слабая серверная валидация и риск мусорных срабатываний конверсии при проверках).

---

## 4. Краткое сравнение с конкурентами

*(Подробная таблица по 15 доменам и SWOT — в [`COMPETITOR_ANALYSIS.md`](./COMPETITOR_ANALYSIS.md).)*

- **По технической базе главной `/` (`Lighthouse Mobile 97 / Desktop 97`)** и чистому 4-язычному пререндерингу (`ua/ru/en/ar` с `hreflang`) THE WALL BUILDING уже **превосходит** `markin.ae` (HTML 1.16 MB), `pag-renovation.com` (нет `hreflang`, спам в H1), `nikoliers-global.com` (нет JSON-LD/hreflang) и `zeromaxgroup.ae` (расфокус на Ташкент).
- **По структуре коммерческого спроса и контента** THE WALL BUILDING серьёзно **уступает** профильным игрокам Дубая:
  - **`buildsmith.ae`** (1 073 URL), **`vhc.ae`**, **`xenainteriordesign.com`** (895 URL), **`antonovich-design.ae`** — разделяют страницы *строительство вилл*, *ремонт вилл*, *ремонт апартаментов*, *коммерческий Fit-Out*, *кухни/бассейны*, детально описывают **DM / Trakhees / Nakheel / Emaar NOC** и закрывают **все элитные комьюнити** (Palm Jumeirah, Emirates Hills, Dubai Hills, District One, Jumeirah Bay, Al Barari).
  - **`ownerside.ae`** и **`tanmupms.com`** — забирают высокомаржинальных инвесторов за счёт выделенных страниц **Owner's Representative**, проверки договоров FIDIC/BOQ и кейсов по локациям.
  - **`interni.ae`** — побеждает в **FF&E Procurement** за счёт гайдов по ценам, срокам и методологии в Дубае, тогда как наши 25 категорий имеют по ~349 слов, а 189 из 196 брендов не имеют фотографий.
  - **`domusmoderna.ae`** и **`remontbureau.ae`** — опережают в RU/AR-сегменте благодаря локальным Google-отзывам в первом экране, фокусу на NOC и отдельным посадочным под ремонт вилл/апартаментов.

---

## 5. Недостающие посадочные страницы и география (Anti-Cannibalization Plan)

Вместо массового клонирования однотипных гео-дублей необходимы **только уникальные коммерческие кластеры с реальной строительной спецификой** (подробная карта — в [`SEO_PAGE_MAP.csv`](./SEO_PAGE_MAP.csv)):

1. **Новые ключевые услуги (разведение интентов с общим `/turnkey-construction`):**
   - `/services/villa-construction-dubai` (новое строительство G+1/G+2 с нуля)
   - `/services/villa-renovation-dubai` (реновация, перепланировка, пристройки)
   - `/services/apartment-renovation-dubai` (апартаменты и пентхаусы)
   - `/services/owners-representative-dubai` (представительство заказчика, аудит FIDIC/BOQ — прямой ответ на запрос ТЗ и конкурента `ownerside.ae`)
   - `/services/commercial-fit-out-dubai` (офисы, рестораны, клиники, ритейл)
2. **Выделенное B2B-направление (сейчас 0 страниц):**
   - `/b2b-developers-hospitality` (девелоперы, многоюнитная отделка, коммерческие застройщики)
   - `/b2b-procurement-ffe-ose` (комплектация отелей, serviced apartments, FF&E & OS&E по нормам Civil Defence)
3. **Приоритетные географические посадочные (7 страниц с уникальной спецификой регуляторов и логистики):**
   - `/locations/palm-jumeirah` *(Nakheel + Trakhees + морская коррозия/остекление)*
   - `/locations/emirates-hills` *(Emaar ECM + DM/DDA + индивидуальные особняки)*
   - `/locations/dubai-hills-estate` *(Emaar + Emerald Hills/Fairway Vistas)*
   - `/locations/district-one` *(MBR City / Meydan)*
   - `/locations/jumeirah-bay-island` *(ультра-прайм прибрежные виллы)*
   - `/locations/al-barari` *(крупные эко-участки и ландшафт)*
   - `/locations/abu-dhabi` *(Saadiyat Island / Al Jubail / DMT — подтверждено отзывами и планом географии)*
   - *Примечание: Швейцария, Испания, Польша, Чехия остаются на странице `/about` + портфолио/FAQ до появления выделенных локальных офисов/лицензий и подтверждённых кейсов в каждой из этих стран.*
4. **Экспертный контент в `/journal/` (MOFU):** 6–8 глубоких руководств (`1 200–1 800` слов) по ценам ремонта/строительства вилл в Дубае, сметам FF&E и получению разрешений NOC/DM/Trakhees.

---

## 6. Главные точки роста и приоритеты (P0 – P3)

- **P0 (Дни 1–14 — критические блокеры индексации и доверия):**
  1. Разрешить конфликт номера `+971 58 532 0771` (`theroyalrental.ae`), создать и верифицировать **Google Business Profile** (I-Rise Tower, Barsha Heights), переиндексировать бренд-сниппет вместо Малаги.
  2. Настроить **GA4 + GTM (или прямой `VITE_GA_ID`) + Google Search Console (DNS TXT)**; дополнить `trackContactClick` на формах/кнопках и включить строгую валидацию `/api/telegram`.
  3. Исправить **Soft 404** (выдать статус `404` + `/404.html`), перевести **258** `noindex` зеркал (`/en/`, unprefixed) и URL со слэшем `/` на **301-редиректы**.
  4. Исправить **Desktop CLS `0.40` на `/procurement`** (добавить `_procurement.scss` в критический CSS пререндера).
  5. Вернуть **`categoryLabel` 189 брендам** (устранение 756 пустых ссылок `→` и ошибок Axe `link-name`).
  6. Заменить **`ДБН / DBN`** в `Guarantees.jsx` на стандарты Дубая и актуализировать `/about` / контакты.
- **P1 (Дни 15–45 — коммерческие воронки и Procurement):**
  - Сократить `864` длинных `Title` до 55–60 символов; разделить и наполнить 7 базовых услуг + запустить **5 новых посадочных** (`Villa Construction`, `Villa Renovation`, `Apartment Renovation`, `Owner's Representative`, `Commercial Fit-Out`) и **2 B2B-страницы**.
  - Доработать **25 категорий Procurement** до `800–1 200` слов, добавить информативные `ALT`-теги и поэтапно загрузить реальные фото на **ТОП-40 Tier-1 брендов**.
  - Оптимизировать чанки `/brands` (снизить HTML с `409 KB` и JS `621 KB`) и предзагрузку для Mobile LCP (`< 2.5 s`).
- **P2 (Дни 46–75 — гео-кластеры Дубая и Local/Off-site):**
  - Запуск 7 районных посадочных (`Palm Jumeirah`, `Emirates Hills`, `Dubai Hills`, `District One`, `Jumeirah Bay`, `Al Barari`, `Abu Dhabi`), публикация 4+ реальных кейсов по Дубаю, профили **Clutch, Houzz, LinkedIn, Instagram, 2GIS.ae, YellowPages.ae**.
- **P3 (Дни 76–90 — авторитет, журнал и масштабирование 196 брендов):**
  - Публикация BOFU/MOFU руководств в `/journal/`, перелинковка из статей и кейсов на услуги и Procurement, де-шаблонизация и дозагрузка визуалов для оставшихся 156 брендов Tier-2, оценка подключения Cloudflare CDN для глобального TTFB.

---

## 7. Сводная оценка трудозатрат и 90-дневный план

*(Оценка времени ориентировочная — на базе объёма 1 032 URL, 5+2 новых шаблонов, 7 гео-страниц и 4 языков; детальный график — в [`SEO_ROADMAP_90_DAYS.md`](./SEO_ROADMAP_90_DAYS.md).)*

| Фаза | Горизонт | Фокус работ | Ориентировочные трудозатраты | Главный измеримый результат |
| :--- | :---: | :--- | :---: | :--- |
| **Фаза 1 (P0)** | Дни 1–7 | GSC/GA4/GTM, Soft 404 + 301-редиректы, CLS `/procurement`, `categoryLabel`, `ДБН -> DM/Trakhees`, решение вопроса с NAP-телефоном и заявка на GBP | 28–38 ч | 0 критических тех. ошибок, 100% трекинг лидов, CLS `< 0.05`, старт чистой индексации в GSC |
| **Фаза 2 (P1)** | Дни 8–30 | Переработка 864 `Title`/`Desc`, углубление 7 текущих услуг до 1 200+ сл., запуск 5 новых услуг + 2 B2B страниц на 4 языках, улучшение 25 категорий Procurement | 95–130 ч | +28 транзакционных URL (7 × 4 яз.), полная семантическая матрица без каннибализации |
| **Фаза 3 (P2)** | Дни 31–60 | 7 комьюнити-лендингов Дубая и Абу-Даби, Tier-1 ТОП-40 брендов с реальными фото и гайдами, локальные каталоги Clutch/Houzz/LinkedIn/2GIS, новые кейсы ОАЭ | 90–125 ч | Выход в локальный индекс по районам, рост E-E-A-T и переходов из Maps/каталогов |
| **Фаза 4 (P3)** | Дни 61–90 | 8 экспертных гайдов в `/journal/`, сквозная перелинковка статей/проектов, оптимизация веса `/brands` (`621 KB -> <250 KB`), цикл Tier-2 брендов и CDN/TTFB тюнинг | 70–95 ч | Сформированная B2B/B2C-воронка по всему ядру, все шаблоны CWV в зелёной зоне на Mobile и Desktop |

---

## 8. Источники данных и верификация ограничений
- **Исходный код и локальная сборка:** анализ `src/`, `scripts/prerender.mjs`, `scripts/optimize-images.mjs`, `.env.production` и всех **1 290** сгенерированных HTML-файлов в `dist/` (собственный read-only краулер Node.js).
- **Инструментальные замеры `website-quality-toolkit` (живой `https://thewallbuilding.com/`, 28.12.2026):**
  - `qa:headers` (`2026-12-28_14-25-15`), `qa:links` (`2026-12-28_14-25-37`, 69 ссылок), `qa:seo` (`/`, `/procurement`, `/en/brands/molteni-c`), `qa:accessibility` (`/`, `/en/brands/molteni-c`), `qa:performance` 3× (`/` и `/procurement`), 1× (`/en/procurement` и `/en/brands/minotti`) + Playwright `PerformanceObserver` и замер 1 032 URL с Googlebot UA.
- **Живой SERP и конкуренты:** `search_web` по бренду, NAP и коммерческим запросам (EN/RU/AR) + прямой HTTP/HTML-краулинг 15 доменов конкурентов (`markin.ae`, `pag-renovation.com`, `renovertex.ae`, `nikoliers-global.com`, `zeromaxgroup.ae`, `vhc.ae`, `buildsmith.ae`, `ownerside.ae`, `tanmupms.com`, `interni.ae`, `domusmoderna.ae`, `remontbureau.ae`, `antonovich-design.ae`, `xenainteriordesign.com`, `theroyalrental.ae`).
- **Что не измерялось напрямую (отмечено честно как `N/A` / недоступно без доступа):** внутренние отчёты Google Search Console, Google Analytics 4 (не настроен), личный кабинет Google Business Profile, точная ежемесячная частотность, KD и CPC (требуется выгрузка Google Ads Keyword Planner / Ahrefs / SEMrush), полевые метрики CrUX / `INP` (отсутствие накопленного трафика).
