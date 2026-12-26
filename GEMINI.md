# The Wall Building — инструкция по управлению и обновлению сайта

Этот файл нужен и вам (как шпаргалка простыми словами), и **Antigravity** (чтобы при любом вашем запросе помощник знал, где что лежит и как правильно обновить живой сайт).

---

## Где что находится

- **Папка проекта на этом компьютере:** `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building`
- **Ваш GitHub-репозиторий:** `https://github.com/Keyj777/the-wall-building` (ветка `main`)
- **Живой сайт:** `https://thewallbuilding.com`
- **Сервер (Hostiq KVM VPS):** `31.131.24.253` (`hqua0422885.online-vm.com`)
- **Домен и DNS:** находятся в вашем аккаунте **Hostiq** (NS: `ns1.openprovider.nl`, `ns2.openprovider.be`, `ns3.openprovider.eu`, A-записи `@` и `www` → `31.131.24.253`)
- **Telegram-бот для заявок:** `@thewallbuilding_leads_bot`

---

## Какие файлы за что отвечают (для правок)

- `src/data/site.js` — контакты (телефон, email, адрес, график работы, ссылки на соцсети), цифры статистики, тексты первого экрана.
- `src/i18n.js` — все общие тексты интерфейса и переводы на 3 языка (`uk`, `en`, `ru`), меню, подписи кнопок и формы.
- `src/data/` — остальные разделы сайта:
  - `services.js` — услуги
  - `projects.js` — портфолио проектов
  - `team.js` — команда
  - `faq.js` — частые вопросы
  - `journal.js` — статьи / журнал
  - `testimonials.js` — отзывы
- `src/components/Seo.jsx` и `index.html` — заголовки страниц (title/description), Open Graph, canonical и JSON-LD (также проверьте `public/robots.txt` и `public/sitemap.xml` — сейчас там от шаблона указаны старые домены `kasper.ua` / `forma.ua`, при желании попросите Antigravity заменить их на `https://thewallbuilding.com`).
- `public/img/` — фотографии сайта (если добавляете новые фото, после этого нужно прогнать `node scripts/optimize-images.mjs`).
- `src/components/ContactForm.jsx` — форма обратной связи (отправляет POST-запрос на `/api/telegram`).
- `api/telegram.js` и `server/telegram-server.mjs` — серверный обработчик заявок в Telegram.
- `.env.production` — содержит несекретную настройку `VITE_FORM_ENDPOINT=/api/telegram`, чтобы адрес формы всегда попадал в сборку.

---

## Как вносить правки через Antigravity (для владельца)

1. Откройте в Antigravity папку проекта `/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building`.
2. Напишите обычным языком, что нужно изменить — например:
   - *«Поменяй номер телефона на сайте на +34 ... и обнови живой сайт»*
   - *«Замени в SEO старый домен kasper.ua и forma.ua на thewallbuilding.com и обнови сайт»*
   - *«Добавь новый проект в портфолио и выложи на сервер»*
3. После проверки попросите Antigravity **сохранить изменения в GitHub и выложить обновление на сервер Hostiq**.

---

## Инструкция для Antigravity: как собирать и выкладывать обновления

При любом изменении кода выполняйте все шаги по порядку:

1. **Проверить сборку локально** (убедитесь, что `.env.production` на месте и `VITE_FORM_ENDPOINT=/api/telegram` попал в `dist/assets/`):
   ```bash
   npm run build
   ```
2. **Сохранить и отправить изменения в GitHub (`Keyj777/the-wall-building`):**
   ```bash
   git status
   git add <изменённые_файлы>
   git commit -m "описание изменений"
   git push origin main
   ```
3. **Выложить собранный сайт на сервер Hostiq (`31.131.24.253`):**
   ```bash
   rsync -az --delete dist/ root@31.131.24.253:/var/www/thewallbuilding.com/dist/
   ```
4. **Только если менялась серверная часть формы (`api/telegram.js` или `server/telegram-server.mjs`):**
   ```bash
   rsync -az api server package.json root@31.131.24.253:/var/www/thewallbuilding.com/app/
   ssh root@31.131.24.253 "chown -R root:root /var/www/thewallbuilding.com && chmod -R u+rwX,go+rX,go-w /var/www/thewallbuilding.com && systemctl restart thewallbuilding-api.service"
   ```
5. **Проверить живой сайт после обновления:**
   - Главная страница и маршруты (например `/`, `/contacts`) отвечают `200 OK` по HTTPS (`https://thewallbuilding.com`).
   - Служба формы работает (`curl http://127.0.0.1:3015/health` на VPS возвращает `{"ok":true}`).

---

## Важные правила безопасности (для Antigravity)

- **Никогда не добавляйте токены и пароли в GitHub.** Секретные ключи бота (`TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`) хранятся **только на сервере** в файле `/etc/thewallbuilding/telegram.env` (`chmod 600`), который подключает сервис `thewallbuilding-api.service` (`127.0.0.1:3015`).
- **Не трогайте другие проекты на VPS:** на сервере `31.131.24.253` работают и другие сайты. Редактируйте только `/var/www/thewallbuilding.com`, `/etc/thewallbuilding/telegram.env`, `/etc/systemd/system/thewallbuilding-api.service` и `/etc/nginx/conf.d/thewallbuilding.com.conf`.
- **SSL-сертификат** выпущен через Certbot (`/etc/letsencrypt/live/thewallbuilding.com/`) и продлевается автоматически.
