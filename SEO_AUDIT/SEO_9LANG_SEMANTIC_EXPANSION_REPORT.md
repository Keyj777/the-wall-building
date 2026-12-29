# THE WALL BUILDING — ОТЧЁТ ПО ТЕХНИЧЕСКОЙ ОПТИМИЗАЦИИ И 9-ЯЗЫЧНОМУ СЕМАНТИЧЕСКОМУ РАСШИРЕНИЮ

**Проект:** `https://thewallbuilding.com/`  
**Рабочий коммит production-кода:** `515662fbfd7dd763283c9847aeb963ca82c756dd` (`main` и `integration/agent-bridge`)  
**Дата актуализации и приёмки:** `2026-12-29`  
**Бюджет платных инструментов и рекламы:** `0 AED`  
**Новые коммерческие SEO-страницы:** не создавались и не публиковались (согласовано как карта кандидатов до утверждения владельцем).

---

## 1. Техническая верификация: DE LCP, продолжительность Loader и Meta Pixel CSP

### 1.1. Устранение замедления Mobile LCP немецкой версии (`/de/`) — `3 003 ms` → `1 148 ms`
- **Первопричина:**
  1. Неанглоязычные SSR-роуты дождались загрузки тяжёлого чанка локали (`core/de.js`, `~98 KB`) и инициализировались через `createRoot`, что сносило и пересоздавало SSR DOM `<div id="root">` после прихода веб-шрифтов (`~1 647 ms`), пересчитывало ограничивающий прямоугольник hero-элемента и фиксировало поздний LCP на `3 003 ms` с повышенным `TBT`.
  2. `<Loader />` находился внутри монтируемого `#root`, поэтому асинхронный цикл прелоадера задерживал появление `img.home-hero__img`.
  3. Предзагрузка тяжелого `core/de.js` блокировала главный поток при гидратации.
- **Решение (`515662f`, без изменения дизайна, Loader ≥ 1s и анимаций):**
  - `<Loader />` вынесен порталом в отдельный корневой узел `#twb-loader-root` в [`src/main.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/main.jsx) и удалён из [`src/App.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/App.jsx).
  - Гидратация `#root` выполняется неблокирующе через `React.startTransition(() => ReactDOM.hydrateRoot(rootEl, appTree))`; добавлен модуль [`src/lib/hydration.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/lib/hydration.js) и согласованная гидратация в `PageWrap.jsx`, `Reveal.jsx`, `SplitReveal.jsx`, `ProjectCard.jsx`, `Journal.jsx`, `Footer.jsx` и `entry-prerender.jsx`.
  - В [`scripts/prerender.mjs`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/scripts/prerender.mjs) изменена схема `<link rel="modulepreload">`: в HTML попадает только лёгкий UI-чанк языка (`src/locales/ui/<lang>.js`, например `<link rel="modulepreload" crossorigin href="/assets/de-yWRL5yvx.js" />`) и нужный чанк страницы, без блокировки на тяжелом `core/<lang>.js`.
- **Подтверждённые замеры Lighthouse на live (`3` прогона, `2026-12-29`):**
  - **`https://thewallbuilding.com/de/`** ([`results.json`](file:///Users/mr.sazonov/Developer/website-quality-toolkit/reports/thewallbuilding.com_de/2026-12-29_15-45-52/results.json)): `passed: true`, `findingsCount: 0`
    - **Mobile:** Performance **`98`** (`94–99`), LCP **`1 148 ms`** (`1 040–1 230 ms`), CLS **`0.0020`**, TBT **`147 ms`** (`23–223 ms`), FCP **`1 040 ms`**, A11y/BP/SEO **`100 / 100 / 100`**.
    - **Desktop:** Performance **`98`** (`98–98`), LCP **`287 ms`** (`280–383 ms`), CLS **`0.0005`**, TBT **`0 ms`**, FCP **`287 ms`**, Speed Index **`1 564 ms`**, A11y/BP/SEO **`100 / 100 / 100`**.
  - **`https://thewallbuilding.com/`** ([`results.json`](file:///Users/mr.sazonov/Developer/website-quality-toolkit/reports/thewallbuilding.com/2026-12-29_15-47-28/results.json)): `passed: true`, `findingsCount: 0`
    - **Mobile:** Performance **`98`** (`94–98`), LCP **`1 170 ms`**, CLS **`0.0044`**, TBT **`77 ms`**, A11y/BP/SEO **`100 / 100 / 100`**.
    - **Desktop:** Performance **`97`** (`97–97`), LCP **`806 ms`** (`756–816 ms`), CLS **`0.0011`**, TBT **`0 ms`**, FCP **`360 ms`**, Speed Index **`1 598 ms`**, A11y/BP/SEO **`100 / 100 / 100`**.

### 1.2. Фактическая продолжительность `Loader` на live (`390×844`)
По замерам в headless-браузере на опубликованном сайте (`task-9455`):
- `/` → `visibleBeforeFadeMs: 1 055 ms`, `totalLoaderMs: 1 405 ms`, `overflow: false`, `errs: []`
- `/de/` → `visibleBeforeFadeMs: 1 071 ms`, `totalLoaderMs: 1 421 ms`, `overflow: false`, `errs: []`
- `/ar/` → `visibleBeforeFadeMs: 1 065 ms`, `totalLoaderMs: 1 415 ms`, `overflow: false`, `errs: []`
- `/zh/brands/minotti` → `visibleBeforeFadeMs: 1 049 ms`, `totalLoaderMs: 1 399 ms`, `overflow: false`, `errs: []`
- `/nl/procurement` → `visibleBeforeFadeMs: 1 080 ms`, `totalLoaderMs: 1 429 ms`, `overflow: false`, `errs: []`

Требование по показу логотипа не менее `1 000 ms` до начала затухания соблюдается на всех проверенных маршрутах при нулевых ошибках гидратации.

### 1.3. Диагностика Meta Pixel CSP без ослабления политики безопасности
- Проверка удалённой конфигурации `https://connect.facebook.net/signals/config/1789198265410934?v=2.9.451&r=stable` показала, что скрипт Meta автоматически подгружает плагин `openbridge3` (`config.set("1789198265410934", "openbridge", {"endpoints":[{"endpoint":"https://2c-1138a2e087744ef69e662051fe044c44.ecs.us-west-1.on.aws/","enrichmentDisabled":true,"fallbackDomain":"https://vwdb33u4tj1q.cloud.run",...}]}); fbq.loadPlugin("openbridge3"); instance.optIn("1789198265410934", "OpenBridge", true);`).
- При принятии cookie-согласия `openbridge3` пытается отправить телеметрию `events?cee=no` на сторонние облачные эндпоинты `*.ecs.us-west-1.on.aws` и `*.cloud.run`.
- Живая политика `Content-Security-Policy` в Nginx (`default-src 'self'`, `connect-src 'self' https://connect.facebook.net https://www.facebook.com https://plausible.io https://www.googletagmanager.com ...`) **корректно и намеренно** блокирует эти сторонние домены; базовые события пикселя на `https://www.facebook.com/tr/` работают штатно.
- **Решение без ослабления CSP:** политика безопасности не ослаблялась (`*.on.aws` / `*.cloud.run` не добавлены в `connect-src`). Устранение консольного предупреждения возможно на стороне рекламного кабинета — отключением автоматической привязки `OpenBridge / Conversions API Gateway` для Pixel `1789198265410934` в Meta Events Manager (либо настройкой CAPI на собственном поддомене при выделении серверного решения).

---

## 2. Семантическое расширение: источники данных, GKP-блокер и аудит чистоты (`0 AED`)

### 2.1. Доступность бесплатных инструментов и блокер Google Keyword Planner
- **Google Keyword Planner (GKP):** аккаунт **THE WALL BUILDING (`527-394-6991`)** при открытии инструментов планирования перенаправляет на `/aw/signup/payment` (*Confirm your account and payment settings*) и возвращает ошибку фрейма `401`. Согласно ограничению **`0 AED`**, платёжные данные не вводились; сторонний рекламный аккаунт (`DUBAI DUNE BUGGY 730-884-4819`) строго не использовался.
- **Сохранение подтверждённой архивной базы GKP:** использованы ранее снятые данные GKP за период `2025-12 – 2026-11` (`GOOGLE_DEMAND_EVIDENCE_2026-12-28.md`, `KEYWORD_PLANNER_UAE_DATA.csv`, `KEYWORD_RESEARCH.csv`, `SEO_KEYWORDS_600.csv`).
- **Свежие живые выгрузки (`2026-12-29`):**
  - `Google Trends` (Worldwide 12m + UAE по эмиратам + Related Queries CSV): получены реальные относительные индексы и растущие/топовые запросы по ОАЭ и 58 странам мира.
  - `Google Autocomplete`: проверены мультиязычные сиды в `SEO_AUDIT/evidence/autocomplete_9lang_2026-12-29.json` (`330` сидов), `autocomplete_wave2_2026-12-29.json` (`759` сидов), `autocomplete_brands_196_2026-12-29.json` (`196` брендов, `241` сид в `en/gl=ae`) и `scratch/autocomplete_9lang_v2.json` (`847` живых подсказок, `0` ошибок).
  - Живые SERP-проверки терминологии и нормативов (`serp_multilingual_evidence_2026-12-29.json`).

### 2.2. Итоги аудита и очистки семантического ядра (`SEO_MASTER_KEYWORDS.csv`)
При сквозной проверке и слиянии рабочих массивов выявлены и устранены критические дефекты черновой генерации:
1. **Удалена `96` нецелевая/омонимичная/шумовая строка (`71` в первом проходе + `25` при доочистке):**
   - омонимы брендов (`baxter healthcare/shipping`, `jung kook/hae in/saem mool/kwan jang`, `vola bilete/tourism/fly dubai`, `talenti dubai ice cream`, `wolf of dubai bmnr`, `liebherr crane/aerospace`, `san marco perfumes`, `restaurante tribu`, `savant so uptown`, `fisher and paykel.healthcare`, `miele dubai cars`, `knolldoll dubai`, `daniel garofoli dubai immobilien`, `daikin dubai ramen`);
   - обучение/вакансии/аренда/нецелевой бытовой ремонт (`دورات تصميم داخلي في دبي`, `dubai villa kiralama`, `is ilanları`, `al barari villa rental`, `palm jumeirah villa rent monthly`, `used designer furniture dubai`, `bentley in dubai price`, `lux meter price in uae`, `refinance dubai`, `refineries in uae`, `zug vs dubai`, `largest gold refinery in dubai`, `hostels in dubai for employees`, `is dubai marina worth visiting`, `شركات مقاولات الطرق` (дорожное строительство), потребительский поиск бассейнов/ресторанов, `zia property snagging` / `emaar` / `ginco` / `trojan`);
   - усечённые подсказки и опечатки (`abu dhabi construction company l.l`, `dubail architecte`).
2. **Восстановлена честная граница `Confirmed vs Hypothesis`:** `56` строк из `SERP Research` и `Dutch-language query hypothesis`, ошибочно отмеченных в ранней таблице как `OBSERVED` (включая `16` строк в `TOP-300`), переведены в статус **`CANDIDATE` (Гипотеза)** и исключены из `TOP-300`.
3. **Исправлены ошибки маршрутизации и коллизии:**
   - устранена коллизия арабского слова **`توريد`** («поставка/комплектация») с брендом **`/ar/brands/turri`** — все `29` арабских запросов переведены на профильные `/ar/procurement/*` и `/ar/b2b-procurement-ffe-ose`;
   - «архитектурные бюро/офисы» (`مكاتب تصميم داخلي`, `dubai mimarlık ofisleri`) переведены с `commercial-fit-out` на `interior-design`;
   - `PM-CAT-17 Smart Home` (`23` запроса) и `PM-CAT-19 HVAC & Ventilation` (`20` запросов), а также `PM-011 /services/procurement` (`15` прямых + `75` мостовых) получили профильную семантику вместо свалки на `/`;
   - число нецелевых сирот на главной `PM-001` сокращено с `208` до `16` действительно обзорных/студийных запросов;
   - разделены **два URL для каждого запроса**: `active_target_url` (`100%` сверены с `public/sitemap.xml`) и `proposed_target_url` (для проектируемых Wave 1/2/3 URL).

### 2.3. Сводные метрики расширенного ядра (`SEO_MASTER_KEYWORDS.csv`)

| Показатель | Значение | Доля | Примечание по достоверности |
|---|---:|---:|---|
| **Всего уникальных пар `(language, keyword)`** | **3 519** | **100.00%** | В целевом диапазоне `3 000–5 000`; `0` дублей |
| **`MEASURED` (подтверждённый объём GKP)** | **109** | **3.10%** | Числовая частотность `Dec 2025 – Nov 2026`; варианты не суммированы |
| **`OBSERVED` (Autocomplete / Google Trends / GKP UI)** | **1 589** | **45.15%** | Реальные запросы из живых подсказок и Trends; объём не выдумывался (`N/A`) |
| **ИТОГО ПОДТВЕРЖДЁННЫХ (`MEASURED + OBSERVED`)** | **1 698** | **48.25%** | Опорная доказательная база для контента и перелинковки |
| **`CANDIDATE` (структурированные гипотезы)** | **1 821** | **51.75%** | `avg_monthly_searches = N/A (0 AED Budget — Hypothesis)` |
| **Органический `SEO KD` и фактический `CPC`** | `N/A` | — | Платные SEO API (Ahrefs/SEMrush) не применялись (`0 AED`) |
| **Постоянный активный URL (`Active Published`)** | **2 724** | **77.4%** | Обслуживаются текущими 2 322 URL без создания новых страниц |
| **Проектируемый будущий URL (`PROPOSED`)** | **795** | **22.6%** | Временно привязаны к живому мосту `active_target_url` до апрува |
| **Уровень коммерческих приоритетов** | `P1: 898` / `P2: 1 349` / `P3: 1 272` | — | В `TOP-300`: `109 MEASURED + 191 OBSERVED` (`0` гипотез) |

---

## 3. Географический анализ: Дубай, Абу-Даби и зарубежный спрос

### 3.1. Внутри ОАЭ (`Google Trends geo=AE`, `2025-12-29 – 2026-12-29`)
- **Batch 1 (`geoMap.csv`, 5 терминов):**
  - **Dubai:** `snagging dubai 26%`, `villa renovation dubai 21%`, `luxury furniture dubai 21%`, `fit out company dubai 20%`, `interior design abu dhabi 12%`. Похожие запросы по ОАЭ: `commercial fit out company in dubai` (`+50%` в UI / `14` Top), `kitchen renovation dubai` (`100` Top), `dubai property snagging` (`100` Top), `luxury office furniture dubai` (`100` Top).
  - **Abu Dhabi:** `interior design abu dhabi 92%`, `snagging dubai 8%` + **растущий запрос `interior design company in abu dhabi` (`+80% Rising`)** (`relatedQueries_3.csv`).
  - **Sharjah:** `interior design abu dhabi 51%`, `fit out company dubai 49%`.
- **Batch 2 (`google_trends_2026-12-29.json`):**
  - **Dubai:** `villa construction dubai 43%`, `apartment renovation dubai 24%`, `office fit out dubai 24%`, `bespoke furniture dubai 9%`.
  - **Abu Dhabi:** `villa construction dubai 52%`, `apartment renovation dubai 48%`.

*(Примечание: проценты в `Google Trends` отражают относительную долю сравниваемых терминов внутри выбранного эмирата, а не абсолютное число запросов.)*

### 3.2. Покрытие 17 комьюнити ОАЭ (`SEO_AUDIT/UAE_GEO_MATRIX.csv`)
В `UAE_GEO_MATRIX.csv` и `SEO_MASTER_KEYWORDS.csv` учтены **17** ключевых локаций Дубая и Абу-Даби с привязкой к профильным нормативам (`Nakheel`, `Trakhees`, `Emaar ECM`, `Dubai Municipality`, `DDA`, `Abu Dhabi DMT/ADM`, `Estidama`, `DEWA / ADDC`, `UAE Civil Defence`):
- **Выделенные Wave 2 гео-страницы (`CREATE`, при готовности уникальной фактуры):**
  1. `/locations/abu-dhabi` (`149` прямых запросов по матрице/кластеру; `Saadiyat 26`, `Al Jubail 2`, `Yas 2`, `Al Reem 1` сведены в хаб Абу-Даби вместо 5 мелких дорвеев);
  2. `/locations/palm-jumeirah` (`34` запроса; живой мост на `/projects/dubai-palm-jumeirah`);
  3. `/locations/dubai-hills-estate` (`31` запрос);
  4. `/locations/emirates-hills` (`21` запрос).
- **Отложенные Wave 3 гео-страницы (`DEFER` до появления локальных кейсов ОАЭ):** `Jumeirah Bay Island` (`23`), `Al Barari` (`17`), `District One / MBR City` (`15`).
- **Интегрированы в вертикальные услуги без отдельных гео-дублей:** `Dubai Marina` (`12`) и `Downtown Dubai` (`9`) → `/services/apartment-renovation-dubai`; `Bluewaters Island` (`2`) → `/services/apartment-furnishing-dubai` (через `Turnkey Furnishing`); `Tilal Al Ghaf` (`5`) → `/services/supervision` / `/services/villa-renovation-dubai`; `Jumeirah Golf Estates` (`1`) и `Jumeirah Islands` (`1`) → `/services/villa-renovation-dubai`; `DIFC` & `Business Bay` → `/services/commercial-fit-out-dubai`.

### 3.3. Зарубежный спрос по странам (`SEO_COUNTRY_LANGUAGE_DEMAND.csv`, `48` гео-языковых срезов)
- **EN-диаспора и инвесторы:** стабильный глобальный интерес в `Google Trends` (`UK: 2`, `CH: 2`, `SG: 2–3`, `US: 1`, `IN: 1–4`, `AU / PK`) с `45–68` уникальными подтверждёнными `Autocomplete`-запросами на страну.
- **GCC на арабском:** Саудовская Аравия (`gl=sa`, `54` `OBSERVED`, `Trends 1–3`), Катар (`gl=qa`, `7`, `Trends 5–10`), Кувейт (`gl=kw`, `5`, `Trends 35` на `luxury furniture dubai`).
- **DACH (`DE`):** единственный неанглоязычный европейский рынок с измеренной `GKP`-частотностью по стране (`40/мес` Германия на `deutsche bauunternehmen in dubai`, `Trends = 2`) и живыми подсказками в `DE`, `AT`, `CH`.
- **Франкофония (`FR`):** `GKP 20/мес` по Франции (`architecte d intérieur dubai`), `44` живых подсказки в `gl=fr`, `33` в `gl=be`, `31` в `gl=ch`.
- **Нидерланды / Бельгия (`NL`):** высокий интерес в `Google Trends` (`5/100`) на англоязычных запросах при `14` чистых голландскоязычных подсказках в `gl=nl`.
- **СНГ и Украина (`RU`, `UK`):** активные живые подсказки в `gl=ae`, `gl=ru` (`46`), `gl=kz` (`38`); на рынке Украины (`gl=ua`) Google Suggest выдаёт смешанную русско-/украиноязычную выдачу (подробный разбор ниже в секции `UK`).
- **Турция (`TR`) и Китайский регион (`ZH-Hans`):** локальный спрос в `TR` (`18` `OBSERVED`) и в `HK/SG/TW/US` (`14/12/2/2`); материковый Китай ограничен блокировкой Google (основной поиск — Baidu/WeChat/REDnote).

---

## 4. Обновлённая SEO-карта сайта (`SEO_PAGE_MAP_V2.csv`)

В `SEO_AUDIT/SEO_PAGE_MAP_V2.csv` (`62` группы страниц, суммарный баланс **`3 519 == 3 519`** как по целевому `target_url`, так и по живому `active_bridge`) разграничены текущие и будущие страницы:

- **Действующие группы (`Active Published`: `44` группы + `noindex /en/` в `PM-002` → `2 322` индексируемых URL в `sitemap.xml`):**
  - `PM-006 /services/turnkey-construction` (`205` прямых + `456` с активными мостами);
  - `PM-007 /services/interior-design` (`274` прямых + `590` с мостами);
  - `PM-008 /services/engineering` (`119` прямых и мостовых);
  - `PM-009 /services/supervision` (`66`), `PM-010 /services/furniture` (`48`), `PM-005 /services/project-management` (`31` + мосты = `64`), `PM-011 /services/procurement` (`15` + мосты = `75`);
  - `PM-015 /procurement` (`44`) и **все `25` категорий `PM-CAT-01..25`** (`0` пустых категорий; включая `Smart Home: 23`, `HVAC: 20`);
  - `PM-017 /brands/:slug` (`196` производителей: `1 127` запросов), `PM-018 /estimate` (`53`), `PM-019 /guarantees` (`48`), `PM-012 /projects/*` (`33` моста Palm Jumeirah), `PM-001 /` (`16` обзорных).
- **Предлагаемая новая архитектура (`17` групп, `795` запросов — к созданию ТОЛЬКО после утверждения):**
  - **Волна 1 (`CREATE — 5` стр.):** `/services/villa-renovation-dubai` (`74`), `/services/apartment-renovation-dubai` (`76`), `/services/villa-construction-dubai` (`64`), `/services/commercial-fit-out-dubai` (`91`), `/services/turnkey-furnishing-dubai` (`57`).
  - **Объединить на старте (`MERGE — 2` стр.):** `/services/villa-furnishing-dubai` (`22`) и `/services/apartment-furnishing-dubai` (`23`) → секциями внутри `/services/turnkey-furnishing-dubai`.
  - **Волна 2 (`CREATE — 6` стр.):** `/services/owners-representative-dubai` (`23`), `/b2b-procurement-ffe-ose` (`60`), `/locations/abu-dhabi` (`149`), `/locations/palm-jumeirah` (`33`), `/locations/dubai-hills-estate` (`30`), `/locations/emirates-hills` (`22`).
  - **Отложить (`DEFER — 4` стр.):** `/b2b-developers-hospitality` (`10`), `/locations/jumeirah-bay-island` (`26`), `/locations/al-barari` (`18`), `/locations/district-one` (`17`) — до появления фактических кейсов ОАЭ.
  - **Редирект (`PM-002`):** настроить Nginx `301 /en/ → /` вместо `200 noindex`.

---

## 5. Отдельные отчёты по каждому из девяти языков (`EN / AR / RU / FR / UK / DE / ZH-Hans / NL / TR`)

| № | Язык / Префикс | `hreflang` | Всего | `MEASURED` | `OBSERVED` | `CANDIDATE` | Подтверждено (`M+O`) | Активный URL | Будущий URL | Мест в `TOP-300` |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | **EN** (`/` и `/en/*`) | `en` / `x-default` | **1 812** | 63 | 1 240 | 509 | **71.9% (`1 303`)** | 1 434 | 378 | 99 |
| 2 | **AR** (`/ar/*`, RTL) | `ar-AE` | **308** | 25 | 113 | 170 | **44.8% (`138`)** | 208 | 100 | 57 |
| 3 | **RU** (`/ru/*`) | `ru` | **276** | 11 | 75 | 190 | **31.2% (`86`)** | 213 | 63 | 36 |
| 4 | **FR** (`/fr/*`) | `fr` | **206** | 1 | 53 | 152 | **26.2% (`54`)** | 160 | 46 | 21 |
| 5 | **UK** (`/ua/*`) | `uk` | **198** | 0 | 24 | 174 | **12.1% (`24`)** | 148 | 50 | 18 |
| 6 | **DE** (`/de/*`) | `de` | **193** | 7 | 30 | 156 | **19.2% (`37`)** | 144 | 49 | 25 |
| 7 | **ZH-Hans** (`/zh/*`) | `zh-Hans` | **176** | 1 | 22 | 153 | **13.1% (`23`)** | 135 | 41 | 15 |
| 8 | **NL** (`/nl/*`) | `nl` | **175** | 0 | 14 | 161 | **8.0% (`14`)** | 142 | 33 | 14 |
| 9 | **TR** (`/tr/*`) | `tr` | **175** | 1 | 18 | 156 | **10.9% (`19`)** | 140 | 35 | 15 |
| — | **ИТОГО (9 языков)** | — | **3 519** | **109** | **1 589** | **1 821** | **48.25% (`1 698`)** | **2 724** | **795** | **300** |

---

### 5.1. English (`EN` — `/` и `/en/*`, `hreflang="en"` + `x-default`)
- **Объём и доказательность:** **`1 812`** запросов (**`63` `MEASURED`**, **`1 240` `OBSERVED`**, `509` `CANDIDATE` → **`71.9%`** подтверждено живыми источниками).
- **Ключевые драйверы спроса (GKP & Trends UAE):**
  - `interior design companies in dubai` / `interior companies in dubai` / `building construction company dubai` (`5 400/мес` в близких вариантах GKP, Medium, `4.42–42.78 AED`),
  - `interior fit out companies in dubai` (`1 900/мес`, `+85% YoY`),
  - `villa renovation dubai` (`720/мес`, `+156% YoY`, High `36.00–100.00 AED`),
  - `apartment renovation dubai` (`390/мес`, `+127% YoY`),
  - `villa construction companies in dubai` (`320/мес`, `+336% YoY`),
  - `office fit out companies in dubai` (`260/мес`, `+86% YoY`),
  - `luxury furniture dubai` (`320/мес`), `turnkey interiors dubai` (`110/мес`, `+56% YoY`, Low Ads Comp), `bespoke furniture dubai` (`110/мес`),
  - `interior design company in abu dhabi` (`+80% Rising` в `Google Trends AE`), `dubai property snagging` (`100` Top Trends AE).
- **Бренды и категории (`196` фабрик):** `776` бренд-запросов, из них сотни живых `OBSERVED` в `gl=ae` после очистки от омонимов (`minotti dubai`, `fendi casa dubai`, `gessi dubai`, `flos dubai`, `blum dubai`, `poliform dubai`, `molteni&c dubai flagship store`, `cosentino city dubai`).
- **Маршрутизация:** `1 434` запроса закрываются существующими URL (`/en/services/interior-design`, `/en/services/turnkey-construction`, `/en/brands/:slug`, `/en/procurement/*`, `/en/estimate`, `/en/guarantees`), `378` — целевые для Волн 1–2 (`/en/services/villa-renovation-dubai`, `/en/services/commercial-fit-out-dubai`, `/en/locations/abu-dhabi` и др.).
- **Действия:** устранить `200 noindex` на `/en/` серверным `301` → `/`; сократить `<title>` страниц брендов и категорий до `<= 60` символов; запустить Волну 1 на английском первым номером после апрува.

---

### 5.2. العربية (`AR` — `/ar/*`, `hreflang="ar-AE"`, RTL)
- **Объём и доказательность:** **`308`** запросов (**`25` `MEASURED`**, **`113` `OBSERVED`**, `170` `CANDIDATE` → **`44.8%`** подтверждено). Второй по объёму реального спроса язык проекта.
- **Ключевые драйверы спроса:**
  - `شركات مقاولات في دبي` (`320/мес All locations`), `شركات المقاولات دبي` / `شركة مقاولات دبي` (`110/мес`), `شركات تصميم داخلي في دبي` (`70/мес`), `شركات ديكور في دبي` (`50/мес`), `تكلفة بناء فيلا في دبي` (`10/мес`).
  - Мощнейшая живая гео-ветка **Абу-Даби** в `Autocomplete gl=ae` (`ارقام شركات مقاولات في ابوظبي`, `افضل شركة تصميم داخلي في ابوظبي`, `مقاول بناء ابوظبي`, `مقاول كهرباء معتمد ابوظبي`, `مكتب استشارات هندسية ابوظبي`).
  - Высокий трансграничный спрос из GCC (`SA: 54 OBSERVED`, `QA: 7`, `KW: 5` с индексом `35` по люксовой мебели).
- **Особенности и исправления:**
  - Полностью исправлена критическая коллизия `توريد` → `turri`: все `29` запросов комплектации (`توريد الأثاث الفاخر`, `توريد المطابخ`, `توريد المنزل الذكي`, `توريد الإضاءة` и т.д.) возвращены на профильные `/ar/procurement/*` и `/ar/b2b-procurement-ffe-ose`; удалены курсы `دورات تصميم داخلي` и дорожный подряд `شركات مقاولات الطرق`.
- **Действия:** усилить `/ar/services/interior-design` и `/ar/services/turnkey-construction` терминологией GCC (شهادات التوافق، استشارات البلدية والكهرباء)، подготовить `/ar/locations/abu-dhabi` в Волне 2 с учётом регламентов `ADM / DMT / ADDC`.

---

### 5.3. Русский (`RU` — `/ru/*`, `hreflang="ru"`)
- **Объём и доказательность:** **`276`** запросов (**`11` `MEASURED`**, **`75` `OBSERVED`**, `190` `CANDIDATE` → **`31.2%`** подтверждено).
- **Ключевые драйверы спроса:**
  - `дизайнер интерьера дубай` (`70/мес`), `мебель дубай` (`50/мес`), `ремонт квартир в дубае` (`50/мес`), `дизайн интерьера дубай` (`20/мес`), `ремонт квартир дубай` (`20/мес`), `строительная компания дубай` (`10/мес`).
  - Живые высококонверсионные `OBSERVED`: `сколько стоит ремонт квартиры в дубае`, `приемка квартиры в дубае`, `авторский надзор дубай`, `комплектация объектов дубай`, `ремонт вилл в дубае под ключ`, `кухни на заказ в дубае`, `дубай хиллс виллы`, `представитель заказчика в строительстве дубай`.
  - Подтверждён спрос из `gl=ae` (`50`), `gl=ru` (`46`) и `gl=kz` (`38`) + русскоязычный поиск в `gl=ua`.
- **Маршрутизация:** `213` активных привязок (сильное ядро под `/ru/estimate`, `/ru/services/supervision`, `/ru/services/procurement`, `/ru/procurement/*`) + `63` проектируемых (`/ru/services/apartment-renovation-dubai`, `/ru/services/villa-renovation-dubai`, `/ru/locations/*`).
- **Действия:** на `/ru/estimate` вынести ориентиры сметы за м² в `AED / USD`; в `/ru/journal/` перевести статьи на развёрнутые гайды по приёмке и NOC для русскоязычных собственников на удалении.

---

### 5.4. Français (`FR` — `/fr/*`, `hreflang="fr"`)
- **Объём и доказательность:** **`206`** запросов (**`1` `MEASURED`**, **`53` `OBSERVED`**, `152` `CANDIDATE` → **`26.2%`** подтверждено).
- **Ключевые драйверы спроса:**
  - Измеренный GKP по Франции: `architecte d intérieur dubai` (`20/мес` FR / `10/мес` UAE).
  - Сильный живой кластер в `gl=fr` (`44`), `gl=be` (`33`), `gl=ch` (`31`), `gl=ae` (`31`): `rénovation villa dubai`, `rénovation appartement dubai`, `maitre d'oeuvre dubai`, `entreprise de construction dubai`, `ameublement dubai`, `architecte abu dhabi`, `meubles de luxe dubai`.
- **Особенности и исправления:** исключены англоязычные примеси из `gl=fr` Suggest и опечатки (`dubail architecte`); `maitre d'oeuvre dubai` и `maîtrise d œuvre dubai` перенаправлены с корневой `/fr/` на `/fr/services/project-management`; `decorateur/design intérieur` — на `/fr/services/interior-design`.
- **Действия:** акцентировать `Maîtrise d'œuvre` и `Assistance à Maîtrise d'Ouvrage (AMO)` как понятный эквивалент для покупателей из Франции, Бельгии и Швейцарии (Женева/Цюрих).

---

### 5.5. Українська (`UK` — `/ua/*`, `hreflang="uk"`)
- **Объём и доказательность:** **`198`** запросов (**`0` `MEASURED`**, **`24` `OBSERVED`**, `174` `CANDIDATE` → **`12.1%`** подтверждено).
- **Ключевые драйверы спроса и специфика `gl=ua`:**
  - В `Google Autocomplete` (`hl=uk`, `gl=ua / gl=ae / gl=pl`) подтверждены реальные украиноязычные запросы: `будівництво вілл дубай`, `будівництво вілл під ключ у дубаї`, `ремонт вілл у дубаї`, `ремонт квартир у дубаї`, `меблювання вілли в дубаї`, `меблювання апартаментів дубай`, `технічний нагляд за будівництвом дубай`, `комплектація обʼєктів дубай`, `авторський нагляд дубай`, `італійські меблі дубай`.
  - **Важное наблюдение:** при запросах из `gl=ua` подсказки Google в значительной доле возвращаются на русском языке; числовых порогов `GKP` для украиноязычных формулировок по Дубаю не зафиксировано (`0`). Для чистоты `/ua/` русскоязычные фразы типа `кухни дубай` / `ремонт окон` удалены из `UK`.
- **Действия:** удерживать безупречный `hreflang="uk"` на `/ua/*`, фокусироваться на коммерческих интентах удалённого технического надзора, приёмки, комплектации и ремонта квартир/вилл для украинской диаспоры в ОАЭ и Европе (`gl=pl`, `gl=ae`).

---

### 5.6. Deutsch (`DE` — `/de/*`, `hreflang="de"`)
- **Объём и доказательность:** **`193`** запросов (**`7` `MEASURED`**, **`30` `OBSERVED`**, `156` `CANDIDATE` → **`19.2%`** подтверждено).
- **Ключевые драйверы спроса:**
  - `DE` — **единственный неанглоязычный европейский рынок с измеренной GKP-частотностью внутри страны:** `deutsche bauunternehmen in dubai` (`40/мес` Германия, `50/мес` Global), плюс `baufirma dubai`, `bauunternehmen dubai`, `bauunternehmen in dubai`, `baufirmen in dubai`, `dubai baufirmen`, `dubai bauunternehmen` (по `10/мес`).
  - Живые подсказки в `DE`, `AT`, `CH`: `haus bauen in dubai`, `inneneinrichtung dubai`, `bauleitung dubai`, `innenarchitekt dubai`, `villa renovieren dubai`, `wohnung einrichten dubai`, `abu dhabi architekt`, `luxusmöbel dubai`, `küchenstudio dubai`.
- **Техническая готовность:** критическая проблема Mobile LCP (`/de/` `3 003 ms`) **уже полностью решена в `515662f`** → `1 148 ms`, `Performance 98 / 98`.
- **Действия:** унифицирована маршрутизация `baufirmen` → `/de/services/turnkey-construction`; акцент в текстах — на немецких/европейских инженерных стандартах (`Bauleitung`, `MEP`, бренды `Gira, Jung, Hansgrohe, Axor, Bulthaup, Gaggenau, Miele, SieMatic`).

---

### 5.7. 简体中文 (`ZH-Hans` — `/zh/*`, `hreflang="zh-Hans"`)
- **Объём и доказательность:** **`176`** запросов (**`1` `MEASURED`**, **`22` `OBSERVED`**, `153` `CANDIDATE` → **`13.1%`** подтверждено).
- **Ключевые драйверы спроса и специфика канала:**
  - Измерено в GKP: `迪拜 建筑 公司` (`10/мес All locations`).
  - Живые подсказки и Demand Evidence (`gl=hk`, `gl=sg`, `gl=ae`, `gl=tw`, `gl=us`): `迪拜 别墅 装修`, `迪拜 公寓 装修`, `迪拜 别墅 建造`, `迪拜 办公室 装修`, `迪拜 室内 设计 公司`, `阿布扎比建筑`, `迪拜 家具 定制`, `迪拜 豪华 家具`, `迪拜建材市场`.
  - **Структурное ограничение данных:** в материковом Китае Google заблокирован, поэтому Google Trends/GKP/Autocomplete отражают только китайскую диаспору и инвесторов в Гонконге, Сингапуре, ОАЭ, на Тайване и в США (занижая реальный объём спроса из КНР; поиск внутри КНР идёт через Baidu / WeChat / Xiaohongshu).
- **Действия:** все `25` категорий (включая `Smart Home` и `HVAC`) и ключевые услуги переведены в чистую привязку (`135` активных + `41` будущих); для китайских инвесторов сделать упор на готовые решения под ключ (`全案整装`, `交钥匙`), прозрачность сроков и WeChat/WhatsApp-сопровождение.

---

### 5.8. Nederlands (`NL` — `/nl/*`, `hreflang="nl"`)
- **Объём и доказательность:** **`175`** запросов (**`0` `MEASURED`**, **`14` `OBSERVED`**, `161` `CANDIDATE` → **`8.0%`** подтверждено).
- **Ключевые драйверы спроса (критическая корректировка):**
  - В раннем черновике `38` гипотез из `SEO_KEYWORD_LANGUAGE_MAP.csv` были неверно учтены как `OBSERVED`. После аудита они перенесены в `CANDIDATE`.
  - **Реально подтверждённый спрос в `NL`:** `Google Trends` показывает заметный индекс **`5/100`** в Нидерландах на **англоязычных** якорях (`interior design dubai`, `construction company dubai`, `luxury furniture dubai` — голландские и бельгийские инвесторы преимущественно ищут подрядчиков в ОАЭ на английском языке), а в живом `Google Autocomplete (gl=nl/be/ae)` подтверждены **`14`** чистых голландскоязычных запросов (`bouwbedrijf dubai`, `meubels kopen in dubai`, `dubai keuken`, `appartement dubai interieur`, `abu dhabi architect`, `grootste bouwbedrijf dubai`, `decoratrice interieur dubai`).
- **Действия:** не создавать на старте лишних узких страниц отдельно под NL до накопления фактических показов в GSC по `/nl/*`; использовать `/nl/services/*` и `/nl/procurement/*` как доверительный локализованный хаб для инвесторов из NL/BE.

---

### 5.9. Türkçe (`TR` — `/tr/*`, `hreflang="tr"`)
- **Объём и доказательность:** **`175`** запросов (**`1` `MEASURED`**, **`18` `OBSERVED`**, `156` `CANDIDATE` → **`10.9%`** подтверждено).
- **Ключевые драйверы спроса:**
  - Измерено в GKP: `dubai de iç mimarlık` (`10/мес All locations`).
  - Живые подсказки `gl=tr` / `gl=ae`: `dubai inşaat`, `dubai inşaat şirketleri / firmaları`, `dubai inşaat projeleri`, `dubai ev dekorasyonu`, `dubai iç mimarlık`, `dubai türk inşaat firmaları`, `dubai mimarlık ofisleri`, `dubai mobilya`, `dubai mutfak`.
- **Особенности и исправления:** удалены нецелевые `dubai villa kiralama` (аренда вилл) и `is ilanları` (вакансии), а `dubai mimarlık ofisleri` исправлено с `commercial-fit-out` на `/tr/services/interior-design`.
- **Действия:** укреплять текущие `/tr/services/*` и `/tr/procurement/*`, в текстах подчёркивать комплексное инженерное проектирование (`anahtar teslim inşaat ve iç mimarlık`) и логистику европейских брендов без пересечения с рынком аренды недвижимости.

---

## 6. Реестр итоговых артефактов в `SEO_AUDIT/`

Все таблицы взаимно согласованы (`100%` ссылочная целостность и совпадение итогов):
- [`SEO_AUDIT/SEO_MASTER_KEYWORDS.csv`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_MASTER_KEYWORDS.csv) — **3 519** уникальных запросов (`9` языков, `active_target_url` + `proposed_target_url`)
- [`SEO_AUDIT/SEO_KEYWORD_EVIDENCE.csv`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_KEYWORD_EVIDENCE.csv) — **4 491** гео-/источниковая запись подтверждений
- [`SEO_AUDIT/SEO_TOP_300_KEYWORDS.csv`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_TOP_300_KEYWORDS.csv) — **300** приоритетных запросов (`109 MEASURED + 191 OBSERVED`, `9` языков, `0` гипотез и шума)
- [`SEO_AUDIT/SEO_KEYWORD_CLUSTERS.csv`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_KEYWORD_CLUSTERS.csv) — **79** кластеров (`сумма = 3 519`)
- [`SEO_AUDIT/SEO_PAGE_MAP_V2.csv`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_PAGE_MAP_V2.csv) — **62** группы страниц (`Active Published` + `PROPOSED`, итог `3 519 == 3 519`)
- [`SEO_AUDIT/SEO_COUNTRY_LANGUAGE_DEMAND.csv`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_COUNTRY_LANGUAGE_DEMAND.csv) — **48** гео-языковых срезов по подтверждённому спросу
- [`SEO_AUDIT/UAE_GEO_MATRIX.csv`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/UAE_GEO_MATRIX.csv) — матрица **17** комьюнити Дубая и Абу-Даби с нормативами NOC
- [`SEO_AUDIT/SEO_CONTENT_ROADMAP_90_DAYS.md`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_CONTENT_ROADMAP_90_DAYS.md) — пошаговый план внедрения на 90 дней
