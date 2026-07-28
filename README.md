# Три истории одной свадьбы

Готовый Vite + React + TypeScript проект с тремя самостоятельными вариантами одностраничного свадебного приглашения для Алексея и Марины.

## Запуск

```bash
npm install
npm run dev
```

Production-сборка:

```bash
npm run build
npm run preview
```

## Маршруты

- `/` — выбор одного из трёх дизайн-направлений;
- `/variant-1` — Romantic Editorial;
- `/variant-2` — Cinematic Wedding;
- `/variant-3` — Interactive Love Story;
- любой неизвестный путь — страница 404.

В первый вариант можно передать имя гостя:

```text
/variant-1?guest=Александр
```

## Где менять данные

Все имена, даты, расписание, площадка, ссылки на карту, пожелания, цвета, меню, трансфер, контакты и список фотографий хранятся в одном файле:

```text
src/data/wedding.ts
```

После изменения даты укажите ISO-строку с часовым поясом в `date.iso`, чтобы обратный отсчёт работал корректно.

## Как заменить фотографии

Локальные изображения находятся в `public/images`:

- `alexey-marina-wide.jpg` — широкий кадр пары;
- `alexey-marina-lake.jpg` — вертикальный кадр у озера;
- `alexey-marina-coast.jpg` — фотография из путешествия;
- `venue-tihaya-voda.jpg` — лесная резиденция у озера.

Можно сохранить новые файлы под теми же именами либо изменить пути и `alt`-описания в `src/data/wedding.ts`. Компонент `src/components/Photo.tsx` показывает аккуратную заглушку, если файл отсутствует. Для изображений включены `loading="lazy"`, `decoding="async"` и безопасный `object-fit`.

## Анкета гостя

Форма общая по логике, но визуально адаптируется под каждый вариант. Она проверяет обязательные поля, блокирует повторный клик во время отправки, показывает ошибки и успешный результат.

Сейчас ответы имитируют отправку и сохраняются в:

```text
localStorage["wedding-rsvp-responses"]
```

Точка интеграции вынесена в:

```text
src/services/rsvp.ts
```

Чтобы подключить Telegram-бота, Google Apps Script, Formspree или собственный API, замените тело `submitRsvp` на запрос:

```ts
export async function submitRsvp(payload: RsvpPayload): Promise<void> {
  const response = await fetch("https://example.com/api/rsvp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("RSVP request failed");
  }
}
```

Секретные ключи не размещайте в клиентском коде — храните их на сервере или в серверной функции.

## Структура

```text
src/
├── components/        # форма, таймер, карта, фото и общая навигация
├── data/wedding.ts    # единая конфигурация свадьбы
├── hooks/             # Intersection Observer, прогресс прокрутки, звук
├── services/rsvp.ts   # адаптер отправки анкеты
├── styles/            # отдельный CSS для выбора и каждого варианта
├── variants/          # три самостоятельных лендинга
├── App.tsx            # маршрутизация и 404
└── main.tsx           # вход приложения
```

## Доступность и анимации

В проекте используются семантические секции и заголовки, подписи полей, видимый focus, `aria-live`, управление с клавиатуры и режим `prefers-reduced-motion`. Музыка во втором варианте всегда выключена при открытии и запускается только по действию пользователя.
