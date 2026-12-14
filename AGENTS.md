# Правила проекта (`AGENTS.md`)

Зеркало проектных правил для агентных харнессов, читающих `AGENTS.md` (Claude Code, Codex и др.). Основной документ: `GEMINI.md`.

1. **Минимум 20 вопросов до правок кода:** перед изменением `src/`, `public/` или `index.html` проведи интервью по `.agents/skills/site-brief-interview/SKILL.md` (5 раундов по 4–5 вопросов), запиши ответы в `brief/BRIEF.md`, проверь `npm run brief:check` (>= 20/24) и получи подтверждение пользователя для `status: approved`.
2. **Реальное фото и анимации HyperFrames:** обязательно запроси реальную фотографию владельца (`public/images/owner-photo.*`) и собери/адаптируй простые 6–10 секундные анимации на HyperFrames (`@hyperframes/player` + `public/hyperframes/`) по `.agents/skills/site-hyperframes-motion/SKILL.md`.
3. **Анти-слоп дизайн:** используй `.agents/skills/site-design-craft/SKILL.md` и его Pre-Flight чеклист (`.agents/skills/site-design-craft/references/preflight-checklist.md`). Запрещены длинные/короткие тире `—`/`–` в интерфейсе, дубли CTA, теги поверх фото и фейковые `<div>`-скриншоты.
4. **Локальная верификация:** после правок кода обязательно запускай `npm run verify` (`build` + `test:smoke` + `test:e2e`) по `.agents/skills/site-qa-smoke-e2e/SKILL.md`.
