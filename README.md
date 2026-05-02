# Nest.js Microservices: RabbitMQ + Telegram API

Система из двух микросервисов для обработки и отправки уведомлений в Telegram с использованием брокера сообщений RabbitMQ

## Архитектура

- **API Gateway (Producer):** Принимает HTTP-запросы, валидирует данные и отправляет события в RabbitMQ
- **Notification Service (Consumer):** Слушает очередь, обрабатывает сообщения (идемпотентно) и отправляет их через Telegram Bot API
- **Shared Library:** Общие модули для конфигурации, работы с RMQ и типизации

## Технологии

- Nest.js, RabbitMQ, Docker, TypeScript, Jest, Swagger

# Инструкция по запуску

### 1. Подготовка окружения

Создайте файл `.env` (prod) или `.env.local` (dev) в каждом микросервисе, и в корне shared либы

## Через докер (для прода)

### 2. Запуск необходимых технологий (RabbitMQ)

```bash
docker compose -f docker-compose.yml up -d
```

### 3. Запуск всех микросервисов

```bash
docker compose -f docker-compose-dev.yml up -d
```

## Ручной запуск (для локального использования)

### 2. Запуск необходимых технологий (RabbitMQ)

```bash
docker compose up
```

### 3. Установка зависимостей

```bash
npm install
```

## Первый вариант запуска микросервисов

### 4. Запуск API Gateway

```bash
npm run start:dev api-gateway
```

### 5. Запуск Notification Service

```bash
npm run start:dev notification-service
```

## Второй вариант запуска микросервисов:

Нажать ctrl + p в vsc, и выбрать нужный вариант

![alt text](image.png)

# Тестирование и API

Swagger UI: После запуска, gateway доступен по адресу http://localhost:3000/api/docs.

RabbitMQ Management: Мониторинг очередей доступен на http://localhost:15672

Запуск тестов:

```Bash
npm run test
```
