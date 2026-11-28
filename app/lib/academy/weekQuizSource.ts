import type { QuizItem } from "./curriculum";
import { V3_QUIZZES } from "./generated/v3Quizzes";

/** Weekly quiz ids students submit. L00 is public and has no quiz. */
export const WEEK_V3_LEVEL = {
  M1: "L01",
  M2: "L02",
  M3: "L03",
  M4: "L04",
  M5: "L05",
  A6: "L06",
  A7: "L07",
  A8: "L08",
} as const;

export type WeekQuizId = keyof typeof WEEK_V3_LEVEL;

export function v3LevelForWeek(weekId: string): (typeof WEEK_V3_LEVEL)[WeekQuizId] | null {
  if (weekId in WEEK_V3_LEVEL) return WEEK_V3_LEVEL[weekId as WeekQuizId];
  return null;
}

/** Public v3 items for a week. Answers stay in the server key. */
export function v3QuizItemsForWeek(weekId: string): QuizItem[] | null {
  const level = v3LevelForWeek(weekId);
  if (!level) return null;
  const quiz = V3_QUIZZES[level];
  return quiz.items.map((item) => {
    const options = "options" in item ? item.options : undefined;
    return {
      id: item.id,
      kind: item.kind,
      prompt: { en: item.prompt.en, fa: item.prompt.fa },
      ...(options ? { options: options.map((option) => ({ en: option.en, fa: option.fa })) } : {}),
      rationale: { en: item.rationale.en, fa: item.rationale.fa },
      remediationTopic: item.remediationTopic,
    };
  });
}
