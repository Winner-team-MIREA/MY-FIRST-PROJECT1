# MY-FIRST-PROJECT1

Учебный статический каталог Parts Unlimited для лабораторных работ 4.0–4.2 по программной инженерии.

- **4.0. Собственный агент.** Workflow для macOS с меткой `lab-local` выполняется в отдельном приватном репозитории организации. [Проверочный запуск](https://github.com/Winner-team-MIREA/MY-FIRST-PROJECT1-runner-lab/actions/runs/52333209306).
- **4.1. Непрерывная интеграция.** Workflow `.github/workflows/ci.yml` собирает сайт, запускает тесты и сохраняет артефакт `drop`. [Ручной запуск](https://github.com/Winner-team-MIREA/MY-FIRST-PROJECT1/actions/runs/52333110595) и [запуск по коммиту](https://github.com/Winner-team-MIREA/MY-FIRST-PROJECT1/actions/runs/52333239172) прошли успешно. После проверки CI приостановлен по сценарию работы 4.2.
- **4.2. CI/CD как код.** Workflow `.github/workflows/pages.yml` собирает и тестирует сайт, передаёт артефакт `drop` из задания `build` в задание `deploy` и публикует его в [GitHub Pages](https://winner-team-mirea.github.io/MY-FIRST-PROJECT1/).

Версия Node.js для сборки и тестов — 24.

```sh
node scripts/build.mjs
node --test scripts/site.test.mjs
```

Результат сборки находится в `dist/`.
