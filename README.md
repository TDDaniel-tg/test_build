# 📋 Журнал работ — Строительный объект

Веб-приложение для ведения журнала строительных работ на объекте. Позволяет фиксировать, редактировать и удалять записи о выполненных работах с указанием вида работ, объёма, единицы измерения и исполнителя.

## 🛠 Стек технологий

| Компонент     | Технология                      |
|---------------|---------------------------------|
| **Frontend**  | Next.js 14 + TypeScript + React |
| **Backend**   | NestJS 10 + TypeScript          |
| **БД**        | MySQL 8.0                       |
| **ORM**       | Prisma 5                        |
| **Деплой**    | Docker Compose                  |

## 📦 Структура проекта

```
├── frontend/          # Next.js приложение
├── backend/           # NestJS API сервер
├── docker-compose.yml # Оркестрация контейнеров
└── README.md
```

## 🚀 Запуск через Docker Compose

### Требования

- [Docker](https://docs.docker.com/get-docker/) >= 20.10
- [Docker Compose](https://docs.docker.com/compose/install/) >= 2.0

### Запуск

```bash
# Клонировать репозиторий
git clone <repository-url>
cd тестовое\ строитель

# Запустить все контейнеры
docker-compose up --build
```

После запуска:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **MySQL**: localhost:3306

### Остановка

```bash
docker-compose down
```

### Остановка с удалением данных

```bash
docker-compose down -v
```

## 📡 API Эндпоинты

| Метод    | URL                 | Описание                                      |
|----------|---------------------|-----------------------------------------------|
| `GET`    | `/work-types`       | Список видов работ                            |
| `GET`    | `/work-logs`        | Список записей (фильтр: `?date=YYYY-MM-DD`)  |
| `POST`   | `/work-logs`        | Создать запись                                |
| `PUT`    | `/work-logs/:id`    | Редактировать запись                          |
| `DELETE` | `/work-logs/:id`    | Удалить запись                                |

### Пример создания записи

```bash
curl -X POST http://localhost:3001/work-logs \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2026-05-24",
    "workTypeId": 1,
    "volume": 150.5,
    "unit": "м²",
    "executorName": "Иванов И.И."
  }'
```

## 🗄 База данных

### Таблица `work_types` (справочник видов работ)

| Поле   | Тип          | Описание       |
|--------|--------------|----------------|
| `id`   | INT (PK, AI) | ID вида работ  |
| `name` | VARCHAR(255) | Название       |

### Таблица `work_logs` (журнал работ)

| Поле            | Тип          | Описание          |
|-----------------|--------------|-------------------|
| `id`            | INT (PK, AI) | ID записи        |
| `date`          | DATE         | Дата работ        |
| `work_type_id`  | INT (FK)     | Вид работ         |
| `volume`        | FLOAT        | Объём             |
| `unit`          | VARCHAR(50)  | Ед. измерения     |
| `executor_name` | VARCHAR(255) | ФИО исполнителя   |
| `created_at`    | DATETIME     | Дата создания     |

## 🔧 Локальная разработка (без Docker)

### Backend

```bash
cd backend
npm install
# Настроить DATABASE_URL в .env
npx prisma migrate dev
npx ts-node prisma/seed.ts
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 📝 Лицензия

MIT
