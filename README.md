# Шаблон сайта-визитки для Google Antigravity (домашнее задание до среды)

Готовый локальный репозиторий-конструктор для **Google Antigravity** (и других ИИ-агентов: Claude Code, Codex). Внутри уже собраны:

1. **Строгий интервью-гейт на 20+ вопросов** — агент не сможет с первой фразы накидать безликий шаблон: правила (`GEMINI.md` / `AGENTS.md`) и реальный хук Antigravity (`.agents/hooks.json`) заблокируют правку кода, пока агент не задаст вам **минимум 20 уточняющих вопросов** и не сохранит ответы в `brief/BRIEF.md`.
2. **Обязательное реальное фото владельца** — агент попросит вашу настоящую фотографию (портрет или за работой) и поставит именно её в главный блок сайта.
3. **Простые живые анимации на HyperFrames** — встроенный плеер `@hyperframes/player` + готовая 8-секундная HTML/GSAP сцена (`public/hyperframes/intro-motion/index.html`) и скилл `site-hyperframes-motion`, чтобы ваш сайт не был статичной картинкой.
4. **Анти-слоп дизайн-скилл уровня Awwwards** (`.agents/skills/site-design-craft/`) — без длинных тире, дублей кнопок и ИИ-клише, с поддержкой светлой и тёмной тем и кириллическими шрифтами.
5. **Автотесты Smoke + E2E (Playwright)** — локальная проверка сборки, картинок, HyperFrames-плеера, форм, модалок и мобильной вёрстки.

---

## Домашнее задание (до среды, 16 декабря)

Ваша задача — сделать **личный сайт-визитку руками своего ИИ-агента**:

1. Склонируйте этот репозиторий локально и откройте его в **Antigravity** (или Claude Code / Codex).
2. Подготовьте **свою реальную фотографию** (хороший портрет или фото за работой) — агент обязательно попросит её во время интервью.
3. Отправьте агенту стартовый промпт (ниже) и честно пройдите все **20+ уточняющих вопросов** в 5 раундах.
4. Вместе с агентом настройте **простые анимации на HyperFrames** (например, живое 8-секундное интро про вас или 3 шага вашей работы).
5. После сборки запустите локально `npm run verify` и посмотрите свой сайт на `http://localhost:5173`.

### Готовый стартовый промпт для вашего агента

```text
Изучи GEMINI.md, AGENTS.md и скиллы в .agents/skills/.
Я хочу сделать на базе этого репозитория свой личный сайт-визитку.
Проведи со мной интервью по скиллу site-brief-interview (минимум 20 уточняющих вопросов по 4-5 штук за раунд), обязательно попроси мою реальную фотографию и предложи простые анимации на HyperFrames (site-hyperframes-motion).
Пока бриф не утверждён, код не меняй. Начинай с первого раунда!
```

---

## Быстрый старт за 3 минуты (локально)

```bash
# 1. Клонируйте репозиторий и перейдите в папку
git clone https://github.com/PavelDumbrao/antigravity-vizitka-kit.git
cd antigravity-vizitka-kit

# 2. Установите зависимости
npm install

# 3. Установите локальный браузер Chromium для автотестов (один раз)
npm run setup:tests

# 4. Запустите сайт в режиме разработки
npm run dev
```

Откройте адрес из терминала (обычно `http://localhost:5173`), чтобы увидеть эталонный стартовый сайт-визитку.

Проверить сборку и все автотесты одной командой:

```bash
npm run verify
```

---

## Как устроен репозиторий

```text
.
├── GEMINI.md / AGENTS.md                 # Главные правила для Antigravity, Claude Code и Codex
├── .agents/
│   ├── hooks.json                        # Хуки SessionStart и PreToolUse (блок кода до 20 ответов)
│   ├── scripts/
│   │   ├── brief-parser.mjs              # Парсер brief/BRIEF.md (подсчёт ответов Q01-Q24 и status)
│   │   ├── brief-gate.mjs                # PreToolUse-хук, блокирующий правку src/ до утверждения брифа
│   │   ├── session-start.mjs             # SessionStart-напоминание со статусом брифа
│   │   └── check-brief.mjs               # CLI-скрипт для команды npm run brief:check
│   └── skills/
│       ├── site-brief-interview/         # Скилл интервью на 20-24 вопроса + банк вопросов
│       ├── site-design-craft/            # Скилл красивого анти-слоп дизайна + Pre-Flight чеклист
│       ├── site-hyperframes-motion/      # Скилл создания простых анимаций на HyperFrames
│       └── site-qa-smoke-e2e/            # Скилл локальной проверки Smoke, E2E и скриншотов
├── brief/
│   ├── BRIEF.md                          # Живой бриф вашего проекта (по умолчанию status: draft, 0/20)
│   └── BRIEF_EXAMPLE.md                  # Заполненный пример на 24/24 ответа
├── docs/
│   ├── HOW_TO_USE.md                     # Подробная пошаговая инструкция работы в Antigravity
│   ├── PROMPTS_CHEATSHEET.md             # Шпаргалка готовых промптов для агента
│   ├── DESIGN_SYSTEM.md                  # Разбор палитры, шрифтов, сеток и запрещённых клише
│   └── QA_SMOKE_AND_E2E.md               # Как устроены Smoke и E2E тесты в этом проекте
├── public/
│   ├── favicon.svg
│   ├── hyperframes/intro-motion/         # Готовая 8-секундная HTML/GSAP-сцена HyperFrames
│   └── images/                           # Сюда кладётся ваше реальное фото (owner-photo.jpg) и кейсы
├── src/
│   ├── content/site.ts                   # Весь текстовый контент, услуги, кейсы, FAQ и контакты
│   ├── styles/tokens.css                 # Токены светлой и тёмной тем
│   ├── styles/global.css                 # Tailwind v4, шрифты и правила reduced-motion
│   ├── hooks/
│   │   ├── useTheme.ts                   # Переключатель светлой и тёмной темы с сохранением
│   │   └── useSiteMotion.ts              # Единый движок Lenis + GSAP ScrollTrigger
│   ├── components/                       # Секции визитки (Hero, About, MotionShowcase, Cases, Services, FAQ, Contact, Footer)
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── smoke.spec.ts                     # Быстрые smoke-проверки, HyperFrames и аудит ИИ-клише
│   └── e2e.spec.ts                       # Сквозные пользовательские сценарии в Chromium
├── package.json
├── vite.config.ts
└── playwright.config.ts
```

---

## Как работает защита «минимум 20 вопросов»

1. На старте сессии срабатывает `SessionStart` хук из `.agents/hooks.json` и напоминает агенту статус `brief/BRIEF.md` (`0/20`, `draft`).
2. Если агент попытается сразу отредактировать `src/`, `public/` или `index.html`, `PreToolUse` хук `.agents/scripts/brief-gate.mjs` вернёт:
   `{"decision": "deny", "reason": "Интервью-гейт: заполнено 0/20 ответов..."}`
   и физически заблокирует изменение кода.
3. Агент запускает скилл `site-brief-interview` и задаёт **5 раундов по 4-5 вопросов** (минимум 20 вопросов, включая запрос вашей реальной фотографии и сценария HyperFrames).
4. После вашего подтверждения бриф переводится в `status: approved`, и хук автоматически открывает доступ к коду сайта.

Проверить состояние брифа вручную:

```bash
npm run brief:check
```

---

## Доступные команды

| Команда | Что делает |
|---|---|
| `npm run dev` | Запускает локальный dev-сервер (`http://localhost:5173`) |
| `npm run typecheck` | Проверяет типы TypeScript |
| `npm run build` | Проверяет типы и собирает production-бандл в `dist/` |
| `npm run preview` | Поднимает собранную версию из `dist/` локально |
| `npm run brief:check` | Показывает, сколько вопросов из 20+ уже заполнено в `brief/BRIEF.md` |
| `npm run setup:tests` | Скачивает локальный Chromium для Playwright |
| `npm run test:smoke` | Запускает Smoke-тесты, проверку HyperFrames и аудит ИИ-клише |
| `npm run test:e2e` | Запускает E2E-сценарии в браузере |
| `npm run verify` | Полный прогон: `build` + `test:smoke` + `test:e2e` |

---

## Подробные гайды

- [Пошаговое руководство для учеников](./docs/HOW_TO_USE.md)
- [Шпаргалка промптов для агента](./docs/PROMPTS_CHEATSHEET.md)
- [Дизайн-система, шрифты и HyperFrames](./docs/DESIGN_SYSTEM.md)
- [Smoke и E2E тестирование](./docs/QA_SMOKE_AND_E2E.md)
