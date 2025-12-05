# Resume Landing Page

Лендинг-резюме на React + Vite + Tailwind CSS

## Локальный запуск

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev
```

Откройте http://localhost:5173

## Сборка для продакшена

```bash
npm run build
```

## Деплой на Vercel (бесплатно)

### Вариант 1: Через GitHub (рекомендуется)

1. Создайте репозиторий на GitHub
2. Загрузите код:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/ваш-username/ваш-репозиторий.git
   git push -u origin main
   ```
3. Зайдите на [vercel.com](https://vercel.com)
4. Войдите через GitHub
5. Нажмите "Add New Project"
6. Выберите ваш репозиторий
7. Vercel автоматически определит настройки (Vite)
8. Нажмите "Deploy"
9. Готово! Получите бесплатный домен вида `ваш-проект.vercel.app`

### Вариант 2: Через Vercel CLI

```bash
# Установите Vercel CLI
npm i -g vercel

# Войдите
vercel login

# Деплой
vercel

# Для продакшена
vercel --prod
```

## Альтернативные платформы

- **Netlify**: Аналогично Vercel, через GitHub или CLI
- **Cloudflare Pages**: Бесплатно, быстрый CDN
- **GitHub Pages**: Нужна дополнительная настройка для SPA

## Структура проекта

```
├── src/
│   ├── App.jsx      # Основной компонент
│   ├── main.jsx     # Точка входа
│   └── index.css    # Tailwind стили
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

