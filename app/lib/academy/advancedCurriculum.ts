import type { AdvancedId, Lesson, PracticalPlan, StageId, Text } from "./contracts";
import type { QuizItem } from "./curriculum";
import { PLANS } from "./practicalPlans";
import { openingTrackTitle, packLessons } from "./v3Lessons";
import { v3QuizItemsForWeek } from "./weekQuizSource";

export type AdvancedModuleDef = {
  id: AdvancedId;
  stages: StageId[];
  title: Text;
  summary: Text;
  href: string;
  featureFlag: "advancedAssessedEnabled";
  lessons: Lesson[];
  quiz: QuizItem[];
  practicalTask: Text;
  practicalPlan?: PracticalPlan;
};

export const advancedModules: AdvancedModuleDef[] = [
  {
    id: "A6",
    stages: [6],
    title: {
      fa: "A6 — آزمایشگاه پژوهش",
      en: "A6 — Research Lab",
    },
    summary: {
      fa: "پیش‌ثبت ابطال‌پذیر، انضباط نشت/OOS، ارزیابی ناخالص در برابر خالص.",
      en: "Falsifiable preregistration, leakage/OOS discipline, gross vs net evaluation.",
    },
    href: "/academy/advanced/A6",
    featureFlag: "advancedAssessedEnabled",
    lessons: packLessons("L06", "A6"),
    quiz: v3QuizItemsForWeek("A6")!,
    practicalTask: PLANS.A6.practicalTask,
    practicalPlan: PLANS.A6.practicalPlan,
  },
  {
    id: "A7",
    stages: [7],
    title: openingTrackTitle("L07", "A7"),
    summary: PLANS.A7.summary!,
    href: "/academy/advanced/A7",
    featureFlag: "advancedAssessedEnabled",
    lessons: packLessons("L07", "A7"),
    quiz: v3QuizItemsForWeek("A7")!,
    practicalTask: PLANS.A7.practicalTask,
    practicalPlan: PLANS.A7.practicalPlan,
  },
  {
    id: "A8",
    stages: [8],
    title: openingTrackTitle("L08", "A8"),
    summary: {
      fa: "تز point-in-time، مشاهدات شرطی، ضدشواهد و بازبینی.",
      en: "Point-in-time release thesis, conditional observations, counterevidence and review.",
    },
    href: "/academy/advanced/A8",
    featureFlag: "advancedAssessedEnabled",
    lessons: packLessons("L08", "A8"),
    quiz: v3QuizItemsForWeek("A8")!,
    practicalTask: PLANS.A8.practicalTask,
    practicalPlan: PLANS.A8.practicalPlan,
  },
];

export function getAdvanced(id: string): AdvancedModuleDef | undefined {
  return advancedModules.find((m) => m.id === id);
}

export function advancedForStage(stage: StageId): AdvancedModuleDef[] {
  return advancedModules.filter((m) => m.stages.includes(stage));
}
