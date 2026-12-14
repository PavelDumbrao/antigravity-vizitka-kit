import path from 'node:path';
import { REPO_ROOT, parseBrief } from './brief-parser.mjs';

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

function extractTargetPath(payload) {
  const args = payload?.toolCall?.args ?? {};
  return (
    args.Path ||
    args.TargetFile ||
    args.path ||
    args.file_path ||
    args.filePath ||
    ''
  );
}

function isProtectedCodePath(rawTarget) {
  if (!rawTarget || typeof rawTarget !== 'string') return false;
  const resolved = path.isAbsolute(rawTarget)
    ? path.resolve(rawTarget)
    : path.resolve(REPO_ROOT, rawTarget);
  const relative = path.relative(REPO_ROOT, resolved).replace(/\\/g, '/');

  if (relative.startsWith('..')) return false;
  return (
    relative === 'index.html' ||
    relative.startsWith('src/') ||
    relative.startsWith('public/')
  );
}

async function main() {
  const rawInput = await readStdin();
  let payload = {};
  try {
    payload = rawInput ? JSON.parse(rawInput) : {};
  } catch {
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
    return;
  }

  const target = extractTargetPath(payload);
  if (!isProtectedCodePath(target)) {
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
    return;
  }

  const brief = parseBrief();
  if (brief.isReady) {
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
    return;
  }

  const reason = [
    `Интервью-гейт заблокировал правку "${target}".`,
    `Сейчас в brief/BRIEF.md статус "${brief.status}" и заполнено ${brief.answeredCount}/${brief.requiredCount} обязательных вопросов.`,
    'Сначала проведи интервью по .agents/skills/site-brief-interview/SKILL.md (минимум 20 вопросов по 4-5 штук за раунд),',
    'обязательно запроси реальную фотографию владельца (Q10) и сценарий простых анимаций HyperFrames (Q21),',
    'получи подтверждение пользователя и переведи brief/BRIEF.md в status: approved.',
  ].join(' ');

  process.stdout.write(JSON.stringify({ decision: 'deny', reason }));
}

main().catch(() => {
  process.stdout.write(JSON.stringify({ decision: 'allow' }));
});
