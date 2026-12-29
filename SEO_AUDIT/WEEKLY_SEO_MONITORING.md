# БЕСПЛАТНАЯ СИСТЕМА ЕЖЕНЕДЕЛЬНОГО SEO-МОНИТОРИНГА — THE WALL BUILDING

**Бюджет:** `0 AED` (только бесплатные нативные сервисы без платных API и подписок: **Google Search Console**, **Google Analytics 4**, **Google Looker Studio**, **Google Business Profile** + CSV-трекер).  
**Частота снятия среза:** 1 раз в неделю (каждый понедельник в 10:00 GST / Dubai).  
**Базовый шаблон таблицы:** [`WEEKLY_SEO_TRACKER_TEMPLATE.csv`](./WEEKLY_SEO_TRACKER_TEMPLATE.csv) *(можно импортировать напрямую в бесплатный Google Sheets)*.

---

## 1. Источники данных (строго 0 AED)

1. **Google Search Console (`sc-domain:thewallbuilding.com` — уже подтверждён):**
   - Отчёт **«Эффективность → Результаты поиска»**: Клики, Показы, CTR, Средняя позиция.
   - Фильтр **«Страница»** по языковым деревьям:
     - **EN:** сравнение корня `/`, `/en/*` (или исключение `/ua/`, `/ru/`, `/ar/`).
     - **RU:** содержит `/ru/`.
     - **UA:** содержит `/ua/`.
     - **AR:** содержит `/ar/`.
   - Фильтр **«Страница»** по направлениям бизнеса:
     - **Construction / Renovation / Design:** `/services/project-management`, `/services/turnkey-construction`, `/services/supervision`, `/services/interior-design`, `/services/engineering`, а в дальнейшем `/services/villa-*`, `/services/apartment-*`, `/services/owners-representative-*`, `/services/commercial-fit-out-*`.
     - **Furnishing & Procurement:** `/procurement`, `/procurement/*`, `/brands`, `/brands/*`, `/services/procurement`, `/services/furniture`, будущие `/services/*-furnishing-*`.
     - **B2B:** `/b2b-*`, а в GA4 — параметр/событие `b2b_lead` и `lead_source`.
   - Отчёт **«Индексирование → Страницы»**: контроль количества страниц в статусе **«Проиндексировано»**, динамика причин исключений (*Soft 404*, *Страница с переадресацией*, *Обнаружена, не проиндексирована*).

2. **Google Analytics 4 (ресурс `THE WALL BUILDING`, `Account ID: 422065981`, `Stream ID: 16641935679`):**
   - **Источники и органический трафик:** `Отчёты → Источники трафика → Привлечение трафика` с фильтром **`Session default channel group = Organic Search`**.
   - **Конверсии и микроконверсии по событиям (с учётом параметров `lead_source`, `utm_source`, `page_lang`, `property_type`):**
     - `generate_lead` — **единственное ключевое событие для подтверждённой отправки формы** (исключает дубли).
     - `whatsapp_click`, `phone_click`, `email_click`, `telegram_click` — прямые клики в каналы связи с параметром `surface` / `lead_source`.
     - `calculator_start`, `calculator_complete` — вовлечённость и расчёты сметы (тип объекта, отделка, сумма USD).
     - `specification_upload` — загрузка файлов спецификаций (формат, категория, бренд, `lead_source`).
     - Разрез сегментов лидов по `b2b_lead` и `procurement_lead` / `form_id`.

3. **Google Business Profile (после подтверждения и верификации карточки):**
   - Еженедельный срез Insights: просмотры в Google Поиске и Google Картах, переходы на сайт с `?utm_campaign=gbp`, клики звонка и построения маршрута, новые отзывы.

---

## 2. Еженедельный регламент (20 минут в неделю)

| Шаг | Где смотреть | Что фиксируется в `WEEKLY_SEO_TRACKER_TEMPLATE.csv` | Порог тревоги (Trigger) |
| :---: | :--- | :--- | :--- |
| 1 | **GSC → Результаты поиска (за 7 дней vs пред. 7 дней)** | `Organic_Clicks_GSC`, `Impressions_GSC`, `CTR_Pct`, `Avg_Position_GSC` (итого + 4 языка `EN/RU/UA/AR`) | Падение показов >20% или резкое проседание CTR при росте позиций |
| 2 | **GSC → Запросы (`Queries`)** | Топ-10 ключевых запросов недели + динамика позиций по направлениям P0/P1 | Выпадение брендового запроса или рост нецелевого испанского кеша |
| 3 | **GSC → Индексирование → Страницы** | `Indexed_Pages_GSC` (целевая траектория до 1 032 URL) | Появление `Soft 404`, рост `Отсканирована — не индексируется` по категориям/брендам |
| 4 | **GA4 → Источники трафика (`Organic Search`)** | `GA4_Organic_Sessions` по языкам (`page_lang` / путь) и посадочным (`Landing page`) | Нулевой или аномальный обрыв органических сессий |
| 5 | **GA4 → События (фильтр `Organic Search` и Все каналы)** | `generate_lead`, `whatsapp_click`, `phone_click`, `email_click`, `telegram_click`, `calculator_complete`, `specification_upload` | Расхождение числа заявок в GA4 vs Telegram >10% или 0 событий более 48 часов |
| 6 | **Разбивка по направлениям** | `Construction_Renovation_Leads`, `Furnishing_Procurement_Leads`, `B2B_Leads` | Перекос конверсии или падение конверсии на конкретном типе посадочных |

---

## 3. Бесплатный дашборд в Looker Studio (рекомендуется сразу после поступления данных за 3–7 дней)

1. Откройте [Looker Studio](https://lookerstudio.google.com/) под тем же Google-аккаунтом (`0 AED`).
2. Создайте пустой отчёт и подключите **2 стандартных бесплатных коннектора Google**:
   - **Search Console → URL Impression + Site Impression** для `sc-domain:thewallbuilding.com`.
   - **Google Analytics 4** для ресурса **`THE WALL BUILDING`**.
3. Добавьте 4 листа:
   - **Лист 1 — Executive Summary:** Clicks, Impressions, CTR, Позиция, Органические сеансы, `generate_lead`, Прямые клики (`WhatsApp / Phone / Email / Telegram`).
   - **Лист 2 — 4 Языка (EN / RU / UA / AR):** Сводные графики по URL-веткам `/`, `/ru/`, `/ua/`, `/ar/`.
   - **Лист 3 — Направления бизнеса & Procurement/Furnishing:** Фильтр по `/services/*`, `/procurement/*`, `/brands/*`, `lead_source`.
   - **Лист 4 — Воронка Калькулятора и Спецификаций:** `calculator_start` → `calculator_complete` → `specification_upload` → `generate_lead`.
