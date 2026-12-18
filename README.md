# Agent Skills

Библиотека скиллов для AI-агентов в формате [Agent Skills](https://agentskills.io/),
совместимая с CLI [skills.sh](https://skills.sh/).

## Доступные скиллы

- [commit-message](skills/commit-message/SKILL.md) — сообщения коммитов
  на русском языке по Conventional Commits. Заголовок отвечает на вопрос
  «Что было сделано?»: `fix: Исправлено отображение меню`.
- [project-icons](skills/project-icons/SKILL.md) — собственные SVG-иконки
  в едином стиле для разных проектов: геометрические помощники, предпросмотр
  и проверка читаемости без сторонних наборов иконок.

## Установка

Исходный репозиторий: [go-sanyaaa/skills](https://github.com/go-sanyaaa/skills).

Посмотреть доступные скиллы без установки:

```bash
npx skills add go-sanyaaa/skills --list
```

Установить конкретный скилл:

```bash
npx skills add go-sanyaaa/skills --skill commit-message
```

Выбрать скиллы из библиотеки интерактивно:

```bash
npx skills add go-sanyaaa/skills
```

Для запуска CLI через `npx` необходимы Node.js и npm.

### Из локальной копии

Из корня этой библиотеки проверить обнаружение скиллов:

```bash
DISABLE_TELEMETRY=1 npx skills add . --list
```

Для установки в другой проект запустите команду из каталога этого проекта,
заменив путь на абсолютный путь к библиотеке:

```bash
npx skills add /absolute/path/to/skills --skill commit-message
```

## Структура

```text
skills/
├── commit-message/
│   └── SKILL.md
└── project-icons/
    ├── SKILL.md
    ├── assets/
    └── scripts/
README.md
CONTRIBUTING.md
```

Каждый скилл хранится в отдельном каталоге `skills/<name>/`.
Файл `SKILL.md` содержит YAML-метаданные `name` и `description`,
а затем инструкции для агента. Ресурсы скилла при необходимости
располагаются рядом с ним.

## Добавление скиллов

См. [CONTRIBUTING.md](CONTRIBUTING.md): шаблон, правила и проверка
обнаружения перед публикацией.

## Публикация

1. Отправьте изменения в [go-sanyaaa/skills](https://github.com/go-sanyaaa/skills).
2. Проверьте обнаружение: `npx skills add go-sanyaaa/skills --list`.
3. Перед публичным распространением выберите и добавьте лицензию.

Публикация в npm для установки этой коллекции не нужна: CLI получает
скиллы из репозитория. Подготовка файлов не означает, что библиотека
уже опубликована или появилась в каталоге skills.sh.

## Документация формата

- [Спецификация Agent Skills](https://agentskills.io/specification)
- [Создание скиллов](https://github.com/vercel-labs/skills/blob/main/docs/creating-skills.md)
- [Документация skills.sh](https://skills.sh/docs)
