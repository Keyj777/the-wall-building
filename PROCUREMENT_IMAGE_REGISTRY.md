# Procurement Image Registry — All 25 Categories & 196 Manufacturers

Единый производственный реестр визуальных ассетов направления **«Комплектация»** (`feature/procurement-catalog`, `196` производителей × `25` категорий × `4` языка).

> **Принцип нулевого дублирования и честной маркировки:** платная генерация на текущем этапе НЕ запускалась; все `189` новых страниц брендов (`needs_google_flow`) используют уникальные параметрические архитектурные чертежи `BrandVisualPlate` (`SVG`, 0 битых картинок, 0 дублирующихся стоковых фото), а `25` карточек категорий используют `25` различных предварительно оптимизированных фотографий из `public/img/` (ноль повторов между категориями).

---

## 1. Сводка статуса ассетов (Snapshot)

| Сущность | Всего | `existing_photo` (временно / активно) | `needs_google_flow` (очередь генерации) | Кол-во уникальных мастер-рендеров |
| --- | ---: | ---: | ---: | ---: |
| **Main Hero** (`/procurement`) | 1 | 1 (`/img/int-8.jpg`) | 1 (`procurement-hero-dubai`) | 1 (`2560×1440`) |
| **Категории** (`/procurement/:slug`) | 25 | 25 (25 разных временных фото `public/img/*`) | 25 (25 выделенных квадратных `1024×1024`) | 25 |
| **Производители** (`/brands/:slug`) | 196 | 7 (7 пилотных брендов) | 189 (`BrandVisualPlate` SVG до рендера) | 980 (hero, card, gal-1..3) |
| **Итого позиций реестра** | **222** | **33** | **222 в целевой очереди** | **1 006+ мастер-кадров (AVIF+WebP+JPG)** |

### Слоты, пропорции и целевые форматы вывода
Подробные брифинги и правила композиции описаны в `PROCUREMENT_IMAGE_REQUIREMENTS.md`. Ниже — сводка технических допусков на каждый слот:
- **Main `/procurement` Hero**: `2560×1440` (`16:9`, `.avif` q82, `.webp` q88, `.jpg` fallback + responsive `2048w`, `1600w`, `1024w`, `640w`), светлый/видовой акцент справа, тёмный scrim слева (`45%`) и снизу (`42%`).
- **Category Card (`01–25`)**: `1024×1024` (`1:1`, безопасный центр `18%`, нижние `35%` затемняются под белый заголовок). Опционально: `*-wide.jpg` (`2048×1152`) для Hero страницы категории.
- **Brand Card (`.brand-card--procurement`)**: `1200×750` (`16:10`, отображается как `382×239` Desktop / `348×218` Mobile, без текста поверх изображения).
- **Brand Hero (`/brands/:slug`)**: `2048×1152` (`16:9`, отображается `1440×574` Desktop / `390×440` Mobile).
- **Brand Gallery (`gal-1` wide + `gal-2`, `gal-3` detail)**: `gal-1` `2048×900` (`21:9`), `gal-2` и `gal-3` `1200×900` (`4:3`).
- **Обязательные технические требования**: профиль `sRGB`, удаление EXIF, отсутствие водяных знаков/логотипов/текстов на рендере, дисклеймер визуализации в интерфейсе.

---

## 2. Аудит дублирования ассетов (Duplicate Audit)

- **Между 25 категориями:** **0 дубликатов** (`25/25` карточек имеют уникальные файлы в `public/img/`).
- **Между 189 новыми брендами (`008–196`):** **0 дубликатов** (везде `heroImage: null`, `cardImage: null`, рендерится динамический архитектурный SVG `BrandVisualPlate` с кодом `REF · 008..196`).
- **Пересечения «Hero / Категории <-> 7 пилотных брендов» (подлежат приоритетной замене в Google Flow):** всего **17** разделяемых временных фотографий из `public/img/`:

| Файл в `public/img/` | Где переиспользуется сейчас (Cross-Entity Overlap) | Целевое решение |
| --- | --- | --- |
| `/img/int-8.jpg` | Hero `/procurement`, Brand 01 `minotti` (card), Brand 01 `minotti` (gal-1) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-1.jpg` | Cat 01 (`premium-furniture`), Brand 05 `blum` (gal-2) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-9.jpg` | Cat 02 (`kitchens`), Brand 05 `blum` (hero), Brand 05 `blum` (card), Brand 05 `blum` (gal-1) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-5.jpg` | Cat 04 (`sanitaryware`), Brand 03 `gessi` (card), Brand 03 `gessi` (gal-2) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-2.jpg` | Cat 05 (`furniture-hardware`), Brand 06 `hettich` (hero), Brand 06 `hettich` (card), Brand 06 `hettich` (gal-1) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-12.jpg` | Cat 06 (`stone-surfaces`), Brand 04 `flos` (gal-3) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/int-12.jpg` | Cat 07 (`ultra-luxury`), Brand 02 `fendi-casa` (card), Brand 02 `fendi-casa` (gal-1) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-10.jpg` | Cat 08 (`designer-furniture`), Brand 01 `minotti` (gal-2) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-4.jpg` | Cat 09 (`dressing-systems`), Brand 06 `hettich` (gal-3) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/int-4.jpg` | Cat 10 (`home-appliances`), Brand 04 `flos` (card), Brand 04 `flos` (gal-2) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-6.jpg` | Cat 11 (`tiles-porcelain`), Brand 03 `gessi` (hero), Brand 03 `gessi` (gal-1) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/int-2.jpg` | Cat 13 (`doors-partitions`), Brand 07 `hafele` (hero), Brand 07 `hafele` (card), Brand 07 `hafele` (gal-1) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/com-coworking.jpg` | Cat 14 (`door-hardware`), Brand 07 `hafele` (gal-3) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-3.jpg` | Cat 17 (`smart-home`), Brand 03 `gessi` (gal-3) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-7.jpg` | Cat 23 (`wallpaper-textiles`), Brand 02 `fendi-casa` (hero), Brand 02 `fendi-casa` (gal-3) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-11.jpg` | Brand 01 `minotti` (hero), Brand 01 `minotti` (gal-3) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |
| `/img/palm-jumeirah-8.jpg` | Brand 04 `flos` (hero), Brand 04 `flos` (gal-1) | Вынести в уникальные `proc-cat-*` и `brand-*` в очереди Google Flow |

---

## 3. Реестр 25 категорий (`/procurement/:categorySlug`)

| # | Category Slug | Название (`EN / RU`) | Текущий временный файл | Статус | Целевой файл Google Flow | Разрешение (Master) | Пропорции |
| :---: | --- | --- | --- | --- | --- | --- | :---: |
| 01 | `premium-furniture` | Premium Furniture / Премиальная мебель | `/img/palm-jumeirah-1.jpg` | `existing_photo` (temp) | `proc-cat-01-premium-furniture.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 02 | `kitchens` | Kitchens / Кухни | `/img/palm-jumeirah-9.jpg` | `existing_photo` (temp) | `proc-cat-02-kitchens.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 03 | `lighting` | Lighting / Освещение | `/img/hero-interior.jpg` | `existing_photo` (temp) | `proc-cat-03-lighting.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 04 | `sanitaryware` | Sanitaryware / Сантехника | `/img/palm-jumeirah-5.jpg` | `existing_photo` (temp) | `proc-cat-04-sanitaryware.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 05 | `furniture-hardware` | Furniture Hardware / Мебельная фурнитура | `/img/palm-jumeirah-2.jpg` | `existing_photo` (temp) | `proc-cat-05-furniture-hardware.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 06 | `stone-surfaces` | Stone & Surfaces / Камень и поверхности | `/img/palm-jumeirah-12.jpg` | `existing_photo` (temp) | `proc-cat-06-stone-surfaces.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 07 | `ultra-luxury` | Ultra Luxury Furniture / Мебель класса Ultra Luxury | `/img/int-12.jpg` | `existing_photo` (temp) | `proc-cat-07-ultra-luxury.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 08 | `designer-furniture` | Designer Furniture / Дизайнерская мебель | `/img/palm-jumeirah-10.jpg` | `existing_photo` (temp) | `proc-cat-08-designer-furniture.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 09 | `dressing-systems` | Dressing Systems / Гардеробные системы | `/img/palm-jumeirah-4.jpg` | `existing_photo` (temp) | `proc-cat-09-dressing-systems.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 10 | `home-appliances` | Home Appliances / Бытовая техника | `/img/int-4.jpg` | `existing_photo` (temp) | `proc-cat-10-home-appliances.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 11 | `tiles-porcelain` | Tiles & Porcelain / Плитка и керамогранит | `/img/palm-jumeirah-6.jpg` | `existing_photo` (temp) | `proc-cat-11-tiles-porcelain.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 12 | `parquet-flooring` | Parquet & Flooring / Паркет и напольные покрытия | `/img/int-11.jpg` | `existing_photo` (temp) | `proc-cat-12-parquet-flooring.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 13 | `doors-partitions` | Doors & Partitions / Двери и перегородки | `/img/int-2.jpg` | `existing_photo` (temp) | `proc-cat-13-doors-partitions.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 14 | `door-hardware` | Door Hardware / Дверная фурнитура | `/img/com-coworking.jpg` | `existing_photo` (temp) | `proc-cat-14-door-hardware.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 15 | `windows-facades` | Windows & Facade Systems / Оконные и фасадные системы | `/img/int-10.jpg` | `existing_photo` (temp) | `proc-cat-15-windows-facades.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 16 | `outdoor-furniture` | Outdoor Furniture / Уличная мебель | `/img/hero-wide.jpg` | `existing_photo` (temp) | `proc-cat-16-outdoor-furniture.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 17 | `smart-home` | Smart Home / Умный дом | `/img/palm-jumeirah-3.jpg` | `existing_photo` (temp) | `proc-cat-17-smart-home.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 18 | `electrical` | Electrical & Wiring Devices / Электрика и электроустановочные изделия | `/img/com-office1.jpg` | `existing_photo` (temp) | `proc-cat-18-electrical.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 19 | `hvac` | HVAC & Ventilation / Кондиционирование и вентиляция | `/img/service-engineering-v1.jpg` | `existing_photo` (temp) | `proc-cat-19-hvac.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 20 | `plumbing-water` | Plumbing & Water Systems / Водоснабжение и водоотведение | `/img/com-office2.jpg` | `existing_photo` (temp) | `proc-cat-20-plumbing-water.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 21 | `construction-materials` | Construction Materials / Строительные материалы | `/img/hero-construction.jpg` | `existing_photo` (temp) | `proc-cat-21-construction-materials.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 22 | `decorative-coatings` | Decorative Coatings / Декоративные покрытия | `/img/int-3.jpg` | `existing_photo` (temp) | `proc-cat-22-decorative-coatings.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 23 | `wallpaper-textiles` | Wallpaper & Textiles / Обои и текстиль | `/img/palm-jumeirah-7.jpg` | `existing_photo` (temp) | `proc-cat-23-wallpaper-textiles.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 24 | `pools-spa` | Pools & SPA / Бассейны и SPA | `/img/hero-house.jpg` | `existing_photo` (temp) | `proc-cat-24-pools-spa.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |
| 25 | `audio-home-cinema` | Audio & Home Cinema / Аудиосистемы и домашние кинотеатры | `/img/office-principal.jpg` | `existing_photo` (temp) | `proc-cat-25-audio-home-cinema.jpg` (+ `.avif`/`.webp`) | `1024×1024` | `1:1` |

---

## 4. Очередь генерации Google Flow по приоритетам (Execution Queue)

1. **Wave G0 — Core Visual Identity (26 ассетов, ~2 часа генерации):**
   - Dedicated Main Hero `procurement-hero-dubai` (`2560×1440`) — устраняет переиспользование `/img/int-8.jpg` между Hero и `minotti`.
   - `25` выделенных квадратных карточек категорий `proc-cat-01` .. `proc-cat-25` (`1024×1024`) — полное разделение фотографий категорий и портфолио-проектов.
2. **Wave G1 — 7 пилотных брендов (`001–007`, 35 ассетов):**
   - `minotti`, `fendi-casa`, `gessi`, `flos`, `blum`, `hettich`, `hafele` — заменяют пересекающиеся проектные фото на собственные визуальные серии (`hero`, `card`, `gal-1..3`).
3. **Wave G2 — Stage 1 Flagships (`008–025`, 18 брендов, 90 ассетов):**
   - `molteni-c`, `poliform`, `bb-italia`, `boffi`, `bulthaup`, `valcucine`, `artemide`, `occhio`, `lutron`, `dornbracht`, `axor`, `toto`, `grass`, `cosentino`, `antolini`, `armani-casa`, `rimadesio`, `gaggenau`.
4. **Wave G3 — Stages 2 & 3 Premium & Luxury (`026–100`, 75 брендов):**
   - Первыми в категории генерируются **Card (`1200×750`) + Hero (`2048×1152`)** для каталога `/brands` и `/procurement`, затем добираются 3 кадра галереи (`gal-1..3`).
5. **Wave G4 — Stage 4 Finishing, Facades & MEP Systems (`101–196`, 96 брендов):**
   - Плитка/камень, паркет, скрытые двери/ручки, окна/фасады, уличная мебель, умный дом/электрика, HVAC/сантехника, стройматериалы, декоративные штукатурки, обои/текстиль, бассейны/SPA и аудио/кинозалы.

---

## 5. Полный реестр всех 196 производителей (`001–196`)

Для каждого бренда предусмотрены 5 целевых слотов: `Card (1200×750, 16:10)` · `Hero (2048×1152, 16:9)` · `Gallery #1 (2048×900, 21:9)` · `Gallery #2 (1200×900, 4:3)` · `Gallery #3 (1200×900, 4:3)`.

| Код | Slug | Бренд | Основная категория | Страна | Текущий статус | Текущий ассет на сайте | Целевые файлы в `public/img/brands/` | Приоритет очереди |
| :---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 001 | `minotti` | Minotti | `premium-furniture` | Italy | `existing_photo` | hero: `/img/palm-jumeirah-11.jpg` / card: `/img/int-8.jpg` + 3 gallery | `brand-minotti-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P3 — Replace shared project photos |
| 002 | `fendi-casa` | Fendi Casa | `ultra-luxury` | Italy | `existing_photo` | hero: `/img/palm-jumeirah-7.jpg` / card: `/img/int-12.jpg` + 3 gallery | `brand-fendi-casa-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P3 — Replace shared project photos |
| 003 | `gessi` | Gessi | `sanitaryware` | Italy | `existing_photo` | hero: `/img/palm-jumeirah-6.jpg` / card: `/img/palm-jumeirah-5.jpg` + 3 gallery | `brand-gessi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P3 — Replace shared project photos |
| 004 | `flos` | Flos | `lighting` | Italy | `existing_photo` | hero: `/img/palm-jumeirah-8.jpg` / card: `/img/int-4.jpg` + 3 gallery | `brand-flos-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P3 — Replace shared project photos |
| 005 | `blum` | Blum | `furniture-hardware` | Austria | `existing_photo` | hero: `/img/palm-jumeirah-9.jpg` / card: `/img/palm-jumeirah-9.jpg` + 3 gallery | `brand-blum-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P3 — Replace shared project photos |
| 006 | `hettich` | Hettich | `furniture-hardware` | Germany | `existing_photo` | hero: `/img/palm-jumeirah-2.jpg` / card: `/img/palm-jumeirah-2.jpg` + 3 gallery | `brand-hettich-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P3 — Replace shared project photos |
| 007 | `hafele` | Häfele | `furniture-hardware` | Germany | `existing_photo` | hero: `/img/int-2.jpg` / card: `/img/int-2.jpg` + 3 gallery | `brand-hafele-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P3 — Replace shared project photos |
| 008 | `molteni-c` | Molteni&C | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-molteni-c-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 009 | `poliform` | Poliform | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-poliform-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 010 | `bb-italia` | B&B Italia | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bb-italia-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 011 | `boffi` | Boffi | `kitchens` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-boffi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 012 | `bulthaup` | Bulthaup | `kitchens` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bulthaup-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 013 | `valcucine` | Valcucine | `kitchens` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-valcucine-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 014 | `artemide` | Artemide | `lighting` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-artemide-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 015 | `occhio` | Occhio | `lighting` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-occhio-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 016 | `lutron` | Lutron | `lighting` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-lutron-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 017 | `dornbracht` | Dornbracht | `sanitaryware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-dornbracht-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 018 | `axor` | AXOR | `sanitaryware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-axor-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 019 | `toto` | TOTO | `sanitaryware` | Japan | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-toto-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 020 | `grass` | Grass | `furniture-hardware` | Austria | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-grass-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 021 | `cosentino` | Cosentino | `stone-surfaces` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-cosentino-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 022 | `antolini` | Antolini | `stone-surfaces` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-antolini-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 023 | `armani-casa` | Armani/Casa | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-armani-casa-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 024 | `rimadesio` | Rimadesio | `dressing-systems` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-rimadesio-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 025 | `gaggenau` | Gaggenau | `home-appliances` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-gaggenau-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P1 — Flagship Core (Tier 1) |
| 026 | `flexform` | Flexform | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-flexform-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 027 | `cassina` | Cassina | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-cassina-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 028 | `giorgetti` | Giorgetti | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-giorgetti-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 029 | `baxter` | Baxter | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-baxter-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 030 | `maxalto` | Maxalto | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-maxalto-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 031 | `living-divani` | Living Divani | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-living-divani-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 032 | `porro` | Porro | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-porro-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 033 | `riva-1920` | Riva 1920 | `premium-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-riva-1920-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 034 | `siematic` | SieMatic | `kitchens` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-siematic-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 035 | `poggenpohl` | Poggenpohl | `kitchens` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-poggenpohl-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 036 | `scavolini` | Scavolini | `kitchens` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-scavolini-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 037 | `arclinea` | Arclinea | `kitchens` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-arclinea-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 038 | `dada` | Dada | `kitchens` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-dada-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 039 | `ernestomeda` | Ernestomeda | `kitchens` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-ernestomeda-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 040 | `pedini` | Pedini | `kitchens` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-pedini-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 041 | `vibia` | Vibia | `lighting` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-vibia-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 042 | `delta-light` | Delta Light | `lighting` | Belgium | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-delta-light-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 043 | `iguzzini` | iGuzzini | `lighting` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-iguzzini-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 044 | `foscarini` | Foscarini | `lighting` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-foscarini-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 045 | `tom-dixon` | Tom Dixon | `lighting` | United Kingdom | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-tom-dixon-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 046 | `bocci` | Bocci | `lighting` | Canada | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bocci-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 047 | `lasvit` | Lasvit | `lighting` | Czechia | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-lasvit-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 048 | `preciosa` | Preciosa | `lighting` | Czechia | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-preciosa-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 049 | `louis-poulsen` | Louis Poulsen | `lighting` | Denmark | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-louis-poulsen-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 050 | `davide-groppi` | Davide Groppi | `lighting` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-davide-groppi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 051 | `hansgrohe` | Hansgrohe | `sanitaryware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-hansgrohe-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 052 | `grohe` | Grohe | `sanitaryware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-grohe-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 053 | `fantini` | Fantini | `sanitaryware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-fantini-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 054 | `vola` | VOLA | `sanitaryware` | Denmark | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-vola-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 055 | `thg-paris` | THG Paris | `sanitaryware` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-thg-paris-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 056 | `kohler` | Kohler | `sanitaryware` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-kohler-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 057 | `duravit` | Duravit | `sanitaryware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-duravit-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 058 | `villeroy-boch` | Villeroy & Boch | `sanitaryware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-villeroy-boch-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 059 | `antoniolupi` | Antoniolupi | `sanitaryware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-antoniolupi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 060 | `agape` | Agape | `sanitaryware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-agape-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 061 | `cea-design` | CEA Design | `sanitaryware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-cea-design-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 062 | `salice` | Salice | `furniture-hardware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-salice-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 063 | `fgv` | FGV | `furniture-hardware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-fgv-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 064 | `kessebohmer` | Kesseböhmer | `furniture-hardware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-kessebohmer-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 065 | `vauth-sagel` | Vauth-Sagel | `furniture-hardware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-vauth-sagel-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 066 | `sugatsune` | Sugatsune | `furniture-hardware` | Japan | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-sugatsune-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 067 | `dekton` | Dekton | `stone-surfaces` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-dekton-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 068 | `silestone` | Silestone | `stone-surfaces` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-silestone-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 069 | `neolith` | Neolith | `stone-surfaces` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-neolith-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 070 | `caesarstone` | Caesarstone | `stone-surfaces` | Israel | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-caesarstone-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 071 | `sapienstone` | SapienStone | `stone-surfaces` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-sapienstone-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 072 | `lapitec` | Lapitec | `stone-surfaces` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-lapitec-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 073 | `technistone` | Technistone | `stone-surfaces` | Czechia | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-technistone-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 074 | `bentley-home` | Bentley Home | `ultra-luxury` | Italy / UK | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bentley-home-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 075 | `visionnaire` | Visionnaire | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-visionnaire-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 076 | `roberto-cavalli-home` | Roberto Cavalli Home Interiors | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-roberto-cavalli-home-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 077 | `versace-home` | Versace Home | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-versace-home-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 078 | `dolce-gabbana-casa` | Dolce&Gabbana Casa | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-dolce-gabbana-casa-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 079 | `henge` | Henge | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-henge-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 080 | `boca-do-lobo` | Boca do Lobo | `ultra-luxury` | Portugal | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-boca-do-lobo-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 081 | `turri` | Turri | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-turri-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 082 | `longhi` | Longhi | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-longhi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 083 | `rugiano` | Rugiano | `ultra-luxury` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-rugiano-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 084 | `poltrona-frau` | Poltrona Frau | `designer-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-poltrona-frau-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 085 | `edra` | Edra | `designer-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-edra-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 086 | `roche-bobois` | Roche Bobois | `designer-furniture` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-roche-bobois-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 087 | `cappellini` | Cappellini | `designer-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-cappellini-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 088 | `knoll` | Knoll | `designer-furniture` | USA / Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-knoll-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 089 | `vitra` | Vitra | `designer-furniture` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-vitra-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 090 | `walter-knoll` | Walter Knoll | `designer-furniture` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-walter-knoll-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 091 | `ligne-roset` | Ligne Roset | `designer-furniture` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-ligne-roset-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 092 | `lema` | Lema | `dressing-systems` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-lema-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 093 | `misuraemme` | MisuraEmme | `dressing-systems` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-misuraemme-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 094 | `pianca` | Pianca | `dressing-systems` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-pianca-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 095 | `miele` | Miele | `home-appliances` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-miele-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 096 | `sub-zero` | Sub-Zero | `home-appliances` | USA | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-sub-zero-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 097 | `wolf` | Wolf | `home-appliances` | USA | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-wolf-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 098 | `v-zug` | V-ZUG | `home-appliances` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-v-zug-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 099 | `smeg` | Smeg | `home-appliances` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-smeg-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 100 | `liebherr` | Liebherr | `home-appliances` | Germany / Austria / Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-liebherr-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Luxury & Architectural (Tier 2) |
| 101 | `siemens` | Siemens | `home-appliances` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-siemens-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 102 | `bosch` | Bosch | `home-appliances` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bosch-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 103 | `fisher-paykel` | Fisher & Paykel | `home-appliances` | New Zealand | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-fisher-paykel-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 104 | `florim` | Florim | `tiles-porcelain` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-florim-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 105 | `atlas-concorde` | Atlas Concorde | `tiles-porcelain` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-atlas-concorde-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 106 | `porcelanosa` | Porcelanosa | `tiles-porcelain` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-porcelanosa-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 107 | `marazzi` | Marazzi | `tiles-porcelain` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-marazzi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 108 | `laminam` | Laminam | `tiles-porcelain` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-laminam-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 109 | `mirage` | Mirage | `tiles-porcelain` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-mirage-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 110 | `mutina` | Mutina | `tiles-porcelain` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-mutina-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 111 | `refin` | Refin | `tiles-porcelain` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-refin-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 112 | `fiandre` | Fiandre | `tiles-porcelain` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-fiandre-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 113 | `rak-ceramics` | RAK Ceramics | `tiles-porcelain` | UAE | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-rak-ceramics-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 114 | `listone-giordano` | Listone Giordano | `parquet-flooring` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-listone-giordano-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 115 | `bauwerk` | Bauwerk | `parquet-flooring` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bauwerk-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 116 | `mafi` | mafi | `parquet-flooring` | Austria | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-mafi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 117 | `kahrs` | Kährs | `parquet-flooring` | Sweden | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-kahrs-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 118 | `boen` | BOEN | `parquet-flooring` | Norway | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-boen-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 119 | `berti` | Berti | `parquet-flooring` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-berti-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 120 | `cp-parquet` | CP Parquet | `parquet-flooring` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-cp-parquet-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 121 | `tarkett` | Tarkett | `parquet-flooring` | France / Sweden | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-tarkett-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 122 | `lualdi` | Lualdi | `doors-partitions` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-lualdi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 123 | `barausse` | Barausse | `doors-partitions` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-barausse-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 124 | `garofoli` | Garofoli | `doors-partitions` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-garofoli-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 125 | `adl` | ADL | `doors-partitions` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-adl-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 126 | `eclisse` | Eclisse | `doors-partitions` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-eclisse-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 127 | `scrigno` | Scrigno | `doors-partitions` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-scrigno-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 128 | `olivari` | Olivari | `door-hardware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-olivari-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 129 | `fsb` | FSB | `door-hardware` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-fsb-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 130 | `colombo-design` | Colombo Design | `door-hardware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-colombo-design-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 131 | `valli` | Valli | `door-hardware` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-valli-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 132 | `d-line` | d line | `door-hardware` | Denmark | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-d-line-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 133 | `dormakaba` | dormakaba | `door-hardware` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-dormakaba-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 134 | `assa-abloy` | ASSA ABLOY | `door-hardware` | Sweden | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-assa-abloy-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 135 | `schuco` | Schüco | `windows-facades` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-schuco-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 136 | `reynaers` | Reynaers | `windows-facades` | Belgium | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-reynaers-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 137 | `technal` | Technal | `windows-facades` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-technal-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 138 | `aluprof` | Aluprof | `windows-facades` | Poland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-aluprof-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 139 | `cortizo` | Cortizo | `windows-facades` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-cortizo-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 140 | `jansen` | Jansen | `windows-facades` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-jansen-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 141 | `vitrocsa` | Vitrocsa | `windows-facades` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-vitrocsa-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 142 | `sky-frame` | Sky-Frame | `windows-facades` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-sky-frame-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 143 | `minimal-windows` | minimal windows | `windows-facades` | Luxembourg | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-minimal-windows-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 144 | `kettal` | Kettal | `outdoor-furniture` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-kettal-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 145 | `roda` | Roda | `outdoor-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-roda-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 146 | `tribu` | Tribù | `outdoor-furniture` | Belgium | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-tribu-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 147 | `dedon` | Dedon | `outdoor-furniture` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-dedon-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 148 | `paola-lenti` | Paola Lenti | `outdoor-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-paola-lenti-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 149 | `talenti` | Talenti | `outdoor-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-talenti-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 150 | `royal-botania` | Royal Botania | `outdoor-furniture` | Belgium | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-royal-botania-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 151 | `ethimo` | Ethimo | `outdoor-furniture` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-ethimo-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 152 | `gandia-blasco` | Gandia Blasco | `outdoor-furniture` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-gandia-blasco-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 153 | `crestron` | Crestron | `smart-home` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-crestron-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 154 | `control4` | Control4 | `smart-home` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-control4-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 155 | `savant` | Savant | `smart-home` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-savant-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 156 | `gira` | Gira | `smart-home` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-gira-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 157 | `jung` | JUNG | `smart-home` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-jung-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 158 | `schneider-electric` | Schneider Electric | `electrical` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-schneider-electric-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 159 | `abb` | ABB | `electrical` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-abb-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 160 | `legrand` | Legrand | `electrical` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-legrand-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 161 | `bticino` | BTicino | `electrical` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bticino-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 162 | `daikin` | Daikin | `hvac` | Japan | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-daikin-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 163 | `mitsubishi-electric` | Mitsubishi Electric | `hvac` | Japan | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-mitsubishi-electric-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 164 | `carrier` | Carrier | `hvac` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-carrier-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 165 | `trane` | Trane | `hvac` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-trane-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 166 | `lg` | LG | `hvac` | South Korea | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-lg-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 167 | `geberit` | Geberit | `plumbing-water` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-geberit-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 168 | `rehau` | REHAU | `plumbing-water` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-rehau-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 169 | `viega` | Viega | `plumbing-water` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-viega-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 170 | `uponor` | Uponor | `plumbing-water` | Finland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-uponor-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 171 | `tece` | TECE | `plumbing-water` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-tece-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 172 | `knauf` | Knauf | `construction-materials` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-knauf-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 173 | `sika` | Sika | `construction-materials` | Switzerland | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-sika-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 174 | `mapei` | Mapei | `construction-materials` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-mapei-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 175 | `saint-gobain` | Saint-Gobain | `construction-materials` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-saint-gobain-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 176 | `weber` | Weber | `construction-materials` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-weber-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 177 | `oikos` | Oikos | `decorative-coatings` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-oikos-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 178 | `novacolor` | Novacolor | `decorative-coatings` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-novacolor-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 179 | `san-marco` | San Marco | `decorative-coatings` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-san-marco-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 180 | `giorgio-graesan` | Giorgio Graesan | `decorative-coatings` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-giorgio-graesan-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 181 | `dedar` | Dedar | `wallpaper-textiles` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-dedar-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 182 | `elitis` | Élitis | `wallpaper-textiles` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-elitis-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 183 | `rubelli` | Rubelli | `wallpaper-textiles` | Italy | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-rubelli-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 184 | `zoffany` | Zoffany | `wallpaper-textiles` | United Kingdom | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-zoffany-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 185 | `pierre-frey` | Pierre Frey | `wallpaper-textiles` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-pierre-frey-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 186 | `arte` | Arte | `wallpaper-textiles` | Belgium | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-arte-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 187 | `jacuzzi` | Jacuzzi | `pools-spa` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-jacuzzi-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 188 | `astralpool` | AstralPool | `pools-spa` | Spain | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-astralpool-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 189 | `hayward` | Hayward | `pools-spa` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-hayward-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 190 | `pentair` | Pentair | `pools-spa` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-pentair-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 191 | `klafs` | KLAFS | `pools-spa` | Germany | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-klafs-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 192 | `bang-olufsen` | Bang & Olufsen | `audio-home-cinema` | Denmark | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bang-olufsen-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 193 | `bowers-wilkins` | Bowers & Wilkins | `audio-home-cinema` | United Kingdom | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bowers-wilkins-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 194 | `sonos` | Sonos | `audio-home-cinema` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-sonos-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 195 | `bose` | Bose | `audio-home-cinema` | United States | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-bose-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
| 196 | `focal` | Focal | `audio-home-cinema` | France | `needs_google_flow` | BrandVisualPlate SVG (`null`) | `brand-focal-{hero,card,gal-1,gal-2,gal-3}.jpg` (AVIF/WebP + JPG) | P2 — Engineering & Finishing (Tier 3) |
