---
name: site-hyperframes-motion
description: >-
  Use when adding or customizing simple animated HyperFrames scenes (@hyperframes/player) for
  the business card website in public/hyperframes/ and MotionShowcaseSection.tsx.
---

# Site HyperFrames Motion (простые живые анимации на сайте)

HyperFrames (`heygen-com/hyperframes`) позволяет делать лёгкие, чёткие кодовые анимации на обычном HTML + CSS + GSAP и проигрывать их прямо внутри сайта через веб-компонент `<hyperframes-player>` (`@hyperframes/player`) — без тяжёлых MP4-файлов на десятки мегабайт и с возможностью рендера в MP4 по желанию.

## Когда использовать
- Нужно оживить сайт-визитку простыми, понятными 6–10 секундными анимациями: презентация специалиста, 3 шага работы, живая карточка процесса или анимированные цифры результатов.
- Пользователь просит: «Добавь простые анимации на HyperFrames», «Обнови сцену в блоке анимаций», «Сделай интро на HyperFrames под мой проект».

## Когда НЕ использовать
- Для простых hover-эффектов кнопок или плавного скролла страницы (для этого уже есть CSS transitions и `src/hooks/useSiteMotion.ts`).
- Для длинных роликов со сложным монтажом на несколько минут.

## Жёсткий контракт HyperFrames-композиции
Готовая композиция лежит в `public/hyperframes/<slug>/index.html` (пример: `public/hyperframes/intro-motion/index.html`). Соблюдай 7 правил:

1. **Корневой контейнер:**
   - `#root` должен иметь `data-composition-id="<slug>"`, `data-start="0"`, `data-duration="8"` (6–10 секунд оптимально), `data-width="1280"`, `data-height="720"`.
2. **Локальный GSAP без внешнего интернета:**
   - Подключай локальную копию `./gsap.min.js` (она уже скопирована из `node_modules/gsap/dist/gsap.min.js`).
3. **Регистрация таймлайна:**
   ```js
   window.__timelines = window.__timelines || {};
   const tl = gsap.timeline({ paused: true });
   // ... анимации tl.fromTo(...) с явными секундами ...
   window.__timelines['intro-motion'] = tl;
   ```
4. **Детерминированность:**
   - Используй `tl.fromTo(...)` вместо `tl.from(...)`, чтобы при перемотке и цикле кадры не съезжали.
   - Никаких `Date.now()`, `Math.random()`, `repeat: -1` и сетевых запросов внутри композиции.
5. **Единая палитра и ноль тире:**
   - Используй цвета из `src/styles/tokens.css` (палитру сайта пользователя).
   - Никаких длинных тире `—` и коротких тире `–` внутри текстов анимации.
6. **Поддержка `prefers-reduced-motion: reduce`:**
   - В `src/components/MotionShowcaseSection.tsx` при `prefers-reduced-motion: reduce` атрибут `autoplay` отключается, чтобы не нарушать доступность.
7. **Проверка:**
   - После правки композиции обязательно запусти `npm run verify` — `tests/smoke.spec.ts` проверяет статус `200` для `/hyperframes/.../index.html` и реальные размеры `<hyperframes-player>`.
   - По желанию можно установить официальный скилл/CLI HyperFrames (`npx skills add heygen-com/hyperframes`) и отрендерить сцену в MP4 для соцсетей: `npx hyperframes render public/hyperframes/intro-motion/index.html`.

## Сценарий для сайта ученика (2–3 простых такта, 8 секунд)
- **Такт 1 (0.0–2.7s):** Имя/роль владельца + главное обещание ценности (1 короткий заголовок + 1 строка подзаголовка).
- **Такт 2 (2.6–5.5s):** 3 карточки ключевых этапов работы или 3 главные услуги.
- **Такт 3 (5.4–8.0s):** 3 честные цифры результатов или призыв к действию.

## Авторство и история правок
| Дата | Харнесс · модель | Что сделано |
|---|---|---|
| 14.12.2026 | Antigravity · Gemini 4 Neon | Создан воркспейс-скилл по простым анимациям на HyperFrames (`@hyperframes/player`) |
