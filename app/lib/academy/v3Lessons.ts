import type { AdvancedId, Lesson, MissionId, StageId, Text } from "./contracts";
import { V3_CHAPTERS } from "./generated/v3Chapters";
import { V3_HOMEWORK } from "./generated/v3Homework";
import { V3_LEVELS } from "./generated/v3Manifest";

export type PackHomework = {
  level: string;
  dailyTask: Text;
  groundingChapters: string[];
  checklist: Text[];
  fridayPlanRequired: boolean;
  riskDrill: Text | null;
  gaps: string[];
};

type ChapterRow = (typeof V3_CHAPTERS)[keyof typeof V3_CHAPTERS];

export function levelMeta(level: string) {
  return V3_LEVELS.find((row) => row.level === level) ?? null;
}

export function levelForTrack(id: string) {
  return (
    V3_LEVELS.find((row) => {
      if ("missionId" in row && row.missionId === id) return true;
      if ("advancedId" in row && row.advancedId === id) return true;
      return false;
    }) ?? null
  );
}

/** Chapter codes in manifest order. This is the week lesson list. */
export function chapterCodesForLevel(level: string): string[] {
  const row = levelMeta(level);
  return row ? [...row.chapters] : [];
}

export function chapterCodesForStage(stage: number): string[] {
  const row = V3_LEVELS.find((item) => item.stage === stage);
  return row ? [...row.chapters] : [];
}

function textOr(value: Text | undefined, fallback: Text): Text {
  return value ?? fallback;
}

function textList(value: readonly Text[] | null | undefined): Text[] | undefined {
  if (!value) return undefined;
  return value.map((item) => ({ fa: item.fa, en: item.en }));
}

export function packLessons(
  level: string,
  missionId: MissionId | AdvancedId | "L00",
): Lesson[] {
  const meta = levelMeta(level);
  if (!meta) return [];
  const empty: Text = { fa: "", en: "" };
  return meta.chapters.map((code) => {
    const chapter = V3_CHAPTERS[code as keyof typeof V3_CHAPTERS] as ChapterRow | undefined;
    if (!chapter) throw new Error(`MISSING_CHAPTER:${code}`);
    const gaps = [...chapter.gaps];
    return {
      id: chapter.code,
      missionId,
      stages: [meta.stage as StageId],
      title: chapter.title,
      core: chapter.body,
      trap: textOr("trap" in chapter ? chapter.trap : undefined, empty),
      reality: textOr("reality" in chapter ? chapter.reality : undefined, empty),
      question: chapter.question,
      selfReviewRubric: [...chapter.selfReviewRubric],
      workedExample: "workedExample" in chapter ? chapter.workedExample : undefined,
      objectives: "objectives" in chapter ? textList(chapter.objectives) : undefined,
      riskExample: "riskExample" in chapter ? chapter.riskExample : undefined,
      exercises:
        "exercises" in chapter && chapter.exercises
          ? chapter.exercises.map((row) => ({
              prompt: row.prompt,
              selfCheck: row.selfCheck,
            }))
          : undefined,
      summary: "summary" in chapter ? chapter.summary : undefined,
      sourceRefs: [...chapter.sourceRefs],
      gaps,
      enReviewed: chapter.enReviewed,
      stub: gaps.some((gap) => gap.startsWith("STUB")),
    };
  });
}

/**
 * First chapter the manifest lists for a level. manifest.json has no title field.
 * Returns null when that chapter is missing.
 */
export function openingChapterTitle(level: string): Text | null {
  const code = chapterCodesForLevel(level)[0];
  const chapter = code
    ? (V3_CHAPTERS[code as keyof typeof V3_CHAPTERS] as { title?: Text } | undefined)
    : undefined;
  if (!chapter?.title) return null;
  return { fa: chapter.title.fa, en: chapter.title.en };
}

/** Student-facing track title: the track id plus that opening chapter. */
export function openingTrackTitle(level: string, trackId: string): Text {
  const title = openingChapterTitle(level) ?? { fa: trackId, en: trackId };
  return { fa: `${trackId} — ${title.fa}`, en: `${trackId} — ${title.en}` };
}

export function homeworkForTrack(id: string): PackHomework | null {
  const level = levelForTrack(id);
  if (!level) return null;
  const row = V3_HOMEWORK[level.level as keyof typeof V3_HOMEWORK];
  if (!row) return null;
  return {
    level: row.level,
    dailyTask: row.dailyTask,
    groundingChapters: [...row.groundingChapters],
    checklist: [...row.checklist],
    fridayPlanRequired: row.fridayPlanRequired,
    riskDrill: row.riskDrill,
    gaps: [...row.gaps],
  };
}
