# Загрузка Tailwind CSS в RentScan

При запуске из папки rentscan Turbopack должен находить локальный загрузчик
`@tailwindcss/turbopack`, даже если в родительской папке есть свой package-lock.json.

## План

1. В next.config.ts задать `turbopack.root` через `process.cwd()`.
2. Запустить `npm.cmd run dev` и запросить главную страницу на localhost:3000.
3. Проверить ответ HTTP 200 и наличие правил Tailwind для классов страницы в подключённом CSS.
4. Остановить сервер и проверить типы, линтер и сборку.

## Проверки

В PowerShell из папки rentscan все три команды должны завершиться с кодом 0.

```powershell
.\node_modules\.bin\tsc.cmd --noEmit --incremental false
npm.cmd run lint
npm.cmd run build
```

## Результат

После восстановления package-lock.json и чистой установки зависимостей
главная страница и подключённый CSS вернули HTTP 200. В CSS присутствуют
правила .flex и .bg-zinc-50. TypeScript, ESLint и сборка прошли.
Для сборки нужен доступ к Google Fonts для загрузки Geist и Geist Mono.
