# TASK-005-google-business-profile — Аудит готовности и пакет запуска Google Business Profile (Дубай)

**Task ID:** `TASK-005-google-business-profile`  
**Ветка исполнения:** `integration/agent-bridge` (без переключения на `main` и без деплоя в production)  
**Дата аудита (UTC):** `2026-12-29T07:42:03Z`  
**Режим:** `readonly_audit` (исходный код, сайт, настройки аккаунтов Google и production не изменялись; профиль в Google не создавался и не публиковался; бюджет `0 AED`, без платежей, рекламы, Bing и IndexNow)

---

## 1. Итоговый вывод

- **Существующий профиль GBP / дубликаты:** **Не найдено (`0`)**. В Google Maps и открытом веб-поиске нет ни одного профиля `THE WALL BUILDING`, `thewallbuilding.com`, `Office 3303, I-Rise Tower` или нового подтверждённого телефона **`+971 58 534 6063`** (включая проверку старой локации в Малаге). Ссылки на существующий профиль нет (`N/A`), дубликаты отсутствуют — создавать нужно **новый** профиль без риска дублирования.
- **Статус доступа к кабинету GBP:** В рамках автоматизированного `readonly_audit` (без интерактивной авторизации в Google-аккаунт и без изменения настроек аккаунтов) прямой вход в `business.google.com` не выполнялся. По зафиксированному в репозитории пред-аудиту ([`GBP_SETUP_BLUEPRINT.md`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/GBP_SETUP_BLUEPRINT.md#L11)) в аккаунте `sazonovprofessional@gmail.com` числятся только 2 сторонних профиля (`ProfiMake.com` в Одессе и `SEZAVI Holiday Home` в Дубае), а карточка `THE WALL BUILDING` отсутствует (`0`).
- **Критическое замечание перед запуском (рассинхрон NAP на сайте):** Хотя владелец подтвердил выделенный номер **`+971 58 534 6063`** для Google Maps, на живом сайте `https://thewallbuilding.com/` и в коде (`src/data/site.js`, `src/components/Seo.jsx`, `src/pages/Contacts.jsx`, `src/data/faq.js`) всё ещё опубликован старый номер **`+971 58 532 0771`**, который по-прежнему активен на сайте автопроката `https://theroyalrental.ae/` (подтверждено живым запросом). Перед или одновременно с подачей GBP необходимо отдельной `implementation`-задачей обновить телефон (и при подтверждении владельца — WhatsApp) на сайте и в `LocalBusiness` JSON-LD.
- **Юридическая форма (`LLC`) и часы работы:** Владелец подтвердил наличие лицензии, постоянную вывеску, приём клиентов в `Office 3303, I-Rise Tower` и готовность к верификации, но **не передавал** конкретную ОПФ (`LLC` / `FZCO` и т. д.) и фактический график работы офиса. В отчёт **не** вписывается `LLC` и **не** утверждаются часы работы как факт до подтверждения владельцем.

---

## 2. Проверка дублей в Google Maps, веб-поиске и статуса профиля

Проверка выполнена в read-only режиме через headless Google Chrome (`1440×900`, `locale: en-US`, `timezoneId: Asia/Dubai`) на `https://www.google.com/maps/search/...` и через `search_web` (`captcha: false` на всех запросах).

| Запрос / Проверка | Инструмент | Результат | Скриншот / Подтверждение |
| :--- | :--- | :--- | :--- |
| `THE WALL BUILDING Dubai` | Google Maps | **0 совпадений** для `THE WALL BUILDING`. Показаны 4 сторонние компании (`The Walls` в Al Quoz, `Dubai Walls Constructions LLC` у NMC Hospital, `STRONG WALLS CONSTRUCTION L.L.C` в Iris Bay, `Lawhat 3D Wall Panels Dubai`). | [`maps-name-dubai.png`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.handoff/screenshots/TASK-005-google-business-profile/maps-name-dubai.png) |
| `Office 3303 I-Rise Tower Barsha Heights Dubai` | Google Maps | **0 совпадений** для `THE WALL BUILDING` и `Office 3303`. Показаны только POI здания `I Rise Tower` (`25.097249, 55.1808635`) и `RICE OFFICES IRT Business Center` (23rd floor). | [`maps-address-3303.png`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.handoff/screenshots/TASK-005-google-business-profile/maps-address-3303.png) |
| `thewallbuilding.com` | Google Maps | **0 совпадений** для домена `thewallbuilding.com`. Google Maps автоматически открыл стороннюю карточку **`The Walls`** (`thewalls.ae`, Warehouse 4 22nd St, Al Quoz, `054 499 6788`). | [`maps-domain.png`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.handoff/screenshots/TASK-005-google-business-profile/maps-domain.png) |
| `+971 58 534 6063` | Google Maps | **0 результатов** (`Google Maps can't find +971 58 534 6063`). Номер чистый для регистрации GBP. | [`maps-phone-new.png`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.handoff/screenshots/TASK-005-google-business-profile/maps-phone-new.png) |
| `058 534 6063` (локальный формат ОАЭ) | Google Maps | **0 результатов** (`Google Maps can't find 058 534 6063`). Дублей в локальном формате нет. | [`maps-phone-new-local.png`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.handoff/screenshots/TASK-005-google-business-profile/maps-phone-new-local.png) |
| `+971 58 532 0771` (старый номер) | Google Maps + `curl` | В Google Maps `0` результатов; однако `curl -sL https://theroyalrental.ae/` подтверждает, что `+971585320771` и `wa.me/971585320771` по-прежнему активны на сайте автопроката **The Royal Rental**. | [`maps-phone-old.png`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.handoff/screenshots/TASK-005-google-business-profile/maps-phone-old.png) |
| Web-поиск дублей (`site:google.com/maps ...`, `+971 58 534 6063`, `Malaga`) | `search_web` | **0** карточек `THE WALL BUILDING` в Дубае или Малаге и **0** публичных упоминаний `+971 58 534 6063` в каталогах и вебе. | Проверено в рамках текущей сессии |

---

## 3. Аудит NAP, кода сайта и живых страниц (`thewallbuilding.com`)

Проверка живых URL (`curl`) и кодовой базы в ветке `integration/agent-bridge`:

1. **Доступность целевых URL для GBP:**
   - `https://thewallbuilding.com/` → `HTTP 200`, `<link rel="canonical" href="https://thewallbuilding.com/"/>`
   - `https://thewallbuilding.com/en/contacts` → `HTTP 200`, `<link rel="canonical" href="https://thewallbuilding.com/en/contacts"/>`
   - `https://thewallbuilding.com/contacts` → `HTTP 200`, `<link rel="canonical" href="https://thewallbuilding.com/en/contacts"/>` (неканоническое зеркало; для ссылки записи лучше использовать канонический `/en/contacts`)
   - `https://thewallbuilding.com/en/estimate` → `HTTP 200`, `<link rel="canonical" href="https://thewallbuilding.com/en/estimate"/>`
2. **Несоответствие телефона на живом сайте и в коде (требует отдельной правки после согласования):**
   - Живая страница [`https://thewallbuilding.com/contacts`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/.handoff/screenshots/TASK-005-google-business-profile/live-contacts-page.png) сейчас выводит `tel:+971585320771` (`+971 58 532 0771`), `wa.me/971585320771` и Schema.org `Organization/GeneralContractor/LocalBusiness` с `"telephone":"+971585320771"`.
   - Затронутые файлы в репозитории (в текущем `readonly_audit` **не редактировались**):
     - [`src/data/site.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/site.js#L22-L42) (`contact.phone`, `contact.whatsappNumber`, `contact.socials`, `contact.hours`)
     - [`src/components/Seo.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/Seo.jsx#L186-L219) (`orgJsonLdNode.telephone`)
     - [`src/pages/Contacts.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Contacts.jsx#L23-L28) (мета-описания с `+971 58 532 0771`)
     - [`src/data/faq.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/faq.js#L450-L467) (ссылки `https://wa.me/971585320771`)
     - [`SEO_AUDIT/GBP_SETUP_BLUEPRINT.md`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/GBP_SETUP_BLUEPRINT.md#L13-L89) (устаревший статус приостановки и ссылка на старый номер)
3. **Адрес и координаты в `Seo.jsx` и `Contacts.jsx`:**
   - Адрес на сайте совпадает с подтверждённым: `Office 3303, I-Rise Tower, Barsha Heights, Dubai, UAE`.
   - Координаты в `Seo.jsx` (`25.09691, 55.18068`) и на Google Maps POI `I Rise Tower` (`25.097249, 55.1808635`) указывают на одно здание; при постановке пина в GBP нужно вручную убедиться, что маркер стоит ровно на **I-Rise Tower**.
4. **Ограничение по ОПФ (`LLC`) и часам работы:**
   - В коде (`src/data/site.js`, `src/components/Seo.jsx`, `src/pages/Legal.jsx`) нет упоминания `LLC` или другой организационно-правовой формы; для GBP используется название `THE WALL BUILDING` (если в реальной Trade License присутствует суффикс, при вводе в GBP необходимо сверить 1:1 с Trade License и вывеской, **не приписывая `LLC` по умолчанию**).
   - На сайте в `src/data/site.js` (`L33-L38`) указаны часы `Mon–Fri, 10:00–20:00 · Sat, 10:00–18:00 · Sun — closed`, но в `orgJsonLdNode` (`Seo.jsx`) поле `openingHoursSpecification` отсутствует, а в задании `TASK-005` фактические часы работы офиса не подтверждены. Поэтому в спецификации GBP ниже поле часов работы оставлено как **требующее подтверждения владельцем перед заполнением**.

---

## 4. Подготовленные данные для Google Business Profile

### 4.1. Основные поля профиля (NAP, категория, UTM)

| Поле GBP | Подготовленное значение | Примечание / Статус проверки |
| :--- | :--- | :--- |
| **Business name** | `THE WALL BUILDING` | Без добавления ключевых слов и без дописывания `LLC`. При создании сверить точное совпадение с Trade License и вывеской на двери `3303`. |
| **Business type** | Физический офис с приёмом клиентов (Storefront) + опционально зоны выезда (Service areas) | Владелец подтвердил приём клиентов в офисе и наличие постоянной вывески. |
| **Primary category** | `Construction company` | Подтверждено заданием; соответствует виду деятельности и `GeneralContractor` в `Seo.jsx`. |
| **Secondary categories** *(опционально, 2–4)* | `Interior designer`, `General contractor`, `Remodeler`, `Kitchen remodeler` | Выбирать только позиции, соответствующие лицензированным видам деятельности и 7 услугам сайта. |
| **Address** | `Office 3303, I-Rise Tower, Barsha Heights, Dubai, United Arab Emirates` | Подтверждено владельцем (`Office 3303, I-Rise Tower, Barsha Heights, Dubai`). Пин поставить точно на здание **I-Rise Tower**. |
| **Service areas** *(дополнительно к офису)* | `Palm Jumeirah`, `Emirates Hills`, `Dubai Hills Estate`, `District One`, `Jumeirah Bay Island`, `Al Barari`, `Dubai`, `Abu Dhabi` | Соответствует [`GBP_SETUP_BLUEPRINT.md`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/SEO_AUDIT/GBP_SETUP_BLUEPRINT.md#L36) и `src/pages/Contacts.jsx`. |
| **Phone number** | **`+971 58 534 6063`** | Единственный подтверждённый публичный номер `THE WALL BUILDING` для Google Maps. Номер `+971 58 532 0771` (`theroyalrental.ae`) **не использовать**. |
| **Website (UTM)** | `https://thewallbuilding.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` | Каноническая главная страница (`HTTP 200`), UTM-метки для разделения трафика Maps и Organic в GA4 (`G-P20XGXD9G3`). |
| **Appointment link (UTM, опционально)** | `https://thewallbuilding.com/en/contacts?utm_source=google&utm_medium=organic&utm_campaign=gbp` | Каноническая EN-страница контактов (`HTTP 200`). |
| **Opening hours** | **Не задавать до подтверждения фактического графика владельцем** | На сайте указано `Mon–Fri, 10:00–20:00 · Sat, 10:00–18:00 · Sun — closed`, но фактический график дубайского офиса в `TASK-005` не подтверждён — без фактических данных не приписывать. |

### 4.2. Описание компании (EN, 604 / 750 символов)

Текст составлен строго по фактическим данным проекта (`src/data/site.js`, `src/data/services.js`, `src/data/serviceSeoContent.js`, `src/pages/Contacts.jsx`, `src/pages/Guarantees.jsx`), без URL, телефонов, спама и неподтверждённой ОПФ (`LLC`):

```text
The Wall Building is a turnkey construction, architectural fit-out, and bespoke interior company based in Barsha Heights, Dubai. Since 2012, our engineering, supervision, and FF&E procurement teams have delivered luxury villas, penthouses, and residences across Dubai, Abu Dhabi, and Europe. Services include project management, full turnkey construction, interior design, MEP engineering systems, technical supervision, custom joinery and furniture, and direct sourcing of European architectural materials, kitchens, lighting, and sanitaryware—covering DM, Trakhees, DDA, and master-developer approvals.
```

- **Длина:** `604` символа (лимит Google Business Profile — `750` символов).

### 4.3. Услуги в GBP (Services)

Сформировано 9 коммерческих услуг на базе 7 направлений [`src/data/services.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/services.js) и [`src/data/serviceSeoContent.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/serviceSeoContent.js):

1. `Turnkey Villa Construction` *(Turnkey construction)*
2. `Luxury Villa Renovation & Remodeling`
3. `Apartment & Penthouse Renovation`
4. `Project Management & Owner's Representative` *(Project management)*
5. `Interior Design & Architectural Fit-Out` *(Interior design)*
6. `MEP Engineering Systems & Smart Home` *(Engineering systems)*
7. `Technical Supervision & Quality Control` *(Technical supervision)*
8. `Custom Furniture & Architectural Joinery` *(Custom furniture)*
9. `Furnishing & FF&E Procurement` *(Furnishing & Procurement)*

### 4.4. Готовые визуальные материалы в репозитории для загрузки после создания профиля

В папке `public/` уже присутствуют локальные файлы (дополнительно нужны только живые фото офиса 3303 с вывеской при публикации):
- **Logo:** `public/android-chrome-512x512.png`
- **Cover:** `public/img/og-thewallbuilding-dubai.jpg`
- **Office / Studio:** `public/img/com-office1.jpg`, `public/img/com-office2.jpg` *(плюс актуальные фото таблички `3303` и вывески `THE WALL BUILDING`)*
- **Dubai Portfolio (Palm Jumeirah Villa):** `public/img/palm-jumeirah-1.jpg` … `public/img/palm-jumeirah-12.jpg`

---

## 5. Следующий шаг создания и подтверждения профиля в Google

> [!IMPORTANT]
> Секреты, сканы лицензии, договоров аренды и персональные документы **не прикладываются** к отчёту и **не добавляются** в Git-репозиторий.

1. **Подготовительный шаг на сайте (отдельная `implementation`-задача перед или одновременно с подачей GBP):**
   - Заменить старый номер автопроката `+971 58 532 0771` на подтверждённый **`+971 58 534 6063`** в `src/data/site.js`, `src/components/Seo.jsx` (`orgJsonLdNode.telephone`), `src/pages/Contacts.jsx` и `src/data/faq.js` (уточнить у владельца, переносится ли также WhatsApp на `971585346063`), согласовать фактические часы работы офиса в Дубае, собрать и задеплоить после одобрения. Это исключит NAP-конфликт при кросс-проверке сайта алгоритмами Google.
2. **Создание карточки в Google Business Profile (владельцем в интерфейсе Google):**
   - Войти в [`https://business.google.com/`](https://business.google.com/) под целевым Google-аккаунтом компании (убедиться, что карточка `THE WALL BUILDING` отсутствует, чтобы не создать дубль).
   - Перейти к созданию нового профиля и ввести:
     - Business name: `THE WALL BUILDING` *(строго как в лицензии и на вывеске, без искусственного добавления `LLC`)*
     - Primary category: `Construction company`
     - Address (Storefront): `Office 3303, I-Rise Tower, Barsha Heights, Dubai, UAE` с проверкой пина на **I-Rise Tower**
     - Phone: **`+971 58 534 6063`**
     - Website: `https://thewallbuilding.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
3. **Прохождение видеоверификации Google (Video Verification) на месте в `Office 3303`:**
   - Снять одним непрерывным видео без склеек:
     1. Улица и фасад/вывеска **I-Rise Tower** в **Barsha Heights** (привязка к геолокации).
     2. Подъём на 33-й этаж, табличка **`3303`** и стационарная несъёмная вывеска **`THE WALL BUILDING`** у входа.
     3. Открытие офиса ключом/СКУД-картой, обзор рабочих мест, экрана с сайтом/чертежами, образцов материалов и оригинала лицензии на столе (для проверки сотрудником Google в процессе видеоверификации — без публикации документов в открытый доступ).
4. **Пост-верификационное заполнение профиля:**
   - После подтверждения профиля добавить согласованные владельцем фактические часы работы, дополнительные категории, 9 услуг из раздела `4.3`, EN-описание (`604` символа), ссылку записи `/en/contacts?utm_source=google&utm_medium=organic&utm_campaign=gbp` и фотогалерею.
   - Зафиксировать полученную публичную ссылку Google Maps / `Place ID` и добавить её в `sameAs` / `hasMap` в `src/components/Seo.jsx` в последующей задаче.

---

## 6. Артефакты и скриншоты

- Отчёт: `.handoff/reports/TASK-005-google-business-profile.md`
- Скриншоты (`.handoff/screenshots/TASK-005-google-business-profile/`):
  - `maps-name-dubai.png`
  - `maps-address-3303.png`
  - `maps-domain.png`
  - `maps-phone-new.png`
  - `maps-phone-new-local.png`
  - `maps-phone-old.png`
  - `live-contacts-page.png`
