# TASK-004-premium-furniture — Статус, аудит интеграции 34 брендов Premium Furniture и локальный QA

**Task ID:** `TASK-004-premium-furniture`  
**Ветка исполнения:** `integration/agent-bridge` (без изменений `main`/`master` и без публикации на production)  
**Базовый коммит старта:** `05632d1` (поверх `9a8c0f5` и `ca2c111`)  
**Дата завершения (UTC):** `2026-12-29T07:53:23Z`  
**Режим:** `implementation` (верификация и пересборка локального `dist/` без дублирующей переинтеграции; исходники `src/`, `public/img/brands/` и `scripts/optimize-images.mjs` сохранены без изменений, параллельные изменения SEO Phase 03 и 25 категорий сохранены полностью)  
**Рабочая локальная ссылка для просмотра:** `http://127.0.0.1:4199/` (`http://127.0.0.1:4199/procurement/premium-furniture`, `http://127.0.0.1:4199/brands`, `http://127.0.0.1:4199/brands/minotti`)

---

## 1. Статус до и после работы

### Статус до проверки
- В истории ветки `integration/agent-bridge` коммит `9a8c0f5` уже интегрировал все 34 бренда направления Premium Furniture (ассеты в `public/img/brands/<slug>/`, описания в `src/data/brandDetails/*`, индексы `src/data/publishedIndex.js`, `src/data/procurementBrandsIndex.js`, `src/data/brandsDirIndex.js`, art-direction в `src/components/PageHero.jsx` и пресеты в `scripts/optimize-images.mjs`), а коммит `ca2c111` добавил SEO Phase 03.
- На Mac были активны: локальный preview-сервер `node scripts/serve-local.mjs` на `http://127.0.0.1:4199/` (PID `33267`) и параллельная задача `TASK-005-google-business-profile` (`conversation_id: c91df4d8-fcf0-4571-b87c-1e50eb989dc9`).
- Выявленные пробелы до начала проверки:
  1. Локальная сборка `dist/` (от `11:29`) отставала от коммита `ca2c111` (`11:37`, SEO Phase 03).
  2. Отсутствовали итоговый отчёт `.handoff/reports/TASK-004-premium-furniture.md`, скриншоты `.handoff/screenshots/TASK-004-premium-furniture/` и подтверждение визуального/кросс-браузерного QA для `TASK-004`.
  3. Исходная папка `~/Downloads/Premium Furniture` (`01-Cards`, `02-Hero-Desktop`, `03-Hero-Mobile`) на момент проверки на диске уже отсутствовала.

### Статус после работы
- Дублирующая интеграция не запускалась; параллельные изменения SEO Phase 03 (`ca2c111`) и все 25 категорий комплектации (`/procurement`) полностью сохранены.
- Пересобран `dist/` (`npm run build`: 1290 статических HTML-страниц, 258 `/ar/*` RTL, `sitemap.xml` 1032 URL), так что `http://127.0.0.1:4199/` отдаёт актуальную сборку с `200 OK`.
- Проверены все 850 файлов в `public/img/brands/` (`34 × 25`), SHA-256 хеши всех 102 мастер-файлов, `imageMeta.json`, все 34 модуля данных, визуальное соответствие каждого из 34 брендов и полный браузерный QA.

### Ответы на контрольные вопросы
- **Сколько из 34 карточек установлено?** **`34 / 34`** (`1200×750`, формат `16:10`; 4 AVIF + 4 WebP варианта: `400w, 640w, 800w, 1200w` + `card.webp`).
- **Какой фотографии не хватает?** Пропусков среди 34 интегрированных брендов нет (`0` отсутствующих карточек, `0` отсутствующих Desktop Hero, `0` отсутствующих Mobile Hero; `0` дубликатов по SHA-256 среди всех 102 мастер-файлов). Вне 34 брендов Premium Furniture 157 остальных брендов каталога из 196 по-прежнему отображают `BrandVisualPlate` (`needs_google_flow`), что не относится к скоупу PF. *Примечание:* исходники `~/Downloads/Premium Furniture` на диске отсутствуют (см. блокеры/примечания ниже), поэтому сверка с необработанными файлами в `Downloads` не выполнялась.
- **Сколько из 34 Desktop Hero и 34 Mobile Hero установлено?** **`34 / 34` Desktop Hero** (`2560×1080`, соотношение `21:9` / `2.37:1`, `1024w, 1600w, 2000w, 2560w` AVIF+WebP) и **`34 / 34` Mobile Hero** (`1200×1600`, соотношение `3:4`, `480w, 768w, 1200w` AVIF+WebP).
- **Завершена ли оптимизация WebP и AVIF и визуальная проверка ПК и МВ?** **Да**, `node scripts/optimize-images.mjs` подтверждает `192 sources scanned | encoded=0 | skipped(cached)=192 | manifest=193`; визуальная проверка ПК и МВ выполнена по всем 34 брендам (контакт-листы + 13 браузерных скриншотов).

---

## 2. Таблица по 34 брендам (ассеты, размеры, оптимизация, визуальная сверка)

Все 34 бренда имеют `imageStatus: "task004_verified"`, уникальные SHA-256 хеши (0 дубликатов), корректные `card.webp` (`1200×750`), `hero-desktop.webp` (`2560×1080`) и `hero-mobile.webp` (`1200×1600`) и визуально соответствуют своему бренду:

| № | Код | Бренд | Slug | Основная категория | Card (`1200×750`) | Hero Desktop (`2560×1080`) | Hero Mobile (`1200×1600`) | Визуальная и браузерная проверка |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 23 | Armani/Casa | `armani-casa` | `ultra-luxury` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (современная гостиная в тёплом шпоне; проверен также `/ar/brands/armani-casa` RTL) |
| 2 | 29 | Baxter | `baxter` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (кожаный диван коньячного оттенка и каменный стол) |
| 3 | 10 | B&B Italia | `bb-italia` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (модульный диван Camaleonda терракотового цвета) |
| 4 | 74 | Bentley Home | `bentley-home` | `ultra-luxury` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (диван и кресло с кожаной окантовкой, панорамный вид) |
| 5 | 87 | Cappellini | `cappellini` | `designer-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (скульптурное бордовое кресло) |
| 6 | 27 | Cassina | `cassina` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (кресло в духе LC2/LC3 и кожаный диван) |
| 7 | 78 | Dolce&Gabbana Casa | `dolce-gabbana-casa` | `ultra-luxury` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (кресло с фирменным принтом Blu Mediterraneo) |
| 8 | 85 | Edra | `edra` | `designer-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (скульптурный светлый диван органической формы) |
| 9 | 02 | Fendi Casa | `fendi-casa` | `ultra-luxury` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (спальня couture с высоким стёганым изголовьем) |
| 10 | 26 | Flexform | `flexform` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (низкий диван с консолью-подлокотником в шорной коже) |
| 11 | 28 | Giorgetti | `giorgetti` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (резное кресло из массива дерева и светлой обивки) |
| 12 | 144 | Kettal | `kettal` | `outdoor-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (прибрежная терраса под перголой с плетёной мебелью) |
| 13 | 88 | Knoll | `knoll` | `designer-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (овальный мраморный стол Tulip и стулья) |
| 14 | 92 | Lema | `lema` | `dressing-systems` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (спальня со встроенным остеклённым гардеробом) |
| 15 | 91 | Ligne Roset | `ligne-roset` | `designer-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (культовый диван Togo терракотового цвета) |
| 16 | 31 | Living Divani | `living-divani` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (модульный остров Extrasoft) |
| 17 | 30 | Maxalto | `maxalto` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (неоклассическая гостиная с диваном и комодом) |
| 18 | 01 | Minotti | `minotti` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (архитектурный павильон с секционным диваном) |
| 19 | 93 | MisuraEmme | `misuraemme` | `dressing-systems` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (гардеробная галерея с витринами и банкеткой) |
| 20 | 08 | Molteni&C | `molteni-c` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (гостиная с библиотечной стеной и креслом) |
| 21 | 148 | Paola Lenti | `paola-lenti` | `outdoor-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (плетёные террасные кресла из цветного шнура) |
| 22 | 94 | Pianca | `pianca` | `dressing-systems` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (спальня с реечной деревянной панелью) |
| 23 | 185 | Pierre Frey | `pierre-frey` | `wallpaper-textiles` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (кресло с акцентным жаккардовым текстилем) |
| 24 | 09 | Poliform | `poliform` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (гардеробная Senzafine с центральным островом) |
| 25 | 84 | Poltrona Frau | `poltrona-frau` | `designer-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (кожаное кресло Archibald в библиотеке) |
| 26 | 32 | Porro | `porro` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (система хранения с дымчатым стеклом) |
| 27 | 33 | Riva 1920 | `riva-1920` | `premium-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (обеденный стол из массива дерева) |
| 28 | 76 | Roberto Cavalli Home Interiors | `roberto-cavalli-home` | `ultra-luxury` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (изогнутый диван и бордовое кресло) |
| 29 | 86 | Roche Bobois | `roche-bobois` | `designer-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (низкая модульная группа Mah Jong) |
| 30 | 83 | Rugiano | `rugiano` | `ultra-luxury` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (изогнутый бежевый диван с металлическими деталями) |
| 31 | 81 | Turri | `turri` | `ultra-luxury` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (угловой диван со светлой обивкой и кожей) |
| 32 | 77 | Versace Home | `versace-home` | `ultra-luxury` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (арочный зал с изогнутым диваном и мраморным столом) |
| 33 | 89 | Vitra | `vitra` | `designer-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (Eames Lounge Chair & Ottoman в кабинете) |
| 34 | 90 | Walter Knoll | `walter-knoll` | `designer-furniture` | 4 AVIF / 4 WebP | 4 AVIF / 4 WebP | 3 AVIF / 3 WebP | OK (кабинет с рабочим столом и кожаным креслом) |

---

## 3. Результаты проверок и тестов

### 3.1. Сборка, конвейер изображений и проверка целостности
- `node scripts/optimize-images.mjs`: `192 sources scanned | encoded=0 | skipped(cached)=192 | manifest=193` (все 102 мастера PF имеют полный набор AVIF/WebP).
- Проверка файловой системы и SHA-256: `850 / 850` файлов в `public/img/brands/*/` непустые, `0` дубликатов SHA-256 среди 102 мастеров.
- Проверка `src/data/publishedIndex.js` и всех 34 модулей в `src/data/brands/` и `src/data/brandDetails/`: `34 / 34` имеют `cardImage`, `heroImage`, `heroMobileImage`, `imageStatus: "task004_verified"`.
- `npm run build`: успешно (`vite build` 8.82s + `vite build --ssr` 8.15s + `prerender.mjs`: **1290** статических страниц, **258** `/ar/*` RTL, `sitemap.xml` **1032** URL).

### 3.2. Playwright QA (Chromium 1259 + WebKit 27.2)
- **Все 34 страницы `/brands/<slug>` на Desktop (`1440×900`, DPR=2) и Mobile (`390×844`, DPR=2):**
  - Desktop (`34/34`): загружен **только** `hero-desktop-2560.avif` (`0` запросов `hero-mobile`), `HTTP 200`, `0` ошибок консоли, `0` `pageerror`, `0` ошибок сети, `0` горизонтального overflow.
  - Mobile (`34/34`): загружен **только** `hero-mobile-1200.avif` (`0` запросов `hero-desktop`), `HTTP 200`, `0` ошибок консоли, `0` `pageerror`, `0` ошибок сети, `0` горизонтального overflow.
- **Матрица 8 разрешений** (`320×568`, `375×667`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1440×900`, `1920×1080`) на `/brands`, `/procurement/premium-furniture`, `/brands/minotti`:
  - `0` горизонтального overflow, `0` ошибок консоли, `0` `pageerror`, `0` failed HTTP requests.
  - Выбор Hero по медиа-условию `(max-width: 767px) and (orientation: portrait)` vs `(min-width: 768px), (orientation: landscape)`:
    - `320×568`, `375×667`: `hero-mobile-768.avif`
    - `390×844`, `430×932`: `hero-mobile-1200.avif`
    - `768×1024`: `hero-desktop-1600.avif`
    - `1024×768`, `1440×900`, `1920×1080`: `hero-desktop-2560.avif`
- **Проверка карточек и кадрирования (со скроллом всех lazy-элементов):**
  - `/procurement/premium-furniture`: `34 / 34` карточек с `<img>` загружены (`brokenCount=0`), натуральное соотношение `1200×750` (`1.60`) точно совпадает с контейнером `.brand-card__media` (`aspect-ratio: 16/10` = `1.60`), выбран `card-800.avif`.
  - `/brands`: `196` карточек в каталоге = `39` карточек с `<img>` (34 PF + 5 других категорий) с `broken=0` + `157` карточек `BrandVisualPlate`; поиск `"Vitra"` возвращает `1` карточку.
  - `/brands/minotti`: `3 / 3` соседних карточек загружены (`brokenCount=0`, `card-800.avif`, `natRatio=1.6`, `boxRatio=1.6`).
- **4 языка (`EN`, `RU`, `UA`, `AR` RTL), переходы, 25 категорий и `F5`:**
  - На каждом языке (`/procurement`, `/ru/procurement`, `/ua/procurement`, `/ar/procurement`): при нажатии «Все 25 категорий» отображаются все **25** категорий, клик в `premium-furniture` показывает **34** бренда, клик в `minotti` открывает страницу бренда, перезагрузка (`F5`) сохраняет `HTTP 200`, `lang` (`en`/`ru`/`uk`/`ar`), `dir` (`ltr`/`rtl`), `hero-desktop-2560.avif`, `overflow: false`, `errors: []`.

### 3.3. Наблюдения / ограничения / блокеры
1. **Отсутствие `~/Downloads/Premium Furniture` на диске:** Папка-источник не найдена в `~/Downloads` и `~/.Trash` на момент проверки (по-видимому, удалена или перемещена после коммита `9a8c0f5`). Интеграция и визуальная проверка выполнены по фактическим 102 мастер-файлам и 850 вариантам в `public/img/brands/` (все 34 бренда присутствуют, дубликатов нет).
2. **Поведение WebKit (Safari 27.2) при мобильном Hero:** В WebKit на `390×844` `currentSrc` корректно выбирается как `/img/brands/minotti/hero-mobile-480.avif`, однако спекулятивный HTML-прелоадер WebKit дополнительно запрашивает fallback-атрибут `<img src="/img/brands/minotti/hero-desktop.webp">` (особенность WebKit для `<picture>` + `<img src fetchpriority="high" loading="eager">`). В Chromium запрашивается строго только один нужный вариант Hero. Правки в `PageHero.jsx` не вносились, чтобы сохранить совместимость и `<noscript>` fallback.
3. **Firefox 1589 в кеше Playwright:** В локальном окружении `~/Library/Caches/ms-playwright/firefox-1589` не запустился (`Failed to launch the browser process`), поэтому кросс-браузерная проверка выполнена на **Chromium 1259** и **WebKit 27.2**.

---

## 4. Скриншоты (`.handoff/screenshots/TASK-004-premium-furniture/`)

- `.handoff/screenshots/TASK-004-premium-furniture/brands-catalog-desktop-en.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brands-catalog-mobile-en.png`
- `.handoff/screenshots/TASK-004-premium-furniture/procurement-pf-desktop-en.png`
- `.handoff/screenshots/TASK-004-premium-furniture/procurement-pf-mobile-en.png`
- `.handoff/screenshots/TASK-004-premium-furniture/procurement-pf-desktop-ar-rtl.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brand-minotti-desktop-en.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brand-minotti-mobile-en.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brand-baxter-desktop-en.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brand-baxter-mobile-en.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brand-armani-casa-desktop-ar-rtl.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brand-armani-casa-mobile-ar-rtl.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brand-poliform-desktop-ru.png`
- `.handoff/screenshots/TASK-004-premium-furniture/brand-cassina-mobile-ua.png`
