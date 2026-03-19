# Contributing Guide

Документ описывает как добавлять новые проекты, вносить изменения
и поддерживать портал документации в актуальном состоянии.

---

## Содержание

- [Зоны ответственности](#зоны-ответственности)
- [Требования к документации проекта](#требования-к-документации-проекта)
- [Добавление нового проекта](#добавление-нового-проекта)
- [Изменение документации существующего проекта](#изменение-документации-существующего-проекта)
- [Процесс Review](#процесс-review)
- [Локальная сборка](#локальная-сборка)
- [Мейнтейнеры](#мейнтейнеры)

---

## Зоны ответственности

| Тип изменения | Кто вносит |
|---------------|-----------|
| Документация проекта (`docs/`) | Команда-владелец проекта |
| Добавление нового проекта на портал | Мейнтейнеры `central-docs` |
| Структура навигации (`toc.yml`) | Мейнтейнеры `central-docs` |
| Конфигурация DocFX (`docfx.json`) | Мейнтейнеры `central-docs` |
| CI/CD пайплайн | Мейнтейнеры `central-docs` |
| Кастомная тема (`templates/`) | Мейнтейнеры `central-docs` |

---

## Требования к документации проекта

Перед добавлением проекта на портал убедись что в репозитории
есть папка `docs/` следующей структуры:

```

docs/
├── toc.yml         \# навигация — ОБЯЗАТЕЛЬНО
├── index.md        \# главная страница проекта — ОБЯЗАТЕЛЬНО
└── articles/       \# статьи документации
├── toc.yml         \# навигация раздела
└── *.md

```

**Требования к `toc.yml`:**
- Файл должен существовать и быть непустым
- Не ссылаться на папку `api/` — в центральном агрегаторе
  `docfx metadata` не запускается, API Reference недоступен

**Требования к `index.md`:**
- Содержать краткое описание проекта
- Содержать актуальную версию или ссылку на changelog

---

## Добавление нового проекта

### Шаг 1 — Разрешить доступ CI токену

В репозитории проекта-источника:
> **Settings → CI/CD → Job token permissions → CI/CD job token allowlist → Add**

Добавить: `documents/central-docs`

### Шаг 2 — Создать Merge Request в `central-docs`

Создай ветку и внеси изменения в четыре файла:

**`projects.txt`**
```text
your-group/your-new-project
```

**`docfx.json`** — добавить в массив `build.content`:

```json
{
  "files": ["**/*.md", "**/toc.yml"],
  "exclude": ["**/api/**"],
  "src": "src/your-new-project",
  "dest": "your-new-project"
}
```

**`toc.yml`** — добавить в нужную группу:

```yaml
- name: Название группы
  items:
    - name: Новый проект
      href: src/your-new-project/toc.yml
```

**`CHANGELOG.md`**

```markdown
## [YYYY-MM-DD]
### Добавлено
- Добавлен проект `your-new-project` ([your-group/your-new-project](https://git.pit.protei.ru/your-group/your-new-project))
```


### Шаг 3 — Добавить триггер в проект-источник

В `.gitlab-ci.yml` проекта-источника добавить job:

```yaml
trigger-central-docs:
  stage: <последний stage пайплайна>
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

> Триггер срабатывает только при пуше в `main` **и** только если
> изменились файлы в `docs/` — лишних пересборок не будет.

### Шаг 4 — Проверить результат

После merge пайплайн запустится автоматически. Проверь:

- Новый проект появился в навигации портала
- Все страницы открываются без ошибок
- Поиск находит страницы нового проекта

---

## Изменение документации существующего проекта

Документация каждого проекта живёт **только в его собственном репозитории**.

1. Внести изменения в `docs/` репозитория проекта
2. Создать Merge Request в `main` ветку проекта
3. После merge — CI автоматически триггернёт пересборку `central-docs`

> ⚠️ Не редактируй файлы в папке `src/` репозитория `central-docs` напрямую —
> они полностью перезаписываются при каждом запуске пайплайна.

---

## Процесс Review

Все изменения в `central-docs` вносятся **только через Merge Request**.
Прямые пуши в `main` заблокированы защитой ветки.

```
feature-branch → Merge Request → Review → Approve → Merge в main → Автодеплой
```

**Чеклист перед созданием MR:**

- [ ] Пайплайн в ветке прошёл успешно
- [ ] Нет новых `error` в логе DocFX (варнинги допустимы)
- [ ] `CHANGELOG.md` обновлён
- [ ] Назначен Review мейнтейнеру

---

## Локальная сборка

Для проверки изменений до пуша:

```bash
# Установить DocFX
dotnet tool install -g docfx --version 2.78.3

# Клонировать дочерние репо вручную
git clone --depth 1 https://git.pit.protei.ru/libraries/pit-infrastructure.git tmp/pit-infrastructure
git clone --depth 1 https://git.pit.protei.ru/safe-city/coreapi/cardsystem.git tmp/cardsystem

# Скопировать docs/
cp -r tmp/pit-infrastructure/docs/. src/pit-infrastructure
cp -r tmp/cardsystem/docs/. src/cardsystem

# Собрать и запустить локальный сервер
docfx docfx.json --serve
# Открыть http://localhost:8080
```


---

## Ручной запуск пересборки

Если нужно принудительно обновить портал без изменений в коде:

> **CI/CD → Pipelines → Run pipeline** → ветка `main`

---
