import "server-only";
/**
 * Full quiz banks WITH answers — server-only.
 * Never import from client components. The current week bank is the v3 quiz.
 * The previous bank stays available for attempts already submitted.
 */
import type { QuizItem } from "../curriculum";
import { getMission, missions } from "../curriculum";
import { getAdvanced, advancedModules } from "../advancedCurriculum";
import { bridgeStageForId } from "../publicCatalog";
import { A6_QUIZ, A7_QUIZ, A8_QUIZ, M1_QUIZ, M2_QUIZ, M3_QUIZ, M4_QUIZ, M5_QUIZ } from "../weekQuizzes";
import { hydrateQuizAnswers } from "./hydrateQuiz";

/** Previous week bank. New quizzes render v3; these ids still grade. */
const LEGACY_QUIZZES: Record<string, QuizItem[]> = {
  M1: M1_QUIZ,
  M2: M2_QUIZ,
  M3: M3_QUIZ,
  M4: M4_QUIZ,
  M5: M5_QUIZ,
  A6: A6_QUIZ,
  A7: A7_QUIZ,
  A8: A8_QUIZ,
};

export function getPrivateQuizBank(quizId: string): QuizItem[] | null {
  const m = getMission(quizId);
  if (m) return hydrateQuizAnswers(m.quiz);
  const a = getAdvanced(quizId);
  if (a) return hydrateQuizAnswers(a.quiz);
  return null;
}

export function getLegacyQuizBank(quizId: string): QuizItem[] | null {
  const items = LEGACY_QUIZZES[quizId];
  if (!items) return null;
  return hydrateQuizAnswers(items);
}

export function listPrivateQuizBanks(): { quizId: string; items: QuizItem[] }[] {
  const out: { quizId: string; items: QuizItem[] }[] = [];
  for (const m of missions)
    out.push({ quizId: m.id, items: hydrateQuizAnswers(m.quiz) });
  for (const a of advancedModules)
    out.push({ quizId: a.id, items: hydrateQuizAnswers(a.quiz) });
  return out;
}

export function getPrivateMission(missionId: string) {
  return getMission(missionId);
}

export function getPrivateAdvanced(moduleId: string) {
  return getAdvanced(moduleId);
}

/** Bridge stage 1..8 for a quiz/mission id (contracts.py). */
export function stageForQuizId(quizId: string): number | null {
  return bridgeStageForId(quizId);
}
