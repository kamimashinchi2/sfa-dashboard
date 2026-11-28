import { describe, expect, it } from "vitest";
import type { QuizItem } from "./curriculum";
import { getMission } from "./curriculum";
import { scoreQuiz } from "./grading";
import { getLegacyQuizBank, getPrivateQuizBank } from "./server/privateQuizBanks";
import { serveQuizAttempt } from "./server/quizAttempt";
import { M1_QUIZ } from "./weekQuizzes";
import { WEEK_V3_LEVEL, v3LevelForWeek } from "./weekQuizSource";

const SECRET = "k".repeat(48);

function answered(items: QuizItem[], wrong = false): Record<string, number | string | number[]> {
  const answers: Record<string, number | string | number[]> = {};
  for (const item of items) {
    if (!wrong) {
      answers[item.id] = item.kind === "numeric" ? String(item.answer) : (item.answer as number | number[]);
      continue;
    }
    if (item.kind === "mc" && typeof item.answer === "number") answers[item.id] = item.answer === 0 ? 1 : 0;
    else if (item.kind === "mc") answers[item.id] = [];
    else if (item.kind === "numeric") answers[item.id] = "0";
    else answers[item.id] = [];
  }
  return answers;
}

describe("weekly quizzes serve the v3 bank", () => {
  it("renders L01 items for M1 without answers", () => {
    const mission = getMission("M1");
    expect(mission).toBeTruthy();
    expect(v3LevelForWeek("M1")).toBe("L01");
    expect(Object.values(WEEK_V3_LEVEL)).toEqual(["L01", "L02", "L03", "L04", "L05", "L06", "L07", "L08"]);
    expect(v3LevelForWeek("L00")).toBeNull();
    const ids = mission!.quiz.map((item) => item.id);
    expect(ids).toHaveLength(10);
    expect(ids.every((id) => id.startsWith("L01-"))).toBe(true);
    expect(JSON.stringify(mission!.quiz)).not.toMatch(/"answer"/);

    const bank = getPrivateQuizBank("M1");
    expect(bank).toBeTruthy();
    const served = serveQuizAttempt(bank!, SECRET, "a".repeat(32));
    expect(served.quiz.map((item) => item.id).sort()).toEqual([...ids].sort());
    for (const item of served.quiz) {
      expect(item).not.toHaveProperty("answer");
      expect(JSON.stringify(item)).not.toMatch(/"answer"|"rationale"|"correctAnswer"/);
    }
  });

  it("scores a correct v3 submission at 100 and a wrong one lower", () => {
    const bank = getPrivateQuizBank("M1")!;
    expect(bank.every((item) => item.answer !== undefined)).toBe(true);
    const correct = answered(bank);
    const wrong = answered(bank, true);
    expect(scoreQuiz(bank, correct, { touchedIds: Object.keys(correct) }).score).toBe(100);
    expect(scoreQuiz(bank, wrong, { touchedIds: Object.keys(wrong) }).score).toBeLessThan(100);
  });

  it("still scores an attempt submitted against the old bank", () => {
    const legacy = getLegacyQuizBank("M1");
    expect(legacy).toBeTruthy();
    expect(legacy!.map((item) => item.id)).toEqual(M1_QUIZ.map((item) => item.id));
    expect(legacy![0]!.id).toBe("M1-Q1");
    expect(legacy!.every((item) => item.id.startsWith("M1-"))).toBe(true);
    const answers = answered(legacy!);
    expect(scoreQuiz(legacy!, answers, { touchedIds: Object.keys(answers) }).score).toBe(100);
  });

  it("scores numeric ints, numeric strings, multi-select lists, and order lists", () => {
    const items: QuizItem[] = [
      {
        id: "n-int",
        kind: "numeric",
        prompt: { en: "n", fa: "n" },
        rationale: { en: "r", fa: "r" },
        remediationTopic: "t",
        answer: 100,
      },
      {
        id: "n-str",
        kind: "numeric",
        prompt: { en: "n", fa: "n" },
        rationale: { en: "r", fa: "r" },
        remediationTopic: "t",
        answer: "1.50",
      },
      {
        id: "multi",
        kind: "mc",
        prompt: { en: "n", fa: "n" },
        options: [
          { en: "a", fa: "a" },
          { en: "b", fa: "b" },
          { en: "c", fa: "c" },
        ],
        rationale: { en: "r", fa: "r" },
        remediationTopic: "t",
        answer: [0, 2],
      },
      {
        id: "ord",
        kind: "order",
        prompt: { en: "n", fa: "n" },
        options: [
          { en: "a", fa: "a" },
          { en: "b", fa: "b" },
          { en: "c", fa: "c" },
        ],
        rationale: { en: "r", fa: "r" },
        remediationTopic: "t",
        answer: [1, 0, 2],
      },
    ];
    const correct = { "n-int": "۱۰۰", "n-str": "1.5", multi: [2, 0], ord: [1, 0, 2] };
    expect(scoreQuiz(items, correct, { touchedIds: Object.keys(correct) }).score).toBe(100);
    const wrong = { ...correct, ord: [0, 1, 2] };
    expect(scoreQuiz(items, wrong, { touchedIds: Object.keys(wrong) }).score).toBeLessThan(100);
  });
});
