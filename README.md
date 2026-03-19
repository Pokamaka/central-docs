# 📚 Central Docs — Централизованная документация

[![pipeline](https://git.pit.protei.ru/documents/central-docs/badges/main/pipeline.svg)](https://git.pit.protei.ru/documents/central-docs/-/pipelines)
[![Pages](https://badge.pit.protei.ru/badge/pages-online-0BA1DD?style=flat-square&logo=gitlab)](https://pages.pit.protei.ru/central-docs-710539/)
[![DocFX](https://badge.pit.protei.ru/badge/docfx-2.78.3-0380FF?style=flat-square)](https://dotnet.github.io/docfx/)
[![License](https://badge.pit.protei.ru/badge/license-proprietary-0BA1DD?style=flat-square)](LICENSE.md)


Агрегатор документации всех проектов компании на базе [DocFX](https://dotnet.github.io/docfx/).  
Сайт автоматически публикуется на GitLab Pages: https://pages.pit.protei.ru/central-docs-710539/

## Как это работает

CI/CD пайплайн при каждом запуске:
1. Клонирует папку `docs/` из каждого проекта (sparse checkout)
2. Собирает единый DocFX сайт
3. Публикует на GitLab Pages

---

## ➕ Как добавить новый проект

### Шаг 1 — Разрешить доступ CI токену

В репозитории проекта-источника:
> **Settings → CI/CD → Job token permissions → CI/CD job token allowlist → Add**

Добавить: `documents/central-docs`

### Шаг 2 — Добавить проект в `projects.txt`

```text
# projects.txt
libraries/pit-infrastructure
safe-city/coreapi/cardsystem
your-group/your-new-project      # ← добавить сюда
```


### Шаг 3 — Добавить секцию в `docfx.json`

```json
{
  "files": ["**/*.md", "**/toc.yml"],
  "exclude": ["**/api/**"],
  "src": "src/your-new-project",
  "dest": "your-new-project"
}
```


### Шаг 4 — Добавить проект в навигацию `toc.yml`

```yaml
- name: Твоя группа
  items:
    - name: Новый проект
      href: your-new-project/toc.yml
```


### Шаг 5 — Добавить триггер в `.gitlab-ci.yml` проекта-источника

```yaml
trigger-central-docs:
  stage: <последний stage в пайплайне>
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'
      changes:
        - docs/**/*
  needs:
    - job: pages
      artifacts: false
  trigger:
    project: documents/central-docs
    branch: main
    strategy: depend
```

> ⚠️ `stage` должен совпадать с последним стейджем в пайплайне проекта.
> Для `pit-infrastructure` это `deploy-docs`, для `cardsystem` это `deploy`.

### Шаг 6 — Запушить изменения в `central-docs`

```bash
git add projects.txt docfx.json toc.yml
git commit -m "docs: add your-new-project"
git push
```


---

## 📁 Структура репозитория

```
central-docs/
├── .gitlab-ci.yml        # CI пайплайн: fetch → build → deploy
├── docfx.json            # конфигурация DocFX
├── toc.yml               # корневая навигация (группы проектов)
├── index.md              # главная страница портала
├── projects.txt          # список репозиториев-источников
├── images/               # логотип и статика
│   └── logo.svg
└── templates/            # кастомная тема
    └── material/
```


---

## 🔧 Требования к документации проекта

Каждый проект-источник должен содержать папку `docs/` со следующей структурой:

```
docs/
├── docfx.json       # локальный конфиг (для сборки в самом проекте)
├── toc.yml          # навигация проекта — ОБЯЗАТЕЛЬНО
├── index.md         # главная страница проекта
└── articles/        # статьи документации
    └── *.md
```

> ⚠️ Не ссылайся в `toc.yml` на папку `api/` — в центральном агрегаторе
> `docfx metadata` не запускается, поэтому API Reference недоступен.

---

## 🚀 Ручной запуск пересборки

Если нужно принудительно пересобрать документацию без изменений в коде:

> **CI/CD → Pipelines → Run pipeline** (ветка `main`)

---

## 👥 Мейнтейнеры

| Проект | Репозиторий |
| :-- | :-- |
| PIT Infrastructure | [libraries/pit-infrastructure](https://git.pit.protei.ru/libraries/pit-infrastructure) |
| Card System | [safe-city/coreapi/cardsystem](https://git.pit.protei.ru/safe-city/coreapi/cardsystem) |
| BPM Engine | [safe-city/coreapi/bpm-engine](https://git.pit.protei.ru/safe-city/coreapi/bpm-engine) |




