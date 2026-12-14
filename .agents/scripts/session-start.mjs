import { parseBrief } from './brief-parser.mjs';

function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', () => resolve(''));
  });
}

async function main() {
  await readStdin();
  const brief = parseBrief();

  const statusText = brief.isReady
    ? `Бриф утверждён (status: approved, ответов: ${brief.answeredCount}/${brief.totalCount}). Правки src/, public/ и index.html разрешены.`
    : `Интервью-гейт АКТИВЕН: brief/BRIEF.md сейчас в статусе "${brief.status}", заполнено ${brief.answeredCount}/${brief.requiredCount} обязательных вопросов. Запись в src/, public/ и index.html заблокирована. Если пользователь просит сделать или переделать сайт, начни с .agents/skills/site-brief-interview/SKILL.md: задай минимум 20 вопросов по 4-5 за раунд, обязательно запроси реальную фотографию владельца (Q10) и идеи анимаций на HyperFrames (Q21).`;

  process.stdout.write(
    JSON.stringify({
      injectSteps: [
        {
          systemMessage: {
            systemMessage: statusText,
          },
        },
      ],
    }),
  );
}

main().catch(() => {
  process.stdout.write(JSON.stringify({ injectSteps: [] }));
});
