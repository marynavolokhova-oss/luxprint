# LuxPrint — Сайт студії друку та вишивки

Багатосторінковий сайт під сервісну рекламу. Кожна сторінка — окремий лендінг.

**Технології:** Astro · Tailwind CSS · TypeScript

**Хостинг:** Cloudflare Pages (безкоштовно)

---

## 🚀 Як запустити сайт у продакшн (10 хвилин кліків у браузері)

### Крок 1: Створити репозиторій на GitHub

1. Зайдіть на [github.com](https://github.com) → увійдіть або зареєструйтесь
2. Натисніть кнопку **+** (праворуч зверху) → **New repository**
3. Назва: `luxprint`
4. Тип: **Public** або **Private** — на ваш вибір
5. **НЕ ставте** галочки "Add README" / "Add .gitignore" — у нас вони вже є
6. Натисніть **Create repository**

### Крок 2: Завантажити код у репозиторій

1. У новому порожньому репозиторії побачите блок **"…or upload an existing file"**
2. Натисніть **uploading an existing file**
3. Перетягніть **усі файли і папки** з цього zip (крім `.env.example` — він і так підтягнеться)
4. Внизу напишіть commit message: `Initial commit`
5. Натисніть **Commit changes**

### Крок 3: Підключити до Cloudflare Pages

1. Зареєструйтесь на [cloudflare.com](https://cloudflare.com) (або увійдіть)
2. У дашборді: **Workers & Pages** → **Create application** → вкладка **Pages** → **Connect to Git**
3. Дозвольте Cloudflare доступ до GitHub → виберіть ваш репозиторій `luxprint`
4. **Build settings:**
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Натисніть **Save and Deploy**
6. Через ~2 хвилини отримаєте URL типу `luxprint-abc.pages.dev`

✅ Сайт у продакшні!

### Крок 4 (пізніше): Підключити свій домен

1. У Cloudflare Pages → ваш проект → **Custom domains** → **Set up a custom domain**
2. Введіть `luxprintstudio.com`
3. Cloudflare покаже DNS-записи — додайте їх до свого реєстратора домену
4. Через 10-30 хвилин сайт буде на вашому домені

### Крок 5: Налаштувати форму (Web3Forms)

1. Зареєструйтесь на [web3forms.com](https://web3forms.com)
2. Введіть email `lux.print.rv@gmail.com` → отримайте **Access Key**
3. У Cloudflare Pages → проект → **Settings** → **Environment variables**
4. Додайте змінну:
   - Name: `PUBLIC_WEB3FORMS_KEY`
   - Value: `ваш-ключ-з-web3forms`
5. Натисніть **Save** → **Re-deploy** (вгорі справа)

✅ Форма працює — заявки летять на email!

### Крок 6 (пізніше): GTM + GA4

Аналогічно крок 5, додайте:
- `PUBLIC_GTM_ID` = ваш GTM-XXXXXXX

---

## 📁 Структура проекту

```
luxprint/
├── public/                  # статичні файли (фото, robots.txt)
├── src/
│   ├── components/          # переюзні компоненти Astro
│   ├── layouts/             # шаблони сторінок
│   ├── pages/               # сторінки сайту (URL = шлях файлу)
│   ├── content/             # контент послуг/кейсів (заплановано)
│   ├── styles/              # глобальні стилі
│   └── lib/                 # дані сайту, helpers
├── astro.config.mjs
├── tailwind.config.mjs      # дизайн-токени з Figma
├── package.json
└── README.md
```

## 🎨 Дизайн-система (з Figma)

**Кольори:**
- `accent` `#FF642C` — помаранчевий, основний акцент і CTA
- `ink` `#272729` — основний темний текст
- `cream` `#FFFAEB` — фон сайту
- `sand` `#F7F2E2` — фон карток
- `mint` `#C6E0C1` — категорія "Вишивка"
- `sky` `#CADBF4` — категорія "Сувенірка"
- `lemon` `#EAE8A9` — категорія "Друк"

**Шрифти:**
- `Inter` — заголовки, кнопки
- `Manrope` — описи, body

Тестова сторінка з усіма компонентами: **/preview-design/**

## 🔧 Локальний запуск (опційно)

Якщо захочете запустити сайт у себе на компʼютері:

```bash
npm install
npm run dev
# відкрити http://localhost:4321
```

## 🗺️ Що далі — план розробки

**Зараз готово (фаза 0):**
- [x] Дизайн-система (кольори, шрифти, компоненти)
- [x] Header, Footer, BaseLayout
- [x] Заглушки головних сторінок
- [x] Робоча форма заявки
- [x] /preview-design/ для перевірки дизайну
- [x] /dyakuyu/ для трекінгу конверсій

**Фаза 1 (наступна):**
- [ ] Повноцінна головна сторінка (з Hero, послугами, відгуками, FAQ)
- [ ] 3 хаби категорій (друк / сувенірка / вишивка)

**Фаза 2:**
- [ ] Топ-3 продуктові сторінки (чашки, одяг, шеврони)
- [ ] B2B-сторінка повна

**Фаза 3:**
- [ ] GTM + аналітика, домен у продакшні

**Фаза 4:** решта продуктових сторінок (~16 шт)

---

## 📞 Підтримка

Якщо щось не виходить — зверніться до Claude з контекстом:
> "Ось мій репозиторій [URL]. Я зараз на кроці X README. Виникла проблема Y."

