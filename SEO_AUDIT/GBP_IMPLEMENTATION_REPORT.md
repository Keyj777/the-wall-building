# TASK-006 — GOOGLE BUSINESS PROFILE IMPLEMENTATION REPORT

**Проект:** `THE WALL BUILDING` (`https://thewallbuilding.com/`)  
**Дата (GST / UTC):** `2026-12-29` (`2026-12-29T11:22Z` / `15:22 +04`)  
**Коммит кода с обновлением телефона:** `ccd4650` (`main` и `integration/agent-bridge`)  
**Бюджет:** `0 AED` *(без рекламы, платных подписок, Bing и IndexNow; фиктивные отзывы и неподтверждённые данные не использовались)*

---

## 1. Обновление выделенного телефона `+971 58 534 6063` на сайте (9 языков)

### 1.1. Внесённые изменения (`12` файлов, коммит `ccd4650`)
Телефон заменён со старого общего номера (`+971 58 532 0771`) на подтверждённый выделенный номер **THE WALL BUILDING** — **`+971 58 534 6063`**:
- [`src/data/site.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/data/site.js#L24): `contact.phone: '+971 58 534 6063'` *(обновляет видимый телефон и `tel:+971585346063` в `Header.jsx`, `Footer.jsx`, `Contacts.jsx`, `Brands.jsx`, `BrandDetail.jsx` на всех 9 языках)*.
- [`src/components/Seo.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/components/Seo.jsx#L218): `orgJsonLdNode.telephone: '+971585346063'` *(Schema.org `Organization`, `GeneralContractor`, `LocalBusiness`)*
- [`src/pages/Contacts.jsx`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/pages/Contacts.jsx#L18) и все 9 локализаций [`src/locales/ui/{en,ru,uk,ar,de,fr,nl,zh,tr}.js`](file:///Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building/src/locales/ui/en.js#L338): обновлено `<meta name="description">` страницы контактов (`+971 58 534 6063` для LTR и `+971585346063` для `ar`).

### 1.2. Проверка WhatsApp на новом номере (п. 3 — важное предупреждение)
- Перед изменением ссылок `wa.me` проверены `https://web.whatsapp.com/` и `https://wa.me/971585346063` (`https://api.whatsapp.com/send/?phone=971585346063`) в Google Chrome:
  - На номере **`+971 58 534 6063`** **активен WhatsApp**, **но** публично отображается профиль **`ANIM`** с портретным фото, не совпадающим с фото руководителя (`team-ceo.jpg`) и брендом `THE WALL BUILDING`.
  - В соответствии с п. 3 (`Проверить наличие WhatsApp на новом номере перед изменением соответствующих ссылок`) ссылки `wa.me` в `site.js` (`whatsappNumber`, `socials`), `src/data/faq.js` и `src/locales/core/*.js` **намеренно не переключались** на `ANIM` до вашего подтверждения / переоформления WhatsApp Business на `THE WALL BUILDING`.

### 1.3. Изоляция The Royal Rental (п. 4)
- Сайт `https://theroyalrental.ae/` и его конфигурация/контакты (`+971 58 532 0771`) не изменялись.

---

## 2. Проверка всех 9 языковых версий (Local & Live Production)

Сквозная проверка в Playwright Chromium (`38` прогонов: главные и `/contacts` во всех 9 языках `EN, RU, UA, AR RTL, DE, FR, NL, ZH, TR` на `1440×900` и `390×844` + `/en/brands/minotti` и `/de/brands/minotti`):
- **Локальная сборка (`dist-snapshot`):** **`38 / 38` PASS**, `0` ошибок (`failureCount: 0`), `0` горизонтального скролла, `0` консольных/HTTP ошибок.
- **Живой сайт (`https://thewallbuilding.com/`):** **`38 / 38` PASS**, `0` ошибок (`failureCount: 0`), `HTTP 200` на всех маршрутах (`/`, `/ru/`, `/ua/`, `/ar/`, `/de/`, `/fr/`, `/nl/`, `/zh/`, `/tr/` и `/contacts` + `sitemap.xml` + `robots.txt`).
- **Скан `dist/` (`grep`):** `0` остаточных `532 0771` в `tel:`, метаданных и Schema.org `telephone` на всех 2 580 страницах.

---

## 3. Создание и подготовка Google Business Profile (п. 5–11)

Профиль создан в аккаунте **`sazonovprofessional@gmail.com`** в статусе черновика до верификации (**`ПРОФИЛЬ НЕ ВИДЕН ДРУГИМ ПОЛЬЗОВАТЕЛЯМ`**, дублей не создано — ранее в аккаунте числились только `ProfiMake.com` и `SEZAVI Holiday Home`).

- **ID профиля (GBP):** `17898225898903962246` · **Location ID (`lid`):** `9636250674875294198`
- **Название:** `THE WALL BUILDING` *(без неподтверждённого суффикса `LLC`)*
- **Основная категория:** `Строительная компания` (`Construction company`)
- **Дополнительные категории (`3`):** `Дизайнер интерьера` (`Interior designer`), `Генеральный подрядчик` (`General contractor`), `Ремонт и переоборудование помещений` (`Remodeler`)
- **Адрес (Storefront):** `Office 3303, I-Rise Tower, Barsha Heights - Dubai` *(+ зоны обслуживания: Dubai, Abu Dhabi, Palm Jumeirah, Emirates Hills; `Dubai Hills Estate` в автокомплите Google не представлен)*
- **Телефон:** `+971 58 534 6063` (`058 534 6063`)
- **Сайт (UTM):** `https://thewallbuilding.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- **Описание EN (`604 / 750` симв.):** сохранено без URL/телефонов/спама.
- **Услуги (`9`):** сохранены под `Строительная компания`.
- **Часы работы:** не задавались (`Открыто без указания часов работы`) во избежание неподтверждённых сведений.
- **Ссылка на запись (Appointment link):** соответствующее поле в редакторе этого профиля Google не отображается.

### Что остановлено / требует действий владельца
1. **Верификация аккаунта / видеоверификация (остановка согласно инструкции):**
   - На шаге верификации Google предложил единственный способ — **видеоверификация компании (`Отправить видео компании`)**.
   - Выбрано `"Подтвердить позже"`, профиль сохранён на шаге **`Подтвердить данные`** (верификация не запускалась).
   - **Перед нажатием `"Подтвердить данные"` владельцу необходимо:**
     1. Сверить буквальное совпадение названия `THE WALL BUILDING` в вашей **Trade License** и на **постоянной вывеске** у двери `Office 3303` (при наличии `LLC` или иной ОПФ в лицензии — поправить название в профиле до видеосъёмки; при отсутствии постоянной вывески/приёма клиентов в офисе — перевести профиль в Service Area Business со скрытым адресом).
     2. Снять непрерывное видео для Google (улица/фасад `I-Rise Tower` → табличка `3303` + вывеска `THE WALL BUILDING` → открытие двери ключом/СКУД → рабочие места, сайт/чертежи и оригинал Trade License на столе).
2. **Логотип и фотографии (`0 / 7` загружено в этой сессии):**
   - Подготовленные файлы (`public/android-chrome-512x512.png`, `public/img/og-thewallbuilding-dubai.jpg`, реальные фото завершённых проектов `int-1.jpg`, `int-2.jpg`, `int-6.jpg`, `office-principal.jpg`, `hero-wide.jpg`) не были загружены в GBP, так как пользователь отклонил запрос браузера на доступ к загрузке файлов на `https://business.google.com`. Их можно загрузить вручную в разделе **Фотографии** профиля.
3. **Прямая ссылка для сбора отзывов (п. 11):**
   - Заблокирована Google до прохождения верификации (`"Пройдите процедуру подтверждения, чтобы общаться с клиентами"`). После прохождения видеоверификации откройте карточку → `Посмотреть отзывы` / `Попросить оставить отзыв` и скопируйте прямую ссылку `g.page/r/.../review`.
4. **WhatsApp на `+971 58 534 6063` (п. 3):**
   - Подтвердить статус профиля WhatsApp `ANIM` на номере `+971 58 534 6063` и при оформлении WhatsApp Business `The Wall Building` переключить `whatsappNumber` и `wa.me` ссылки на `971585346063`.
