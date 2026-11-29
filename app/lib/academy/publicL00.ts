import type { Lesson, Text } from "./contracts";
import { L00_CHAPTERS } from "./generated/v3PublicL00";

const empty: Text = { fa: "", en: "" };

/**
 * Public L00 lessons only. Do not import the full chapter pack here:
 * that module also contains locked M1–A8 bodies.
 */
export function packPublicL00(): Lesson[] {
  return L00_CHAPTERS.map((chapter) => {
    const gaps = [...chapter.gaps];
    return {
      id: chapter.code,
      missionId: "L00",
      stages: [0],
      title: chapter.title,
      core: chapter.body,
      trap: empty,
      reality: empty,
      question: chapter.question,
      selfReviewRubric: chapter.selfReviewRubric.map((item) => ({ fa: item.fa, en: item.en })),
      workedExample: "workedExample" in chapter ? chapter.workedExample : undefined,
      objectives: "objectives" in chapter ? chapter.objectives.map((item) => ({ fa: item.fa, en: item.en })) : undefined,
      riskExample: "riskExample" in chapter ? chapter.riskExample : undefined,
      exercises:
        "exercises" in chapter
          ? chapter.exercises.map((row) => ({ prompt: row.prompt, selfCheck: row.selfCheck }))
          : undefined,
      summary: "summary" in chapter ? chapter.summary : undefined,
      sourceRefs: [...chapter.sourceRefs],
      gaps,
      enReviewed: chapter.enReviewed,
      stub: gaps.some((gap) => gap.startsWith("STUB")),
    };
  });
}
