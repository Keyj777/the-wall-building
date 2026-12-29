# SEO-аудит раздела Procurement и каталога брендов (25 категорий / 196 производителей)

**Дата аудита:** 2026-12-28  
**Охват:** хаб `/procurement` (4 языка), 25 категорий `/procurement/:slug` (100 страниц), общий каталог `/brands` (4 языка), 196 страниц производителей `/brands/:slug` (784 страницы) + связующая услуга `/services/procurement` (4 страницы). **Итого проверено: 896 канонических URL направления.**

---

## 1. Общее состояние индексации и архитектуры раздела

- **Рекомендованная иерархия из ТЗ:** `Главная → Procurement → Категория → Бренд`.
- **Фактическая реализация сейчас:**
  1. На сайте работают две параллельные «входные точки» на уровне верхнего меню и подвала:
     - `/services/procurement` («Меблювання та комплектація / Furnishing & Procurement») — общая страница услуги (364 слова).
     - `/procurement` («Комплектация / Procurement») — интерактивный хаб 25 категорий + 196 брендов.
     - `/brands` («Бренды и материалы / Brands & Materials») — полный плоский каталог всех 196 брендов на одной странице (**9 137 слов**, **409 KB** HTML).
  2. Ссылки в навигации и хлебных крошках ведут по цепочке `/procurement -> /procurement/:categorySlug -> /brands/:slug`, что **совпадает с целевой архитектурой**, однако страница `/brands` и услуга `/services/procurement` пересекаются с `/procurement` по базовому коммерческому интенту (*«FF&E procurement / комплектация вилл в Дубае»*).
  3. **Индексация в Google на 28.12.2026:** при проверке `site:thewallbuilding.com/procurement` и `site:thewallbuilding.com/brands` **в публичном поиске Google обнаружено `0` проиндексированных страниц раздела** (Google до сих пор держит в кеше только 6 старых испанских страниц главной/услуг). Точная причина (недостаток краулинга нового релиза, отсутствие верификации в GSC или «Discovered — currently not indexed» из-за однотипности 189 карточек) требует проверки в Google Search Console.

---

## 2. Аудит 25 категорий Procurement (`100` страниц на `UA/RU/EN/AR`)

### 2.1. Матрица 25 категорий

| Код | Slug категории | Брендов | `title` EN (длина) | `title` RU (длина) | `desc` EN (длина) | H1 EN | Изображение (`public/img/procurement/categories/`) |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| 01 | `premium-furniture` | 34 | **90** (>65) | **89** (>65) | 143 | Premium Furniture | `premium-furniture.jpg` + AVIF/WebP |
| 02 | `kitchens` | 19 | **86** (>65) | **78** (>65) | 118 | Kitchens | `kitchens.jpg` + AVIF/WebP |
| 03 | `lighting` | 15 | **78** (>65) | **84** (>65) | 124 | Lighting | `lighting.jpg` + AVIF/WebP |
| 04 | `sanitaryware` | 24 | **78** (>65) | **86** (>65) | 124 | Sanitaryware | `sanitaryware.jpg` + AVIF/WebP |
| 05 | `furniture-hardware` | 9 | **85** (>65) | **93** (>65) | 128 | Furniture Hardware | `furniture-hardware.jpg` + AVIF/WebP |
| 06 | `stone-surfaces` | 16 | **79** (>65) | **82** (>65) | 130 | Stone & Surfaces | `stone-surfaces.jpg` + AVIF/WebP |
| 07 | `ultra-luxury` | 17 | **71** (>65) | **89** (>65) | 129 | Ultra Luxury Furniture | `ultra-luxury.jpg` + AVIF/WebP |
| 08 | `designer-furniture` | 14 | **63** (ок) | **81** (>65) | 109 | Designer Furniture | `designer-furniture.jpg` + AVIF/WebP |
| 09 | `dressing-systems` | 7 | **60** (ок) | **83** (>65) | 107 | Dressing Systems | `dressing-systems.jpg` + AVIF/WebP |
| 10 | `home-appliances` | 10 | **74** (>65) | **82** (>65) | 125 | Home Appliances | `home-appliances.jpg` + AVIF/WebP |
| 11 | `tiles-porcelain` | 12 | **78** (>65) | **87** (>65) | 132 | Tiles & Porcelain | `tiles-porcelain.jpg` + AVIF/WebP |
| 12 | `parquet-flooring` | 8 | **71** (>65) | **84** (>65) | 126 | Parquet & Flooring | `parquet-flooring.jpg` + AVIF/WebP |
| 13 | `doors-partitions` | 11 | **80** (>65) | **77** (>65) | 116 | Doors & Partitions | `doors-partitions.jpg` + AVIF/WebP |
| 14 | `door-hardware` | 9 | **74** (>65) | **74** (>65) | 105 | Door Hardware | `door-hardware.jpg` + AVIF/WebP |
| 15 | `windows-facades` | 10 | **79** (>65) | **73** (>65) | 132 | Windows & Facade Systems | `windows-facades.jpg` + AVIF/WebP |
| 16 | `outdoor-furniture` | 11 | **67** (>65) | **69** (>65) | 121 | Outdoor Furniture | `outdoor-furniture.jpg` + AVIF/WebP |
| 17 | `smart-home` | 16 | **82** (>65) | **83** (>65) | 118 | Smart Home | `smart-home.jpg` + AVIF/WebP |
| 18 | `electrical` | 7 | **95** (>65) | **87** (>65) | 139 | Electrical & Wiring Devices | `electrical.jpg` + AVIF/WebP |
| 19 | `hvac` | 6 | **81** (>65) | **94** (>65) | 120 | HVAC & Ventilation | `hvac.jpg` + AVIF/WebP |
| 20 | `plumbing-water` | 7 | **91** (>65) | **93** (>65) | 117 | Plumbing & Water Systems | `plumbing-water.jpg` + AVIF/WebP |
| 21 | `construction-materials` | 6 | **89** (>65) | **93** (>65) | 119 | Construction Materials | `construction-materials.jpg` + AVIF/WebP |
| 22 | `decorative-coatings` | 8 | **92** (>65) | **80** (>65) | 122 | Decorative Coatings | `decorative-coatings.jpg` + AVIF/WebP |
| 23 | `wallpaper-textiles` | 6 | **80** (>65) | **71** (>65) | 112 | Wallpaper & Textiles | `wallpaper-textiles.jpg` + AVIF/WebP |
| 24 | `pools-spa` | 5 | **87** (>65) | **82** (>65) | 122 | Pools & SPA | `pools-spa.jpg` + AVIF/WebP |
| 25 | `audio-home-cinema` | 7 | **82** (>65) | **74** (>65) | 117 | Audio & Home Cinema | `audio-home-cinema.jpg` + AVIF/WebP |

### 2.2. Ключевые находки по 25 категориям и хабу `/procurement`
1. **Desktop CLS = `0.391–0.406` на `/procurement` и `/en/procurement`:** критический показатель Web Vitals провален в Lighthouse (79–80 баллов Desktop Perf), так как `_procurement.scss` не попадает в критический CSS при пререндере.
2. **Усечение `Title` на `92 / 100` страниц категорий:** из-за обязательного суффикса ` — The Wall Building` (19 символов) почти все заголовки категорий занимают **67–95 символов** и обрезаются в выдаче Google.
3. **Слишком короткий и лишённый географии `<h1>`:** на страницах категорий `<h1>` выводит только название рубрики без коммерческого контекста и географии (например, просто `Kitchens` или `Lighting`), хотя для ранжирования по высокочастотным запросам необходим интент-контекст (*«Luxury Italian Kitchens — Procurement & Installation in Dubai»*).
4. **Тонкий контент (`avg 349` слов; min `196`):** на странице категории выводятся краткое описание (1–2 предложения), 4 коротких буллита и карточки брендов. Отсутствуют: руководство по закупкам в ОАЭ, сроки логистики/таможни, стандарты DEWA / Civil Defence / UAE climate resilience (для HVAC, освещения, шпона, камня), калькуляция бюджета и FAQ категории.
5. **Пустые `alt=""` на карточках всех 25 категорий** в [`Procurement.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Procurement.jsx#L452): теряются сигналы для Google Images по коммерческим запросам (*итальянская кухня в Дубае, мраморные слэбы, люксовая мебель*).
6. **Breadcrumbs и Schema:** `CollectionPage` + `ItemList` + `BreadcrumbList` присутствуют и валидны.

---

## 3. Аудит 196 страниц брендов (`784` страницы на `UA/RU/EN/AR`)

### 3.1. Технические ошибки и контентные пробелы
1. **КРИТИЧЕСКАЯ ОШИБКА: пустые ссылки с анкором `"→"` на 756 из 784 страниц брендов.**  
   В [`BrandDetail.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/BrandDetail.jsx#L199) в верхней воронке `.brand-cta-strip__links` выводится ссылка на родительскую категорию:
   `{brand.categoryLabel} <span aria-hidden="true">→</span>`.  
   В `src/data/procurementBrandsIndex.js` и модулях `src/data/brandDetails/*.js` свойство **`categoryLabel` отсутствует у всех 189 брендов после пилотной семёрки** (`minotti`, `fendi-casa`, `gessi`, `flos`, `blum`, `hettich`, `hafele`). Из-за этого:
   - В пререндере HTML 756 страниц содержат пустую ссылку `<a href=".../procurement/..."> →</a>`.
   - `qa:accessibility` падает с **WCAG 2.2 AA FAIL (`axe link-name — serious`)**.
   - Категории лишаются самой ценной восходящей перелинковки с точными коммерческими анкорами от 189 профилей брендов.

2. **Отсутствие визуального контента (фотографий) на 189 / 196 брендах:**
   - **7 пилотных брендов** (`minotti`, `fendi-casa`, `gessi`, `flos`, `blum`, `hettich`, `hafele`) имеют `heroImage` (частично переиспользованные интерьеры вилл с Palm Jumeirah), а остальные **189 брендов** имеют `heroImage: null` и отображают абстрактную чёрную сетку `<BrandVisualPlate variant="hero" />`.
   - **0 из 196 брендов** имеют реальную фотогалерею продукции (`brandsWithOwnGallery: 0`). Это резко снижает поведенческие метрики (Dwell Time, вовлечённость) по сравнению с интерьерными студиями и шоурумами Дубая.

3. **Переразмеренные `Title` на `759 / 784` страниц брендов:**  
   Средняя длина title составляет **77–92 символа** (например: `Molteni&C Architectural Furniture & Systems in Dubai | The Wall Building` — 80 символов). Хвост с названием бренда студии отрезается либо обрезается ключевое слово.

4. **Каннибализация / схожесть структуры и коммерческий потенциал:**
   - Объём текста на страницах брендов достаточен (`1 100–1 618` слов на `1 032` страницах), однако структура блоков **высокошаблонна** между соседними производителями внутри одной категории.
   - При этом **реальный коммерческий спрос в Google резко асимметричен**: условный ТОП-30 флагманов (`Minotti`, `Poliform`, `Molteni&C`, `B&B Italia`, `Flexform`, `Fendi Casa`, `Boffi`, `Bulthaup`, `Poggenpohl`, `Flos`, `Viabizzuno`, `Gessi`, `Dornbracht`, `Villeroy & Boch`, `Antonio Lupi`, `Lutron`, `KNX`, `Sub-Zero`, `Gaggenau`, `Miele`, `Rimadesio`, `Vitrocsa`, `Sky-Frame`, `Schüco`, `Blum`, `Hettich`, `Antolini`) собирает львиную долю ВЧ/СЧ трафика в Дубае, тогда как ~100 узкоспециализированных европейских фабрик имеют низкий или околонулевой поисковый спрос в регионе (НЧ/микро-НЧ).
   - **Риск doorway / programmatic SEO в Google:** одновременная публикация **784 однотипных страниц брендов** с общими векторными заглушками и нулевым историческим трастом домена (Site Authority) создаёт высокий риск попадания большинства страниц в статус GSC **«Crawled — currently not indexed»** или **«Discovered — currently not indexed»** (что косвенно уже проявляется как `0` проиндексированных страниц бренда в публичном поиске).

5. **Юридическое соответствие (без заявлений об официальном дилерстве):**  
   Проверено: формулировки в `brandsMeta.js` (`complianceNote`) и текстах брендов выдержаны корректно (*«independent turnkey procurement, sourcing & technical integration», «без статуса официального дилера»*), коммерческие CTA строго замкнуты на WhatsApp, смету и спецификацию The Wall Building. Эту дисциплину необходимо жёстко сохранять при дальнейшей доработке метаданных.

6. **Перегруженный бандл и HTML каталога `/brands`:**  
   - Страница `/brands` рендерит сразу **196 карточек** в один HTML-документ (~`9 137` слов, `409 KB`), а чанк `brands-*.js` весит `621.44 kB`. Необходима серверная/статическая пагинация или группировка по основным категориям/алфавиту.

---

## 4. Оптимальная масштабируемая SEO-архитектура Procurement (целевая модель)

1. **Чёткое разведение ролей страниц (устранение каннибализации):**
   - `/services/procurement` -> **Услуга и бизнес-процесс:** B2B/B2C модель работы комплектатора, комиссии (*fixed fee + %*), аудит спецификаций (BOQ), логистика, складирование, таможня и инсталляция.
   - `/procurement` -> **Каталог 25 направлений:** точка входа по видам продукции + **выделенный блок/подраздел B2B (FF&E / OS&E)**.
   - `/procurement/:categorySlug` -> **Коммерческая категория (главный магнит ВЧ/СЧ-трафика):** обогатить до `800–1 200` слов уникального экспертного текста под Дубай (материалы, влажность, DEWA/Civil Defence, ориентиры бюджетов и сроков 12–18 недель, 4–6 вопросов `FAQPage` по категории).
   - `/brands` -> **Справочный индекс брендов** с разбивкой/фильтром без перегрузки `9 000` слов в одном плоском списке.
   - `/brands/:slug` -> **Страницы брендов в воронке спроса:** выделить **Tier-1 (ТОП-40 флагманских брендов)** под индивидуальную проработку контента, уникальных кейсов применения на Palm Jumeirah / Emirates Hills и оригинальных визуалов; для остальных **Tier-2 (156 брендов)** — сжатые `Title` до 60 символов, исправленные ссылки на категорию и постепенное наполнение реальными фотографиями (без заглушек).

2. **Масштабируемая формула SEO-метаданных (`Title <= 60 chars`, `Description 120–155 chars`):**
   - **Категория (EN):** `{Category} Procurement Dubai — Villa Sourcing | TWB` *(или без суффикса бренда при длинном названии категории, до 60 симв.)*
   - **Категория (RU):** `{Категория} в Дубае — поставка и комплектация | TWB`
   - **Категория (AR):** `{الفئة} في دبي — توريد وتأثيث الفلل | The Wall Building`
   - **Бренд (EN):** `{Brand} in Dubai — Sourcing & Villa Fit-Out | TWB` *(45–58 символов вместо нынешних 78–92)*
   - **Бренд (RU):** `{Бренд} в Дубае — комплектация и монтаж | TWB`
   - **Бренд (AR):** `توريد وتنفيذ {العلامة} في دبي | The Wall Building`
   - **H1 категории (обогащение без поломки дизайна):** `{Category}: Sourcing & Installation in Dubai` (или через `kicker` + `<h1>`, если нужно сохранить лаконичную карточку в шапке).
