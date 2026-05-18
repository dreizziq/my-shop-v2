# My Shop

`My Shop` — учебный fullstack-проект интернет-магазина на **React + Django**.

## Возможности

- Каталог товаров (поиск, фильтрация, сортировка).
- Страница товара.
- Корзина, избранное и оформление заказа.
- Регистрация/вход по токену.
- Личный профиль (доступен только после входа).
- Админ-раздел управления товарами (для авторизованного пользователя) с возможностью свернуть меню управления.
- WebSocket-уведомления для авторизованного пользователя.
- Светлая/темная тема и toast-уведомления.

## Технологии

### Frontend
- React
- React Router
- CSS Modules
- Vite

### Backend
- Python 3
- Django
- Django Channels
- PostgreSQL (Docker)

## Структура

```text
my-shop/
├─ frontend/
│  └─ src/
│     ├─ components/
│     ├─ pages/
│     ├─ hooks/
│     ├─ context/
│     └─ services/
├─ backend/
│  ├─ server/
│  └─ shop/
└─ README.md
```

## Быстрый старт

```bash
npm install
py -m pip install -r backend/requirements.txt
```

### Backend

```bash
npm run server:migrate
npm run server:seed
npm run server
```

Сервер: `http://127.0.0.1:4001`

### Frontend

```bash
npm run dev
```

Клиент: `http://localhost:5173`

## Проверка проекта

```bash
npm run lint
npm run build
python backend/manage.py check
```

## API (кратко)

Базовый URL: `http://127.0.0.1:4001/api`

Публичные:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/:id`

Авторизованные:
- `GET /api/auth/me`
- `POST /api/products`
- `PATCH /api/products/:id`
- `DELETE /api/products/:id`
- `POST /api/orders`

Заголовок: `Authorization: Token <token>`

## WebSocket

`ws://127.0.0.1:4001/ws/notifications/?token=<token>`
