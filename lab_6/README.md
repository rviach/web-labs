# ЛР6. Сервер на Node.js

Fastify, варіант 21. Поле `rating` (ціле 1–5) перевіряється на сервері.

- `public/`: сайт і форма.
- `server.js`: `GET /` роздає сайт, `POST /api/contact` перевіряє дані і записує рядок у `data/feedback.jsonl`.

```bash
cd lab_6
npm install
npm start
# http://localhost:3000
```

Файл `data/feedback.jsonl` створюється при першому записі і в git не потрапляє.

Звіт: `report/`
