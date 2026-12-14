import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '../..');
export const DEFAULT_BRIEF_PATH = path.join(REPO_ROOT, 'brief', 'BRIEF.md');
export const REQUIRED_ANSWERS = 20;

const PLACEHOLDER_RE = /^(_?не заполнено_?|не заполнено|tbd|todo|n\/a|\.\.\.|-|—|–)$/i;

export function parseBrief(briefPath = DEFAULT_BRIEF_PATH) {
  if (!fs.existsSync(briefPath)) {
    return {
      filePath: briefPath,
      exists: false,
      status: 'missing',
      requiredCount: REQUIRED_ANSWERS,
      totalCount: 24,
      answeredCount: 0,
      answeredIds: [],
      missingIds: Array.from({ length: 24 }, (_, idx) => `Q${String(idx + 1).padStart(2, '0')}`),
      hasRealPhotoAnswer: false,
      hasHyperframesAnswer: false,
      isReady: false,
    };
  }

  const raw = fs.readFileSync(briefPath, 'utf8');
  const frontmatterMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const frontmatter = frontmatterMatch ? frontmatterMatch[1] : '';
  const statusMatch = frontmatter.match(/^status:\s*([a-zA-Z0-9_-]+)/m);
  const status = statusMatch ? statusMatch[1].trim().toLowerCase() : 'draft';

  const questionRegex = /^### (Q\d{2})\.[\s\S]*?(?=^### Q\d{2}\.|^---$|^## )/gm;
  const answeredIds = [];
  const missingIds = [];
  let totalCount = 0;

  for (const match of raw.matchAll(questionRegex)) {
    totalCount += 1;
    const qId = match[1];
    const block = match[0];
    const answerMatch = block.match(/-\s*\*\*Ответ:\*\*\s*([\s\S]*)$/);
    const answerText = answerMatch ? answerMatch[1].trim() : '';

    const normalized = answerText.replace(/\s+/g, ' ').trim();
    const isValid = normalized.length >= 3 && !PLACEHOLDER_RE.test(normalized);

    if (isValid) {
      answeredIds.push(qId);
    } else {
      missingIds.push(qId);
    }
  }

  const answeredCount = answeredIds.length;
  const hasRealPhotoAnswer = answeredIds.includes('Q10');
  const hasHyperframesAnswer = answeredIds.includes('Q21');
  const isReady = status === 'approved' && answeredCount >= REQUIRED_ANSWERS;

  return {
    filePath: briefPath,
    exists: true,
    status,
    requiredCount: REQUIRED_ANSWERS,
    totalCount: totalCount || 24,
    answeredCount,
    answeredIds,
    missingIds,
    hasRealPhotoAnswer,
    hasHyperframesAnswer,
    isReady,
  };
}
