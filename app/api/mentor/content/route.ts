import { noStoreJson, proxyToBridge } from "@/app/lib/academy/server/bridgeProxy";
import { resolveEntitlement } from "@/app/lib/academy/server/entitlements";
import {
  getPrivateAdvanced,
  getPrivateMission,
  getPrivateQuizBank,
  stageForQuizId,
} from "@/app/lib/academy/server/privateQuizBanks";
import { hydrateQuizAnswers } from "@/app/lib/academy/server/hydrateQuiz";
import { bilingual } from "@/app/lib/academy/server/publicErrors";
import { readSessionToken } from "@/app/lib/academy/server/sessionCookie";
import { newShuffleNonce, serveQuizAttempt } from "@/app/lib/academy/server/quizAttempt";
import { quizItemHmacKey } from "@/app/lib/academy/server/quizHmacKey";
import { stageNumberForId } from "@/app/lib/academy/publicCatalog";
import { homeworkForTrack } from "@/app/lib/academy/v3Lessons";
import type { Lesson } from "@/app/lib/academy/contracts";

/**
 * Authenticated lesson delivery.
 * Python authorize/<stage> runs before any lesson or quiz body is read into the response.
 * A student who is not allowed receives STAGE_LOCKED. An ADMIN on a locked stage may read
 * lesson text only (no quiz). An ADMIN on an allowed stage follows the normal student path.
 * Query params and headers cannot grant preview or bypass authorize.
 * Answer keys and rationale stay on the server.
 */

function lessonText(lesson: Lesson) {
  return {
    id: lesson.id,
    missionId: lesson.missionId,
    stages: lesson.stages,
    title: lesson.title,
    core: lesson.core,
    trap: lesson.trap,
    reality: lesson.reality,
    question: lesson.question,
    selfReviewRubric: lesson.selfReviewRubric,
    workedExample: lesson.workedExample,
    objectives: lesson.objectives,
    riskExample: lesson.riskExample,
    exercises: lesson.exercises?.map((row) => ({
      prompt: row.prompt,
      selfCheck: row.selfCheck,
    })),
    summary: lesson.summary,
    stub: lesson.stub,
  };
}

/** Role comes from the account row. A missing or non-ADMIN role is not a preview. */
async function bridgeIsAdmin(token: string): Promise<boolean> {
  const me = await proxyToBridge({
    method: "GET",
    flaskPath: "/api/v1/me",
    bearerToken: token,
  });
  if (!me.ok || me.result.status !== 200 || !me.result.body || typeof me.result.body !== "object") {
    return false;
  }
  return (me.result.body as { role?: unknown }).role === "ADMIN";
}

function adminPreview(missionId: string | null, moduleId: string | null) {
  if (missionId) {
    const mission = getPrivateMission(missionId);
    if (!mission) return noStoreJson({ error: "NOT_FOUND" }, 404);
    return noStoreJson({
      kind: "mission",
      id: mission.id,
      stages: mission.stages,
      title: mission.title,
      summary: mission.summary,
      lessons: mission.lessons.map(lessonText),
      preview: true,
    });
  }
  const mod = getPrivateAdvanced(moduleId!);
  if (!mod) return noStoreJson({ error: "NOT_FOUND" }, 404);
  return noStoreJson({
    kind: "advanced",
    id: mod.id,
    stages: mod.stages,
    title: mod.title,
    summary: mod.summary,
    lessons: mod.lessons.map(lessonText),
    preview: true,
  });
}
export async function GET(req: Request) {
  const url = new URL(req.url);
  const missionId = url.searchParams.get("missionId");
  const moduleId = url.searchParams.get("moduleId");
  const id = missionId || moduleId;
  if (!id || (missionId && moduleId)) {
    return noStoreJson({ error: "EXACT_ID_REQUIRED", ...bilingual("VALIDATION_FAILED") }, 400);
  }

  const stage = stageNumberForId(id) ?? stageForQuizId(id);
  if (stage == null) {
    return noStoreJson({ error: "UNKNOWN_ID" }, 404);
  }

  const token = await readSessionToken();
  if (!token) {
    return noStoreJson(
      {
        error: "UNAUTHORIZED",
        locked: true,
        ...bilingual("UNAUTHORIZED"),
        reason: {
          fa: "برای ادامه وارد شوید.",
          en: "Please sign in to continue.",
        },
      },
      401,
    );
  }

  const authorized = await proxyToBridge({
    method: "GET",
    flaskPath: `/api/v1/authorize/${stage}`,
    bearerToken: token,
  });
  if (!authorized.ok) {
    return noStoreJson(
      {
        error: authorized.code,
        locked: true,
        reason: {
          fa: "وضعیت دسترسی در دسترس نیست — محتوا قفل است.",
          en: "Entitlement unavailable — content locked (fail closed).",
        },
      },
      authorized.status,
    );
  }
  const authBody = authorized.result.body;
  const allowed =
    authorized.result.status === 200 &&
    !!authBody &&
    typeof authBody === "object" &&
    (authBody as { allowed?: unknown }).allowed === true &&
    (authBody as { stage?: unknown }).stage === stage;
  if (!allowed) {
    if (await bridgeIsAdmin(token)) {
      return adminPreview(missionId, moduleId);
    }
    const ent = await resolveEntitlement();
    const unlocked =
      ent.ok ? ent.entitlement.unlockedStage : undefined;
    return noStoreJson(
      {
        error: "STAGE_LOCKED",
        locked: true,
        requestedStage: stage,
        ...(unlocked != null ? { unlockedStage: unlocked } : {}),
        ...bilingual("STAGE_LOCKED"),
        reason: {
          fa: `هفته ${stage} هنوز باز نشده است. تأیید آزمون درس بعدی را باز نمی‌کند؛ فقط تمرین عملی مثبت مرحله را جلو می‌برد.`,
          en: `Week ${stage} is not unlocked yet. Quiz approval never unlocks the next lesson; a positive practical does.`,
        },
      },
      authorized.result.status === 401 ? 401 : 403,
    );
  }

  const ent = await resolveEntitlement();
  if (!ent.ok) {
    return noStoreJson(
      {
        error: ent.code,
        locked: true,
        reason: {
          fa: "وضعیت دسترسی در دسترس نیست — محتوا قفل است.",
          en: "Entitlement unavailable — content locked (fail closed).",
        },
      },
      ent.status,
    );
  }

  const bank = getPrivateQuizBank(id);
  if (!bank) return noStoreJson({ error: "NO_BANK" }, 404);
  const hydrated = hydrateQuizAnswers(bank);
  let served;
  try {
    served = serveQuizAttempt(hydrated, quizItemHmacKey(), newShuffleNonce());
  } catch {
    return noStoreJson({ error: "QUIZ_UNAVAILABLE", ...bilingual("QUIZ_UNAVAILABLE") }, 503);
  }
  const publicQuiz = served.quiz;

  if (missionId) {
    const mission = getPrivateMission(missionId);
    if (!mission) return noStoreJson({ error: "NOT_FOUND" }, 404);
    return noStoreJson({
      kind: "mission",
      id: mission.id,
      stages: mission.stages,
      title: mission.title,
      summary: mission.summary,
      practicalTask: mission.practicalTask,
      practicalPlan: mission.practicalPlan ?? null,
      lessons: mission.lessons,
      homework: homeworkForTrack(mission.id),
      quiz: publicQuiz,
      shuffleNonce: served.shuffleNonce,
      entitlement: ent.entitlement,
    });
  }

  const mod = getPrivateAdvanced(moduleId!);
  if (!mod) return noStoreJson({ error: "NOT_FOUND" }, 404);
  return noStoreJson({
    kind: "advanced",
    id: mod.id,
    stages: mod.stages,
    title: mod.title,
    summary: mod.summary,
    practicalTask: mod.practicalTask,
    practicalPlan: mod.practicalPlan ?? null,
    lessons: mod.lessons,
    homework: homeworkForTrack(mod.id),
    quiz: publicQuiz,
    shuffleNonce: served.shuffleNonce,
    entitlement: ent.entitlement,
  });
}
