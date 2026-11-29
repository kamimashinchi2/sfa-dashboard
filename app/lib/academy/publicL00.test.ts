import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { V3_LEVELS } from "./generated/v3Manifest";
import { packPublicL00 } from "./publicL00";
import { getPrivateQuizBank } from "./server/privateQuizBanks";

const repo = join(dirname(fileURLToPath(import.meta.url)), "../../..");

describe("new student path", () => {
  it("keeps L00 public and serves the first quiz from the v3 bank", () => {
    expect(V3_LEVELS.find((row) => row.level === "L00")).toMatchObject({ public: true, graded: false, stage: 0 });
    const lessons = packPublicL00();
    expect(lessons).toHaveLength(6);
    expect(lessons.every((lesson) => lesson.id.startsWith("MCFX-L00-"))).toBe(true);
    const bank = getPrivateQuizBank("M1");
    expect(bank).toBeTruthy();
    expect(bank!.map((item) => item.id).every((id) => id.startsWith("L01-"))).toBe(true);
    expect(getPrivateQuizBank("M2")!.every((item) => item.id.startsWith("L02-"))).toBe(true);
  });

  it("does not pull locked chapter bodies into the public L00 screens", () => {
    const level = readFileSync(join(repo, "app/components/academy/L00Level.tsx"), "utf8");
    const chapter = readFileSync(join(repo, "app/components/academy/L00Chapter.tsx"), "utf8");
    const pack = readFileSync(join(repo, "app/lib/academy/publicL00.ts"), "utf8");
    for (const source of [level, chapter, pack]) {
      expect(source).not.toMatch(/v3Lessons|v3Chapters|v3Quizzes|answerKey/);
    }
  });
});
