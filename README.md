# GainMuscle — приложение для набора массы

Проект для дисциплины «Базы данных» (магистратура): фронтенд на React + TypeScript + Vite и локальная БД Postgres в Docker. Данные (питание / тренировки / замеры / сон) сохраняются в БД через простой backend API.

## Быстрый старт

1) Установка зависимостей:

```bash
npm i
```

2) Поднять БД Postgres в Docker:

```bash
docker compose up -d db
```

3) Подготовить переменные окружения (один раз):

```bash
cp .env.example .env
```

4) Применить миграции Prisma:

```bash
npx prisma migrate dev
```

5) Запуск backend API (порт по умолчанию `5174`):

```bash
npm run dev:api
```

6) Запуск фронтенда (Vite):

```bash
npm run dev
```

Vite проксирует запросы `GET/PUT /api/state` и `GET /health` на backend, поэтому фронт использует относительные URL.

## pgAdmin (опционально)

```bash
docker compose up -d pgadmin
```

По умолчанию:
- UI: `http://localhost:5050`
- логин/пароль: см. `.env` (или `.env.example`)

## Архитектура (FSD)

Фронтенд разложен по Feature-Sliced Design:
- `src/app/` — точка входа приложения, состояние и оркестрация
- `src/pages/` — страницы (в проекте это вкладки)
- `src/widgets/` — крупные UI-блоки (например, нижняя навигация)
- `src/shared/` — переиспользуемые константы/утилиты/UI

## База данных

Схема Prisma находится в `prisma/schema.prisma`. Таблицы нормализованы и покрывают:
- пользователей
- продукты и упражнения (сидятся на старте API)
- приёмы пищи и позиции еды
- тренировки и подходы
- замеры тела
- сон

## Полезные команды

```bash
# Запуск БД
npm run db:up

# Остановка
npm run db:down

# Сброс БД (удалит volume!)
npm run db:reset

# Линт и сборка
npm run lint
npm run build
```
