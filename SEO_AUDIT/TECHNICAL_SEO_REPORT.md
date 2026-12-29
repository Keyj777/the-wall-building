# Технический SEO-аудит сайта THE WALL BUILDING

**Проверяемый ресурс:** `https://thewallbuilding.com/`  
**Локальный репозиторий:** `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building` (ветка `main` `c52fbcf`)  
**Дата аудита:** 2026-12-28  
**Режим проверки:** Read-Only (без модификации исходного кода, БД и серверных настроек Nginx).

---

## 1. Инвентаризация архитектуры URL и страниц (1 290 HTML / 1 032 в Sitemap)

Сайт построен на `Vite + React 18 + react-helmet-async` со статическим пререндерингом через Node SSR (`scripts/prerender.mjs`). При сборке генерируются **1 290** статических HTML-файлов (по **258** уникальных маршрутов на `5` вариантов URL-пространства: 4 языковых префикса `ua`, `ru`, `en`, `ar` + legacy-версии без префикса).

| Группа / Шаблон | Уникальных маршрутов (на язык) | Индексируемых в `sitemap.xml` (4 языка) | Служебных `noindex` (без префикса + `/en/`) | Всего HTML в `dist/` | Средний объём текста (`<main>`, слов) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Главная (`/`, `/ua/`, `/ru/`, `/ar/`) | 1 | 4 | 1 (`/en/`) | 5 | 1 391 (1 301–1 480) |
| О компании (`/about`) | 1 | 4 | 1 | 5 | 379 (354–413) |
| Хаб услуг (`/services`) | 1 | 4 | 1 | 5 | 820 (766–890) |
| Страницы услуг (`/services/:slug`) | 7 | 28 | 7 | 35 | **311 (209–440)** *(без `/procurement`: 209–440; `/services/procurement`: 364)* |
| Хаб проектов (`/projects`) | 1 | 4 | 1 | 5 | **140 (129–159)** |
| Кейсы проектов (`/projects/:slug`) | 11 | 44 | 11 | 55 | **180 (158–232)** |
| Команда (`/team`) | 1 | 4 | 1 | 5 | **182 (165–203)** |
| Журнал (`/journal`) | 1 | 4 | 1 | 5 | 214 (196–238) |
| Статьи журнала (`/journal/:slug`) | 6 | 24 | 6 | 30 | **157 (134–197)** |
| Хаб «Комплектация» (`/procurement`) | 1 | 4 | 1 | 5 | 1 929–3 740 *(с учётом списков брендов)* |
| Категории комплектации (`/procurement/:slug`) | 25 | 100 | 25 | 125 | **349 (196–693)** |
| Каталог брендов (`/brands`) | 1 | 4 | 1 | 5 | 9 137 (8 886–9 342) *(196 карточек сразу в DOM)* |
| Страницы брендов (`/brands/:slug`) | 196 | 784 | 196 | 980 | 1 285 (1 100–1 618) |
| Калькулятор стоимости (`/estimate`) | 1 | 4 | 1 | 5 | **104 (99–111)** |
| Гарантии (`/guarantees`) | 1 | 4 | 1 | 5 | **121 (109–140)** |
| Контакты (`/contacts`) | 1 | 4 | 1 | 5 | **118 (114–129)** |
| Правовые (`/privacy`, `/cookies`) | 2 | 8 | 2 | 10 | 87–107 |
| **Итого** | **258** | **1 032** | **258** | **1 290** | — |

---

## 2. Индексация, рендеринг для Googlebot и доступность

### 2.1. Подтверждённая индексация vs Индексируемый фонд
- **Индексируемый фонд сайта:** **1 032** канонических URL (каждый отдан статически, присутствует в `sitemap.xml`, возвращает `HTTP 200`, не содержит `noindex`).
- **Фактически проиндексировано по публичному поиску `site:thewallbuilding.com` (на 28.12.2026):** в открытых результатах Google отображаются только **~6 устаревших сниппетов** со старым испанским позиционированием (*«Based in Málaga, Spain (C. Marqués de Larios, 9)»*). Запросы `site:thewallbuilding.com/procurement`, `site:thewallbuilding.com/brands`, `site:thewallbuilding.com/ua/`, `site:thewallbuilding.com/ru/`, `site:thewallbuilding.com/ar/` **не возвращают ни одного проиндексированного документа (`0`)**.
- **Верификация Google Search Console:** DNS `TXT`-запись отсутствует (`dig +short TXT thewallbuilding.com` — пусто), метатег `google-site-verification` в `index.html` и HTML-файл подтверждения в `public/` отсутствуют. Точные отчёты GSC (*Pages / Crawl stats / Impressions*) на этапе аудита недоступны из-за отсутствия доступа к кабинету GSC.

### 2.2. Проверка JavaScript Rendering (HTML без JS vs DOM)
Проверка ответа сервера с `User-Agent: Googlebot/2.1` подтвердила, что **пререндеринг работает корректно на всех канонических маршрутах** — Googlebot сразу получает готовый HTML-документ без ожидания JS-гидрации:
- `https://thewallbuilding.com/` — `111 238 B`, `H1` присутствует.
- `https://thewallbuilding.com/ru/brands/minotti` — `125 507 B`, `1 250` слов в `<main>`.
- `https://thewallbuilding.com/en/procurement/premium-furniture` — `107 053 B`, `692` слова в `<main>`.
- `https://thewallbuilding.com/en/services/project-management` — `60 763 B`, `250` слов в `<main>`.
- `https://thewallbuilding.com/ar/` — `112 232 B`, `1 480` слов, `dir="rtl"`, `lang="ar"`.

---

## 3. Критические и высокие технические дефекты (подтверждено краулингом и инструментами)

### 3.1. Soft 404 на всех несуществующих URL [КРИТИЧЕСКИЙ]
В `/etc/nginx/conf.d/thewallbuilding.com.conf` директива маршрутизации настроена как:
```nginx
location / {
    try_files $uri $uri/index.html /index.html;
}
```
В результате **любой несуществующий или удалённый URL возвращает `HTTP 200 OK` с полным HTML главной страницы** (`111 238 B`, `<title>The Wall Building — Turnkey Villa Construction...</title>`, `<link rel="canonical" href="https://thewallbuilding.com/">`):
- `GET https://thewallbuilding.com/nonexistent-test-page-seo-audit` -> `HTTP 200` (ожидалось `404`).
- `GET https://thewallbuilding.com/en/brands/nonexistent-brand-slug-test` -> `HTTP 200` (ожидалось `404`).
- `GET https://thewallbuilding.com/ua/services/nonexistent-service-test` -> `HTTP 200` (ожидалось `404`).

**Последствие:** Google классифицирует такие URL как Soft 404, расходует crawl budget на 404-мусор и старые испанские URL, а пользователи не видят страницу ошибки без выполнения JS.

### 3.2. Потеря краулингового бюджета на 258 `noindex` URL и дубли со слэшем (`/`) [ВЫСОКИЙ]
1. Все **257** старых URL без языкового префикса (`/about`, `/services/...`, `/procurement`, `/brands/...`) и дубль `/en/` и `/en` отдают **`HTTP 200 OK`** с `<meta name="robots" content="noindex, follow">` вместо чистого `301 Moved Permanently` на канонический `/en/...` (или `/` для `/en/`).
2. URL со слэшем на конце и без слэша на внутренних страницах (`/ua/about/` и `/ua/about`) одинаково возвращают **`HTTP 200 OK`** (`54 766 B`) вместо `301`-нормализации к бесслэшевому виду (`canonical` указывает версию без слэша).

### 3.3. Катастрофический Desktop CLS (`0.391–0.406`) и задержка Mobile LCP на `/procurement` [КРИТИЧЕСКИЙ]
Замеры реального `qa:performance` (Lighthouse по живому домену):

| URL | Профиль (прогоны) | Perf | A11y | BP | SEO | LCP (медиана) | CLS (медиана) | TBT (медиана) | Статус |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `/` | Mobile (3×) | **97** (95–98) | 100 | 100 | 100 | **1 293 ms** | **0.0052** | 30 ms | PASS |
| `/` | Desktop (3×) | **97** (96–97) | 100 | 100 | 100 | **871 ms** | **0.0002** | 0 ms | PASS |
| `/procurement` (`noindex`) | Mobile (3×) | 96 (94–96) | 100 | 100 | 69 | **2 533 ms** | 0.0003 | 118 ms | FAIL |
| `/procurement` (`noindex`) | Desktop (3×) | **79** (79–80) | 100 | 100 | 69 | 530 ms | **0.4064** | 0 ms | FAIL |
| `/en/procurement` | Mobile (1×) | 94 | 100 | 100 | 100 | **2 509 ms** | 0.0003 | 110 ms | FAIL |
| `/en/procurement` | Desktop (1×) | **80** | 100 | 100 | 100 | — | **0.3912** | 0 ms | FAIL |
| `/en/brands/minotti` | Mobile (1×) | **88** | 100 | 100 | 100 | **2 805 ms** | 0.0003 | **299 ms** | FAIL |
| `/en/brands/minotti` | Desktop (1×) | **98** | 100 | 100 | 100 | — | — | — | PASS (Mobile FAIL) |

**Подтверждённая причина `CLS = 0.3667..0.4064` (Playwright PerformanceObserver):**  
В [`scripts/prerender.mjs`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/scripts/prerender.mjs#L37) вариант критического CSS `procurement` подключает только `procurement-hero`, но **не включает `_procurement.scss`**. В первые ~950 мс до загрузки отложенного `assets/index-*.css` сетка `.procurement-cats__grid` не стилизована и карточки сложены вертикально, затем резко перестраиваются в 3 колонки на `t = 950 ms`, давая единичный скачок `0.3667` на `LI.procurement-cats__item` и `DIV.container`.  
На `/en/brands/minotti` мобильный LCP (`2 805 ms`) и `TBT` (`299 ms`) ухудшаются обязательным прелоудером (`1 000 ms`) + размером общего бандла `brands-Dfx-PclW.js` (**`621.44 kB`** нежатый / `225.23 kB` gzip) и `index-C_PF53_b.js` (`434.01 kB`).

*Примечание по Field CWV (CrUX / INP): реальные полевые метрики `INP` и `LCP` отсутствуют до накопления достаточного трафика и подключения GSC / GA4.*

### 3.4. Пустой анкорный текст ссылки (`"→"`) на 756 страницах брендов + ошибки Axe WCAG [КРИТИЧЕСКИЙ]
- На **189 × 4 = 756** страницах брендов (все, кроме 7 пилотных) в блоке `.brand-cta-strip__links` ([BrandDetail.jsx](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/BrandDetail.jsx#L199)) выводится `{brand.categoryLabel} <span aria-hidden="true">→</span>`. Поскольку в `src/data/procurementBrandsIndex.js` и `src/data/brandDetails/*.js` поле `categoryLabel` пропущено, ссылка на родительскую категорию рендерится в виде пустого `<a href=".../procurement/..."> →</a>`.
- `qa:accessibility` на `https://thewallbuilding.com/en/brands/molteni-c` зафиксировал **FAIL (`6` нарушений)**, включая серьёзное правило **`axe link-name` (serious)** на обоих разрешениях + 2 ошибки разметки скрытых полей (`input[name=company]` honeypot и `input[name=phone]` в `SpecificationForm`). Для сравнения: на главной `/` `qa:accessibility` = `PASS (0 нарушений)`.

### 3.5. Метатеги Title и Description, H1–H6, Open Graph и ALT-теги (по всем 1 032 URL)
- **Дубли в `sitemap.xml`:** `0` дублей Title, `0` дублей Description, `0` дублей `<h1>`.
- **Количество `<h1>` и иерархия:** на всех `1 032` страницах ровно один `<h1>` и `0` пропусков уровней заголовков (`h1 -> h2 -> h3`). В `HomeHero.jsx` склейка двух `<span>` без пробела внутри `<h1>` даёт текстовым парсерам `"Planning, managementand supervision"` без пробела.
- **Переразмеренные `<title>` (> 65 символов):** зафиксированы на **864 из 1 032 страниц (83.7%)**:
  - `brand-detail`: **759 / 784** страниц (до `92` символов, например `/ar/brands/abb`).
  - `procurement-category`: **92 / 100** страниц (до `95` символов).
  - `journal-post`: **6 / 24**, `home`: **3 / 4** (UA, RU, AR — `>65` символов), `brands-catalog`: **3 / 4**, `procurement-hub`: **1 / 4**.
- **Короткие `<title>` (< 30 символов):** **13** страниц.
- **Метаописания (`description`):** **183** длиннее `165` символов (обрезаются сниппетом), **51** короче `70` символов (например, `/estimate`, `/guarantees`).
- **Open Graph & Twitter Cards:** `0` пропусков `og:image` across 1 032 URLs (`1200×630` `og-thewallbuilding-dubai.jpg`), на `/journal/:slug` корректно задаётся обложка статьи, на всех прочих — корректные `og:locale`, `og:url`, `twitter:card`.
- **ALT-атрибуты изображений:** среди `1 032` страниц обнаружено `5 096` `<img>` с заполненным `alt` и **`2 236` `<img>` с пустым `alt=""`**. Значимая доля `alt=""` — декоративные логотипы в Header/Footer и фоновые `PageHero`, но также `alt=""` стоит у **всех 25 карточек категорий** на `/procurement` (`src/pages/Procurement.jsx`, строка `452`) и на 189 карточках брендов, где отсутствуют фото-превью.

### 3.6. Внутренняя перелинковка и сиротские страницы (Orphan Pages)
- **Orphan Pages среди 1 032 URL `sitemap.xml`:** **`0`** (на каждую страницу есть хотя бы 1 входящая HTML-ссылка в пререндере).
- **Слабо связанные кластеры (`1–3` входящие ссылки):**
  - `journal-post` (24 статьи): ровно **2** входящие ссылки на статью (только из `/journal` и языкового соседа / карточки) — статьи **не вплетены в релевантные страницы услуг, брендов и проектов**.
  - `project-detail`: часть кейсов имеет всего **1** входящую ссылку.
  - `brand-detail`: от **3** до `19` входящих ссылок; однако обратная ссылка со **756** страниц брендов на категорию `/procurement/:cat` передаёт пустой анкор (`→`).

### 3.7. Structured Data (JSON-LD)
- Все JSON-LD блоки на **1 032** страницах синтаксически валидны (`0` ошибок парсинга).
- Распределение типов в пререндере: `BreadcrumbList` (1 028), `Service` (812), `FAQPage` (792), `WebPage` (784), `CollectionPage` (108), `ItemList` (108), `Article` (24), `Organization + GeneralContractor + LocalBusiness` (8: на 4 языках `/` + 4 языках `/contacts`).
- **Недочёты схемы:**
  - На страницах `/services`, `/projects/:slug`, `/about`, `/team`, `/guarantees`, `/estimate` **нет специфичных JSON-LD схем** (кроме `BreadcrumbList` и `FAQPage` на `/services`), в частности отсутствует `Service` для `/services`, `CreativeWork`/`Place` для проектов.
  - В `orgJsonLdNode` ([Seo.jsx](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/Seo.jsx#L179-L212)) отсутствуют `openingHoursSpecification`, `priceRange`, `legalName`, `logo` на корпоративный сайт и реальные соцсети Дубая (`sameAs` содержит только Telegram `https://t.me/The_Wall_Building`).

### 3.8. HTTPS, безопасность, кэш, CDN и `robots.txt`
- **HTTPS & редиректы:** единый `301`-редирект с `http://`, `www.thewallbuilding.com` и `http://www.thewallbuilding.com` на `https://thewallbuilding.com`. HSTS (`max-age=31536000; includeSubDomains`), `gzip` и `gzip_static` (`1 373` `.gz`-файла), security headers (`CSP`, `X-Frame-Options: SAMEORIGIN`, `nosniff`, `Referrer-Policy`) настроены и прошли `qa:headers` (`PASS`, `0` ошибок).
- **Узкое место глобального TTFB:** сайт работает напрямую с одного origin-сервера без Cloudflare/edge CDN. Для международных пользователей (Европа/ОАЭ) при отдале от ДЦ сервера TTFB выше оптимального (`158–811 ms` по предыдущим замерам).
- **`robots.txt`:** чистый, содержит `Allow: /` и корректный `Sitemap: https://thewallbuilding.com/sitemap.xml`. Из-за отсутствия `Disallow` для служебных параметров/дублей и Soft 404 в Nginx краулер может индексировать случайные URL-параметры или битые внешние ссылки на сайт, если они отдают `200 OK`.

### 3.9. Несоответствие позиционирования контента текущему рынку Дубая
- **Страница `/guarantees`** ([Guarantees.jsx](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Guarantees.jsx#L56-L60)): в блоке сертификатов на `UA / RU / EN` указано **`ДБН — відповідність нормам` / `DBN — code compliance` / `ДБН — соответствие нормам`** (украинские строительные нормы) вместо нормативной базы Дубая (**Dubai Municipality, Trakhees, DDA, Emaar ECM / Nakheel NOC, UAE Civil Defence**).
- **Портфолио `/projects`:** из **11** кейсов только **1** в Дубае (`Palm Jumeirah`), остальные **10** — в Испании (`Málaga`, `Marbella`, `Madrid`, `Barcelona`, `Valencia`, `Seville`).
- **Нет выделенной B2B-страницы:** застройщики, девелоперы, отели/serviced apartments, коммерческий Fit-Out и OS&E не имеют выделенных коммерческих посадочных страниц.
