import path from 'node:path';
import { DEFAULT_BRIEF_PATH, REPO_ROOT, parseBrief } from './brief-parser.mjs';

const customArg = process.argv[2];
const targetPath = customArg ? path.resolve(REPO_ROOT, customArg) : DEFAULT_BRIEF_PATH;
const result = parseBrief(targetPath);

console.log(`Бриф: ${path.relative(REPO_ROOT, result.filePath)}`);
console.log(`Статус: ${result.status}`);
console.log(`Ответов заполнено: ${result.answeredCount} из ${result.totalCount} (минимум требуется ${result.requiredCount})`);
console.log(`Реальное фото (Q10): ${result.hasRealPhotoAnswer ? 'да' : 'нет'}`);
console.log(`Анимации HyperFrames (Q21): ${result.hasHyperframesAnswer ? 'да' : 'нет'}`);

if (result.missingIds.length > 0) {
  console.log(`Не заполнены: ${result.missingIds.join(', ')}`);
}

if (result.isReady) {
  console.log('ИТОГ: Гейт открыт, можно изменять src/, public/ и index.html.');
  process.exit(0);
} else {
  console.log('ИТОГ: Гейт ЗАКРЫТ. Проведите интервью (минимум 20 вопросов) и переведите статус в approved.');
  process.exit(1);
}
