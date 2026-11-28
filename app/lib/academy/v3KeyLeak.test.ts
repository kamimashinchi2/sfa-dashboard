import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { advancedModules } from "./advancedCurriculum";
import { missions } from "./curriculum";
import { V3_HOMEWORK } from "./generated/v3Homework";
import { V3_LEVELS } from "./generated/v3Manifest";
import { V3_QUIZZES } from "./generated/v3Quizzes";
import { homeworkForTrack, packLessons } from "./v3Lessons";
import { serveQuizAttempt } from "./server/quizAttempt";
import { getPrivateQuizBank } from "./server/privateQuizBanks";
import { V3_QUIZ_ANSWER_KEY } from "./server/v3AnswerKeyData";

const FORBIDDEN = ["answer", "answers", "correct", "correctAnswer", "correctIndex", "key", "solution"];
const repo = join(dirname(fileURLToPath(import.meta.url)), "../../..");

function walkKeys(value: unknown, visit: (name: string) => void) {
  if (Array.isArray(value)) value.forEach((item) => walkKeys(item, visit));
  else if (value && typeof value === "object") {
    for (const [name, child] of Object.entries(value)) {
      visit(name);
      walkKeys(child, visit);
    }
  }
}

describe("v3 keys stay on the server", () => {
  it("loads the reviewed chapter counts and public quizzes without answers", () => {
    const expected: Record<string, number> = {
      L00: 6,
      L01: 6,
      L02: 6,
      L03: 12,
      L04: 8,
      L05: 6,
      L06: 8,
      L07: 6,
      L08: 6,
    };
    expect(V3_LEVELS.map((row) => row.level)).toEqual(Object.keys(expected));
    for (const row of V3_LEVELS) {
      expect(row.chapters.length, row.level).toBe(expected[row.level]);
      expect(packLessons(row.level, row.level === "L00" ? "L00" : "M1").length).toBe(expected[row.level]);
    }
    expect(Object.keys(V3_QUIZZES)).toEqual(["L01", "L02", "L03", "L04", "L05", "L06", "L07", "L08"]);
    for (const [level, quiz] of Object.entries(V3_QUIZZES)) {
      expect(quiz.items.length, level).toBe(10);
      const forbidden: string[] = [];
      walkKeys(quiz, (name) => {
        if (FORBIDDEN.includes(name)) forbidden.push(name);
      });
      expect(forbidden, level).toEqual([]);
    }
    expect(V3_LEVELS.find((row) => row.level === "L00")).toMatchObject({ public: true, graded: false });
  });

  it("does not put v3 answer values in public files, lesson payloads, or served quizzes", () => {
    const keyFile = readFileSync(join(repo, "app/lib/academy/server/v3AnswerKeyData.ts"), "utf8");
    expect(keyFile.startsWith('import "server-only"')).toBe(true);
    expect(Object.keys(V3_QUIZ_ANSWER_KEY)).toHaveLength(80);

    const tracked = execFileSync("git", ["ls-files", "content/v3/keys"], { cwd: repo, encoding: "utf8" });
    expect(tracked.trim()).toBe("");

    const quizDir = join(repo, "content/v3/quizzes");
    const publicTexts = readdirSync(quizDir).map((name) => readFileSync(join(quizDir, name), "utf8"));
    for (const text of publicTexts) {
      const forbidden: string[] = [];
      walkKeys(JSON.parse(text), (name) => {
        if (FORBIDDEN.includes(name)) forbidden.push(name);
      });
      expect(forbidden).toEqual([]);
    }

    const served = ["M1", "M2", "M3", "M4", "M5", "A6", "A7", "A8"].map((id) => {
      const bank = getPrivateQuizBank(id);
      expect(bank).not.toBeNull();
      return serveQuizAttempt(bank!, "k".repeat(48), "a".repeat(32));
    });
    const student = JSON.stringify({
      missions: missions.map((mission) => ({
        lessons: mission.lessons,
        homework: homeworkForTrack(mission.id),
      })),
      advanced: advancedModules.map((mod) => ({
        lessons: mod.lessons,
        homework: homeworkForTrack(mod.id),
      })),
      homework: V3_HOMEWORK,
      quizzes: V3_QUIZZES,
      served: served.map((row) => row.quiz),
      l00: packLessons("L00", "L00"),
    });
    for (const item of served.flatMap((row) => row.quiz)) {
      expect(item).not.toHaveProperty("answer");
      expect(JSON.stringify(item)).not.toMatch(/"answer"|"correctAnswer"|"correctIndex"/);
    }
    const teaching = JSON.stringify({
      missions: missions.map((mission) => mission.lessons),
      advanced: advancedModules.map((mod) => mod.lessons),
      homework: V3_HOMEWORK,
      l00: packLessons("L00", "L00"),
    });
    const quizPublic = publicTexts
      .map((text) => JSON.stringify(JSON.parse(text), (key, value) => (FORBIDDEN.includes(key) ? undefined : value)))
      .join("\n");
    const servedQuiz = JSON.stringify(served.map((row) => row.quiz));
    const leaked: string[] = [];
    for (const [id, value] of Object.entries(V3_QUIZ_ANSWER_KEY)) {
      const serialized = JSON.stringify(value);
      if (serialized.length < 3) continue;
      if (teaching.includes(serialized) || quizPublic.includes(serialized) || servedQuiz.includes(serialized)) continue;
      if (publicTexts.some((text) => text.includes(serialized)) || servedQuiz.includes(serialized)) leaked.push(id);
    }
    expect(leaked).toEqual([]);
    expect(student.includes("V3_QUIZ_ANSWER_KEY")).toBe(false);
  });
});
