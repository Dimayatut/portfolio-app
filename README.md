# Portfolio App

React/Vite приложение для портфолио проектов.

## Возможности

- карточки проектов;
- фильтры по категориям;
- форма добавления проекта;
- сохранение добавленных проектов в `localStorage`;
- кнопка `Скачать на десктоп`, которая скачивает локальную HTML-копию портфолио;
- подготовка к публикации на GitHub Pages.

## Запуск локально

```powershell
npm install
npm run dev
```

После запуска открой адрес, который покажет Vite, обычно:

```text
http://localhost:5173
```

## Сборка

```powershell
npm run build
```

## GitHub Pages

В `vite.config.js` уже указан базовый путь:

```js
base: "/portfolio-app/"
```

После push на GitHub можно включить Pages:

1. Открой репозиторий `Dimayatut/portfolio-app`.
2. Перейди в `Settings`.
3. Открой `Pages`.
4. Выбери деплой через GitHub Actions или ветку с собранным `dist`.

Для простой публикации можно позже добавить workflow GitHub Actions.
