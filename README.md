# Feia Crafts Studio

Интернет-магазин авторской керамики и мастер-классов с менеджерским процессом обработки заявок.

## Что реализовано

- Каталог товаров и карточки изделий.
- Оформление заказа с расширенной формой данных клиента и доставки.
- Оплата заказа по сценарию: подтверждение менеджером (без онлайн-эквайринга на этапе checkout).
- Запись на мастер-классы отдельным потоком (не через корзину товаров).
- Профиль пользователя с историей заказов и записей на мастер-классы.
- Менеджерская панель:
  - заявки на заказы и МК в табличном формате,
  - фильтры,
  - экспорт CSV.
- Контактная форма:
  - сохранение обращения в БД,
  - уведомление менеджера в Telegram (при наличии настроек).

## Технологии

- **Frontend:** Next.js 16 (App Router), React 18, TypeScript
- **UI:** shadcn/ui, Tailwind CSS
- **Backend/Data:** Supabase (Auth, PostgreSQL, Storage, RLS)
- **Интеграции:** Cloudinary (загрузка изображений), DaData (подсказки адресов), Telegram Bot API (уведомления менеджеру)

## Локальный запуск

```bash
npm install
npm run dev
```

Приложение доступно на `http://localhost:3000`.

## Переменные окружения

Создайте `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your-upload-preset

DADATA_API_KEY=your-dadata-api-key
DADATA_SECRET_KEY=your-dadata-secret-key

TELEGRAM_BOT_TOKEN=your-telegram-bot-token
TELEGRAM_CHAT_ID=your-telegram-chat-id
```

## Миграции Supabase

Для нового чистого проекта Supabase применяйте миграции по порядку:

1. `20260411000001_initial_schema.sql`
2. `20260411000002_rls_policies.sql`
3. `20260411000003_storage.sql`
4. `20260412000001_seed_data.sql` (опционально, если нужны тестовые данные)
5. `20260507000001_workshop_bookings.sql`
6. `20260507000002_order_manager_fields.sql`
7. `20260507000003_feedback_requests.sql`
