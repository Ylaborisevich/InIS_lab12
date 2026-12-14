# API

Запуск из этой папки: `npm install`, затем `npm run dev`. Сервер слушает http://127.0.0.1:5000.

Строка подключения лежит в `.env`: база `blog` на локальном MongoDB.

Комментарии статьи: `GET` и `POST /api/articles/:id/comments`. Текст и имя автора проходят очистку DOMPurify. Helmet добавляет заголовки безопасности и CSP.
