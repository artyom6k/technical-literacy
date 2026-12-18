<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Инструкции Codex для RentScan

Codex — основной кодовый агент RentScan. Этот файл — единый источник технических правил, ограничений и команд. Сохраняй служебные блоки Next.js. Общайся на русском языке, объясняй решения простыми словами.

## Начало каждой сессии

1. Прочитай этот файл, [PRODUCT.md](PRODUCT.md) для требований, временный указатель [CLAUDE.md](CLAUDE.md), пока он существует, [DESIGN.md](DESIGN.md) для оформления и [PROGRESS.md](PROGRESS.md) для текущего состояния.
2. Проверь статус Git и локальные изменения. Изучи относящиеся к задаче записи [DECISIONS.md](DECISIONS.md) и спецификации. Сообщай об ограничениях проверки.
3. До изменений представь план, список файлов, команды и проверки. Дождись подтверждения пользователя.

## Границы проекта

Корень Git — technical-literacy/. Работать только в rentscan/. У соседнего учебного приложения собственные зависимости и команды. Не менять его файлы.

- `app/` — App Router. В page.tsx находится главная страница, в layout.tsx — общий макет, в globals.css — глобальные стили.
- `public/` — статика. В `docs/specs/` хранятся спецификации и планы.
- `next.config.ts` задаёт корень Turbopack через process.cwd() и загрузчик CSS. Из-за двух lock-файлов команды выполнять из rentscan/.
- `tsconfig.json` и `eslint.config.mjs` задают правила TypeScript и ESLint.

## Установлено в RentScan

На 18.12.2026 локально установлены Next.js 16.5.3, React и React DOM 19.3.1, TypeScript 5.9.3, Tailwind CSS и @tailwindcss/turbopack 4.3.3, ESLint 10.17.0 и eslint-config-next 16.5.3. Диапазоны определены в package.json, точные версии — в package-lock.json. Используем npm.

Запланированы shadcn/ui, Supabase, Vercel, Vitest, Playwright и серверное подключение ИИ (планируется GigaChat API). Наличие инструментов в учебном шаблоне не подтверждает их подключение в RentScan.

## Разработка и проверки

План → согласование → реализация → diff → тестирование → коммит с отдельного разрешения.

- Объяснять необходимость новых зависимостей и получать разрешение до установки.
- Типизировать данные и свойства компонентов. Сохранять серверную логику на сервере. Клиентские компоненты выделять для интерактивности и браузерных API.
- Компоненты React именовать в PascalCase, переменные и функции в camelCase. Сверять решения с [DESIGN.md](DESIGN.md). Проектировать desktop-first. Не переносить мобильную компоновку автоматически. Любые новые токены, размеры, цвета и визуальные решения сначала согласовывать с владельцем продукта.
- Установка — `npm ci`, разработка — `npm run dev`, сборка — `npm run build`, запуск после сборки — `npm run start`.
- Проверять ESLint через `npm run lint`, типы через `npm run typecheck` (сначала next typegen, затем tsc --noEmit). Для изменений поведения проверять сценарии спецификации, для интерфейса — состояния и контрольные ширины. Команд test и test:e2e пока нет.

## База данных и безопасность

В [КТ-1](docs/specs/check-draft.md) хранить ввод только в памяти редактора. Не добавлять гостевой режим, авторизацию, постоянное хранение или вызовы ИИ. Правила интеграций ниже относятся к последующим этапам.

- Изменять схему только миграциями. Не применять миграции, не удалять данные и не менять политики доступа без одобрения. Не отключать RLS для упрощения разработки.
- Проверять изоляцию данных двух пользователей. Административная статистика не должна раскрывать договоры и цитаты. При изменении фрагмента помечать прежнее объяснение неактуальным.
- Вызывать LLM только с сервера. Не отправлять персональные данные во внешние модели. Использовать синтетические договоры.
- Не читать реальные .env-файлы. Допустим пустой .env.example. Не раскрывать ключи, пароли и токены в клиентском коде, логах, документации, отчётах или Git.

## Выполнение и передача

- Делай только согласованное. Не затирай чужие правки. Для фич сохраняй спецификацию, принятый план и результаты в docs/specs/.
- Проверь diff и новые файлы, выполни необходимые проверки и тесты. Указывай отдельно, что запускалось и что осталось непроверенным.
- После каждого этапа обновляй PROGRESS.md. Done ставь только после выполнения и проверки. Важные решения, причины, альтернативы и авторство фиксируй в DECISIONS.md вместе с соответствующей задачей. Не восстанавливай неизвестные факты догадками.
- Проверь итоговый diff. Предлагай короткий заголовок Conventional Commits на простом английском (feat, fix, refactor или docs). В теле поясняй «Зачем». Не делай коммит без отдельного подтверждения.

## Отчёт для передачи в ChatGPT

После каждой задачи укажи, что сделано, какие файлы изменены, какие решения приняты, какие проверки выполнены и с каким результатом, что осталось нерешённым, какой следующий шаг рекомендуется и какое сообщение коммита предлагается.
