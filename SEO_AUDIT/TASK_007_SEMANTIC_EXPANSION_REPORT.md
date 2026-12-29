# TASK-007 — ОТЧЁТ О СЕМАНТИЧЕСКОМ РАСШИРЕНИИ | THE WALL BUILDING

**Проект:** `https://thewallbuilding.com/`  
**Локальная рабочая папка:** `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/`  
**Дата:** `2026-12-29`  
**Бюджет:** `0 AED` (GitHub, код, дизайн, аналитика и публикация сайта не затрагивались)

---

## 1. Сверка исходных файлов и актуального состояния сайта

Перед началом расширения выполнена сверка реальных файлов проекта и папки `SEO_AUDIT/`:

- **Фактическая структура сайта (сверено по `public/sitemap.xml` и `src/data/`):**
  - Действуют **9 языков**: `EN` (`/` и `/en/*`, `canonical` английской главной — `/`, `/en/` имеет `noindex, follow`), `RU` (`/ru/*`), `UK` (`/ua/*`, `hreflang="uk"`), `AR` (`/ar/*`, `hreflang="ar-AE"`, RTL), `DE` (`/de/*`), `FR` (`/fr/*`), `NL` (`/nl/*`), `ZH-Hans` (`/zh/*`, `hreflang="zh-Hans"`), `TR` (`/tr/*`).
  - В `public/sitemap.xml` присутствует ровно **`2 322` индексируемых URL** (`258` уникальных канонических маршрутов × `9` языков; всего `2 580` пререндеренных HTML + `404.html`).
  - **Каталог комплектации (`src/data/procurementCategories.js`, `src/data/publishedIndex.js`):** подтверждено ровно **`25` категорий** и **`196` опубликованных брендов** (`1 764` бренд-страниц на 9 языках).
  - **Сервисы, проекты, журнал:** `7` услуг (`/services/*`), `11` проектов (`/projects/*`, из них `1` в ОАЭ — `dubai-palm-jumeirah`), `6` статей (`/journal/*`), калькулятор `/estimate`, `/guarantees` (нормы `DM / Trakhees / DDA / Civil Defence / DEWA`), `/contacts` (телефон обновлён до `+971 58 534 6063`, черновик GBP сохранён в `TASK-006`).
- **Сверка исходных таблиц `SEO_AUDIT/` (оригиналы сохранены без изменений):**
  - `SEO_KEYWORDS_600.csv`: `626` записей на `15` языках (из них `372` в `9` действующих языках).
  - `SEO_KEYWORD_LANGUAGE_MAP.csv`: `664` записей (включая `38` добавленных `NL`-гипотез; **`410`** в `9` действующих языках и `254` для `7` отложенных языков `ES, IT, PT, PL, FA, HI, UR`).
  - `KEYWORD_PLANNER_UAE_DATA.csv`: `86` записей `GKP UAE` (`EN, RU, UK, AR`, период `Dec 2025 – Nov 2026`).
  - `KEYWORD_RESEARCH.csv`: `365` записей (`EN: 254, RU: 56, UK: 13, AR: 42`).
  - `SEO_TOP_100_KEYWORDS.csv`: `100` записей (`EN, AR, RU, UK`).
  - `UAE_AUTOCOMPLETE_EXPANDED.json`: `365` подсказок (`en: 267, ru: 52, uk: 8, ar: 38`).
  - Суммарно во всех ранее собранных файлах до начала `TASK-007` содержалось **`976`** уникальных пар `(язык, запрос)`, из которых ровно **`722`** относились к **9 действующим языкам**.

**Статус после финальной сверки (`SEO_9LANG_SEMANTIC_EXPANSION_REPORT.md`):** таблицы в `SEO_AUDIT/` актуализированы и очищены (`3 519` уникальных запросов, исправлена маршрутизация `توريد`, удалены омонимы и переклассифицированы `56` гипотез); подробный технический разбор `DE LCP`, `Loader`, `Meta Pixel CSP` и отчёты по каждому из 9 языков сведены в [`SEO_9LANG_SEMANTIC_EXPANSION_REPORT.md`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_9LANG_SEMANTIC_EXPANSION_REPORT.md).

---

## 2. Итоговые показатели расширенного семантического ядра (после финальной очистки)

После сбора свежих подтверждённых данных и сквозной очистки от омонимов брендов (`baxter healthcare`, `jung kook`, `vola tourism`, `talenti ice cream` и др.), курсов, вакансий, аренды, дорожного подряда и переклассификации `56` неподтверждённых гипотез:

- **Общий объём дедуплицированного ядра (`SEO_MASTER_KEYWORDS.csv`):** **`3 519` уникальных пар `(keyword, language)`** на **9 действующих языках** (`active_target_url` + `proposed_target_url` в каждой строке).
- **Таблица отдельных географических и источниковых доказательств (`SEO_KEYWORD_EVIDENCE.csv`):** **`4 491` строка**.
- **Тематические кластеры (`SEO_KEYWORD_CLUSTERS.csv`):** **`79` кластеров** (`сумма = 3 519`).
- **Матрица стран и языков (`SEO_COUNTRY_LANGUAGE_DEMAND.csv`):** **`48` подтверждённых связок `(search_geography, language)`** (без гипотез).
- **Приоритетное ядро (`SEO_TOP_300_KEYWORDS.csv`):** **`300` запросов** (`109 MEASURED` + `191 OBSERVED` во всех 9 языках, **`0` неподтверждённых гипотез**).

### 2.1. Распределение по 9 действующим языкам и статусам доказательств

| Язык | Всего уникальных | `MEASURED` (GKP) | `OBSERVED` (AC / Trends / UI) | `CANDIDATE` (Гипотеза) | Доля подтверждённых (`M + O`) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **EN** | **1 812** | 63 | 1 240 | 509 | 71.9% (`1 303`) |
| **AR** | **308** | 25 | 113 | 170 | 44.8% (`138`) |
| **RU** | **276** | 11 | 75 | 190 | 31.2% (`86`) |
| **FR** | **206** | 1 | 53 | 152 | 26.2% (`54`) |
| **UK** | **198** | 0 | 24 | 174 | 12.1% (`24`) |
| **DE** | **193** | 7 | 30 | 156 | 19.2% (`37`) |
| **ZH-Hans** | **176** | 1 | 22 | 153 | 13.1% (`23`) |
| **NL** | **175** | 0 | 14 | 161 | 8.0% (`14`) |
| **TR** | **175** | 1 | 18 | 156 | 10.9% (`19`) |
| **ИТОГО** | **3 519** | **109 (3.10%)** | **1 589 (45.15%)** | **1 821 (51.75%)** | **48.25% (`1 698`)** |

> **Ключевой вывод по доле измеренного спроса:** числовой объём поиска (`MEASURED`, GKP) подтверждён только для **`109` (`3.10%`)** запросов — в основном в `EN (63)`, `AR (25)`, `RU (11)`, `DE (7)`. Ещё **`1 589` (`45.15%`)** запросов фактически обнаружены в живой выдаче Google Autocomplete, Google Trends и UI GKP (`OBSERVED`). Оставшиеся **`1 821` (`51.75%`)** являются нативными семантическими гипотезами (`CANDIDATE`), преимущественно по 25 категориям каталога и 196 брендам в локализованных ветках и по узким направлениям (`Owner's Rep`, `B2B`, комьюнити).

### 2.2. Распределение по источникам данных (в `SEO_MASTER_KEYWORDS.csv` / `evidence/`)
- **Новые живые выгрузки `2026-12-29` (`SEO_AUDIT/evidence/` и `Google Trends CSV`):**
  - `autocomplete_9lang_2026-12-29.json`: `330` seed-запросов по 9 языкам и 15+ странам (`1 361` сырая подсказка, `0` ошибок) + `v2` (`847` подсказок).
  - `autocomplete_brands_196_2026-12-29.json`: проверка **всех `196` опубликованных брендов** в `en / gl=ae` (`241` сид, отфильтрованы омонимы `Baxter Healthcare/Shipping`, `Jung Kook`, `Vola tourism`, `Talenti ice cream`, `Wolf of Dubai` и др.).
  - `autocomplete_wave2_2026-12-29.json`: `759` углублённых мультиязычных и зарубежных seed-запросов (`2 252` сырых подсказки, `0` ошибок).
  - `google_trends_2026-12-29.json` + CSV ОАЭ/мира: живые данные `Google Trends` по 58 странам мира и эмиратам Dubai/Abu Dhabi/Sharjah (`interior design company in abu dhabi +80% Rising` и др.).
  - `serp_multilingual_evidence_2026-12-29.json`: живая SERP-проверка терминологии, конкурентов и нормативов (`Nakheel, Trakhees, Emaar ECM, DDA, DM, Abu Dhabi DMT/TAMM, Civil Defence BS 5852`) на всех 9 языках.
- **Архивные подтверждённые источники `2026-12-28`:** `GOOGLE_DEMAND_EVIDENCE_2026-12-28.md`, `KEYWORD_PLANNER_UAE_DATA.csv`, `KEYWORD_RESEARCH.csv`, `SEO_KEYWORDS_600.csv`, `SEO_KEYWORD_LANGUAGE_MAP.csv` (без выдуманных `SEO KD`, `CPC` и без суммирования близких вариантов GKP).

### 2.3. Распределение по бизнес-направлениям и приоритетам

- **Приоритеты (`P1 / P2 / P3`):** **`P1` (`898`)**, **`P2` (`1 349`)**, **`P3` (`1 272`)**.
- **Основные бизнес-направления в очищенном ядре (`3 519`):**
  - `Catalog Brands (196)`: **`1 128`** (`32.1%`, включая каталог `/brands`)
  - `Procurement` (`25` категорий + `/procurement` + `/services/procurement`): **`736`** (`20.9%`, без `0`-категорий: `Smart Home: 23`, `HVAC: 20`)
  - `Geo Communities UAE` (`7` кластеров): **`295`** (`Abu Dhabi: 149`, `Palm Jumeirah: 33`, `Dubai Hills Estate: 30`, `Jumeirah Bay Island: 26`, `Emirates Hills: 22`, `Al Barari: 18`, `District One: 17`)
  - `Interior Design & Fit-Out`: **`274`** · `UAE Construction & Fit-Out`: **`221`** · `Engineering Systems & MEP`: **`119`**
  - `Commercial Fit-Out`: **`91`** · `Apartment Renovation`: **`76`** · `Villa Renovation`: **`74`** · `Villa Construction`: **`64`**
  - `Construction Supervision`: **`66`** · `B2B FF&E & OS&E`: **`60`** · `Turnkey / Villa / Apartment Furnishing (P1)`: **`102`** (`57 + 22 + 23`)
  - `Cost & Estimate`: **`53`** · `Custom Joinery`: **`48`** · `UAE Approvals & Compliance`: **`48`** · `Construction Management`: **`31`** · `Owner's Representative`: **`23`** · `B2B Developers`: **`10`**

---

## 3. Анализ географии спроса (ОАЭ vs зарубежные клиенты, `SEO_COUNTRY_LANGUAGE_DEMAND.csv`)

1. **Язык запроса не доказывает страну пользователя:**
   - В `Google Keyword Planner` (`All locations`) по-арабски (`شركات مقاولات في دبي`: `320/мес`), по-русски (`дизайнер интерьера дубай`: `70/мес`), по-китайски (`迪拜 建筑 公司`: `10/мес`) и по-турецки (`dubai de iç mimarlık`: `10/мес`) суммируются как резиденты ОАЭ, так и зарубежные инвесторы.
   - Живой срез `Google Autocomplete` по `gl=ua` (Украина) показал смешанную выдачу на русском и украинском языках; чисто украиноязычные формулировки не формируют числовых порогов в GKP (`0 MEASURED`).
2. **Подтверждённый зарубежный спрос на услуги в ОАЭ (`Google Trends` + `Autocomplete` + `GKP`):**
   - **Англоязычные экспаты и инвесторы (`UK: 68`, `US: 67`, `CH: 60`, `AU: 51`, `SG: 45` `OBSERVED`):** стабильный интерес в `Google Trends` (`UK: 2`, `CH: 2`, `SG: 2–3`, `US: 1`, `IN: 1–4`, `PK: 2–3` при базе `UAE = 100`).
   - **DACH (`DE 27`, `AT 20`, `CH 20`):** единственный европейский неанглоязычный рынок с подтверждённой `GKP`-частотностью по стране (`deutsche bauunternehmen in dubai`: `40/мес` Германия; `Trends = 2`).
   - **Франкофоны (`FR 44`, `BE 33`, `CH 31`):** подтверждён `GKP` (`architecte d intérieur dubai`: `20/мес` Франция, `10/мес` ОАЭ).
   - **Нидерланды / Бельгия (`NL 14`, `BE 13` чистых `OBSERVED`):** относительно высокий индекс `Google Trends = 5` на англоязычных якорях при скромном объёме голландскоязычного Suggest (`38` прежних гипотез переклассифицированы в `CANDIDATE`).
   - **GCC (`SA 54`, `QA 7`, `KW 5` `OBSERVED`):** стабильный арабский спрос (`KW: Trends 35` по `luxury furniture dubai`, `QA: Trends 10` по `construction company dubai`).
   - **СНГ, Турция и китайский регион:** `RU (gl=ae: 50, gl=ru: 46, gl=kz: 38)`, `TR (gl=tr: 18)`, `ZH-Hans (gl=hk: 14, gl=sg: 12)`; материковый КНР ограничен блокировкой Google.
3. **Внутри ОАЭ (`Google Trends geo=AE`):** Абу-Даби показывает `92%` доли интереса на сравнительном батче с `interior design abu dhabi` (+80% Rising для `company in abu dhabi`) и `52% / 48%` по `villa construction` / `apartment renovation`, что обосновывает отдельный хаб `/locations/abu-dhabi`.

---

## 4. Сопоставление URL и решения по 17 предлагаемым страницам (`SEO_PAGE_MAP_V2.csv`)

- **`Active Published` (`2 724` запроса → `77.4%`):** привязаны к постоянным URL из `public/sitemap.xml` (`0` битых маршрутов).
- **`PROPOSED Candidate` (`795` запросов → `22.6%`):** временно маршрутизируются через `active_target_url`; новые страницы в `TASK-007` не создавались, детали по Волнам `1 / 2 / MERGE / DEFER` см. в `SEO_PAGE_MAP_V2.csv` и `SEO_9LANG_SEMANTIC_EXPANSION_REPORT.md`.

---

## 5. Ограничения бесплатных источников (`0 AED`) и результаты приёмки

### Реальные ограничения данных и открытые вопросы
1. **Отсутствие платных SEO API (Ahrefs / SEMrush / Moz):** органический `SEO KD` и фактический `CPC` честно отмечены как `N/A` для всех `3 519` строк; `GKP Competition` фиксирует только плотность аукциона Google Ads.
2. **Неполная выгрузка GKP (`109` из `3 519`):** для новых расширений, `NL`, `UK`, `25` категорий и `196` брендов числовая частотность `GKP` не получена (из-за платёжного гейта `/aw/signup/payment` в `527-394-6991` и бюджета `0 AED` использована сохранённая архивная база `Dec 2025 – Nov 2026`, а `GSC` после запуска 9-язычной карты `2 322` URL имеет нулевой исторический бейзлайн `clicks=0, impressions=0` и дневную квоту на ручную переиндексацию).
3. **Зависимости смежных задач:** для максимальной конверсии органического трафика владельцу необходимо завершить переоформление WhatsApp Business на `+971 58 534 6063` и видеоверификацию GBP (`TASK-006`).

### Итоги автоматической проверки приёмки (Acceptance Suite)
- **Чтение UTF-8 CSV и стабильность колонок:** **PASS** (все 7 CSV включая `UAE_GEO_MATRIX.csv` открываются без ошибок парсинга).
- **Уникальность пары `(language, normalized keyword)`:** **PASS** (`3 519 == 3 519`, дубликатов `0`).
- **Согласованность внешних ключей между файлами:** **PASS** (`100%` `keyword_id` из `SEO_KEYWORD_EVIDENCE.csv` (`4 491`) и `SEO_TOP_300_KEYWORDS.csv` (`300`) присутствуют в `SEO_MASTER_KEYWORDS.csv`; сумма по `79` кластерам в `SEO_KEYWORD_CLUSTERS.csv` и `62` группам `SEO_PAGE_MAP_V2.csv` равна `3 519`).
- **Отсутствие ложных нулей и выдуманных оценок:** **PASS** (`seo_kd = N/A`, `cpc = N/A`, `0` гипотез в `TOP-300`, `0` ложных нулей).
- **Валидность действующих URL и изоляция предлагаемых:** **PASS** (`100%` `active_target_url` подтверждены по `sitemap.xml`, `0` предлагаемых URL в `sitemap.xml`).

---

## 6. Перечень созданных файлов (`SEO_AUDIT/`)

1. `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_MASTER_KEYWORDS.csv`
2. `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_KEYWORD_EVIDENCE.csv`
3. `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_TOP_300_KEYWORDS.csv`
4. `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_KEYWORD_CLUSTERS.csv`
5. `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_COUNTRY_LANGUAGE_DEMAND.csv`
6. `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_PAGE_MAP_V2.csv`
7. `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/SEO_CONTENT_ROADMAP_90_DAYS.md`
8. `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/TASK_007_SEMANTIC_EXPANSION_REPORT.md`

**Архив исходных подтверждений (`SEO_AUDIT/evidence/`):**
- `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/evidence/autocomplete_9lang_2026-12-29.json`
- `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/evidence/autocomplete_brands_196_2026-12-29.json`
- `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/evidence/autocomplete_wave2_2026-12-29.json`
- `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/evidence/google_trends_2026-12-29.json`
- `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/evidence/serp_multilingual_evidence_2026-12-29.json`
