# CoreRig — Интернет-магазин комплектующих ПК (Вариант 1)

Одностраничное веб-приложение (SPA) на React для подбора и заказа компьютерных комплектующих. Приложение включает каталог с живым поиском и комбинированной фильтрацией, детальную карточку товара, корзину с автоматическим расчётом скидки и НДС, а также доступную форму оформления заказа с клиентской валидацией.

## Технологический стек

- React 19, React DOM 19
- Vite 6, `@vitejs/plugin-react`
- JavaScript (ES2023+, `.js` / `.jsx`)
- `react-router-dom` v7 (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `Outlet`, `useParams`, `useNavigate`, `useLocation`)
- CSS Modules (`*.module.css`), CSS Grid (`grid-template-areas`), Flexbox, CSS-переменные (`:root`)
- `oxlint` для статического анализа кода

## Реализованный функционал и карта маршрутов

- `/` — каталог комплектующих с живым поиском (`useDebounce` 300 мс + `AbortController`), фильтрами по категории, диапазону цен (валидация `min <= max` и неотрицательности) и наличию на складе.
- `/product/:id` — карточка товара с загрузкой по параметру `id`, предпросмотром из `location.state`, возвратом через `useNavigate` и обработкой несуществующего `id`.
- `/cart` — корзина покупок (`CartContext` + `localStorage`): изменение количества, удаление позиций, очистка корзины, промокод `CORE10`, расчёт подытога, скидки 10%, НДС 20% и итога в `useMemo`.
- `/checkout` — управляемая форма оформления заказа (`noValidate`, `touched`/`onBlur`, `onSubmit`), мягкий лимит комментария (200 символов со счётчиком) и атрибуты доступности (`aria-invalid`, `aria-describedby`, `role="alert"`).
- `*` — страница `404` (`NotFoundPage`) со ссылкой на главную.

## Структура проекта

- `src/pages/` — страницы маршрутов (`HomePage`, `ProductDetailsPage`, `CartPage`, `CheckoutPage`, `NotFoundPage`).
- `src/components/` — переиспользуемые UI-компоненты (`Layout`, `FilterBar`, `ProductCard`, `CartSummary`, `StatusView`).
- `src/context/` — глобальное состояние корзины (`CartContext.jsx`) с ленивой инициализацией и сохранением в `localStorage`.
- `src/hooks/` — кастомный хук `useDebounce.js` (300 мс).
- `src/utils/` — чистые функции валидации (`validators.js`), расчётов (`calculations.js`) и форматирования (`formatters.js`).
- `src/api/` — асинхронный клиент каталога (`client.js`) с поддержкой `AbortSignal`.
- `src/styles/` — глобальные CSS-переменные и базовый reset (`variables.css`).

## Инструкция по запуску

```bash
git clone <URL_репозитория>
cd corerig-store
npm install
```

При необходимости скопируйте `.env.example` в `.env`:

```bash
cp .env.example .env
```

Основные команды:

```bash
npm run dev    # запуск dev-сервера
npm run lint   # проверка кода через oxlint
npm run build  # сборка production-бандла в dist/
```

## Источник данных и ограничения

Каталог работает через встроенный асинхронный mock-API (`src/api/client.js`) с имитацией сетевой задержки и полной поддержкой `AbortController` / `AbortSignal`. Содержимое корзины хранится в `localStorage` под ключом `corerig_cart_v1`. Для сброса данных очистите корзину кнопкой в интерфейсе или выполните `localStorage.removeItem('corerig_cart_v1')` в консоли браузера.
