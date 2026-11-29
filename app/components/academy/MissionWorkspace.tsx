"use client";

import { useState } from "react";
import type { Attempt, MissionId, RiskStatus } from "../../lib/academy/contracts";
import { ASSESSMENT_CRITERIA_VERSION } from "../../lib/academy/assessmentVersion";
import { t } from "../../lib/academy/dictionary";
import { evaluateReadiness } from "../../lib/academy/grading";
import {
  latestValidAttempt,
  resolveMissionAccess,
} from "../../lib/academy/unlock";
import type { AuthorizedContent } from "../../lib/academy/useAuthorizedContent";
import ContentGate from "./ContentGate";
import MicroLesson from "./MicroLesson";
import QuizGate from "./QuizGate";
import SetupValidator from "./SetupValidator";
import MacroTransmissionBuilder from "./MacroTransmissionBuilder";
import RiskGridCalculator from "./RiskGridCalculator";
import JournalBuilder from "./JournalBuilder";
import PracticalPlanBlock from "./PracticalPlanBlock";
import { useServerResponses } from "../../lib/academy/stageResponses";
import { useProgress } from "./ProgressProvider";

function MissionBody({
  content,
}: {
  content: AuthorizedContent;
  refresh: () => void;
}) {
  const mission = content;
  const { progress, recordAttempt } = useProgress();
  const locale = progress.locale;
  const preview = content.preview === true;
  useServerResponses(preview ? undefined : content.stages[0], content.id);

  const access = resolveMissionAccess(progress, mission.id as MissionId);
  // The server already authorized this lesson body. Local XP cannot lock it
  // into a preview or unlock a stage Python did not return.
  const readOnly = false;
  void access;

  const saved = latestValidAttempt(progress, mission.id as MissionId);

  const lessonDone = Boolean(saved);
  const [quizScore, setQuizScore] = useState<number | null>(
    () => saved?.quizScore ?? null,
  );
  const [taskComplete] = useState(
    () => saved?.taskComplete ?? false,
  );
  const freeTextSubmitted = Boolean(saved);
  const [riskStatus, setRiskStatus] = useState<RiskStatus | null>(
    () => saved?.riskStatus ?? null,
  );
  const [sizerOpen, setSizerOpen] = useState(false);
  const [weakTopics, setWeakTopics] = useState<string[]>(
    () => saved?.weakTopics ?? [],
  );

  const needsRisk = mission.id === "M1" || mission.id === "M3";
  const effectiveRisk = needsRisk ? riskStatus : null;

  const persistAttempt = (
    score: number,
    topics: string[],
    overrides?: Partial<Attempt>,
  ) => {
    if (readOnly) return;
    const taskOk =
      overrides?.taskComplete ??
      taskComplete;
    const gate = evaluateReadiness({
      quizScore: score,
      taskComplete: taskOk,
      riskStatus: effectiveRisk,
      freeTextSubmitted: freeTextSubmitted || lessonDone,
      missionRequiresRisk: needsRisk,
    });
    const { id: _ignoredId, ...restOverrides } = overrides ?? {};
    void _ignoredId;
    const attempt: Attempt = {
      id: `${mission.id}-v${ASSESSMENT_CRITERIA_VERSION}-latest`,
      missionId: mission.id as MissionId,
      scenarioVersion: 1,
      quizScore: score,
      numericPass: gate.numericPass,
      taskComplete: taskOk,
      riskStatus: gate.riskStatus,
      readiness: gate.readiness,
      weakTopics: [...new Set(topics)],
      assessmentCriteriaVersion: ASSESSMENT_CRITERIA_VERSION,
      practicalEvidence:
        restOverrides.practicalEvidence ?? saved?.practicalEvidence ?? null,
      ...restOverrides,
    };
    recordAttempt(attempt);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-6 py-10 sm:px-8">
      <header>
        {preview ? (
          <p className="border border-gold/50 bg-ink/60 px-3 py-2 text-sm text-gold-soft" data-testid="admin-preview-banner">
            {locale === "fa" ? "پیش‌نمایش مدیر – فقط خواندنی" : "Admin preview – read only"}
          </p>
        ) : null}
        <h1 className="mt-2 font-display text-4xl text-paper">
          {t(mission.title, locale)}
        </h1>
        <p className="mt-3 max-w-3xl text-fog">{t(mission.summary, locale)}</p>
      </header>

      {mission.lessons.some((lesson) => lesson.stub) ? (
        <p className="border border-gold/40 px-3 py-2 text-sm text-gold-soft">
          {locale === "fa"
            ? "STUB — این فصل‌ها نمونه هستند و با بسته اصلی جایگزین می‌شوند."
            : "STUB — these chapters are placeholders and will be replaced by the real pack."}
        </p>
      ) : null}
      <div className="space-y-8">
        {mission.lessons.map((lesson) => (
          <MicroLesson key={lesson.id} lesson={lesson} />
        ))}
      </div>
      {mission.homework ? (
        <section className="space-y-2 border border-line bg-ink/30 p-5">
          <h2 className="font-display text-2xl text-paper">
            {locale === "fa" ? "کار روزانه" : "Daily task"}
          </h2>
          <p className="text-sm text-fog">{t(mission.homework.dailyTask, locale)}</p>
        </section>
      ) : null}

      {preview ? null : (
      <section className="space-y-3 border border-line bg-ink/30 p-5">
        <h2 className="font-display text-2xl text-paper">
          {locale === "fa" ? "تمرین عملی" : "Practical task"}
        </h2>
        <p className="text-sm text-fog">{t(mission.practicalTask, locale)}</p>
        {mission.practicalPlan ? (
          <PracticalPlanBlock plan={mission.practicalPlan} locale={locale} stage={mission.stages[0]} />
        ) : null}
        <div className="space-y-2 border border-dashed border-line p-3" data-testid="optional-warmup">
          <p className="text-xs text-gold-soft">
            {locale === "fa"
              ? "گرم‌کردن اختیاری، بدون نمره. کار نمره‌دار گزارش روزانه و بارگذاری جمعه است."
              : "Optional warm-up, not graded. The graded work is the daily log and the Friday upload."}
          </p>
        {mission.id === "M2" || mission.id === "M3" ? (
          <SetupValidator
            readOnly={readOnly}
            onPracticalResult={() => {
              /* Optional warm-up. It does not complete the week or unlock anything. */
            }}
          />
        ) : null}
        {mission.id === "M4" ? (
          <MacroTransmissionBuilder
            readOnly={readOnly}
            onAssessedScore={() => {
              /* Optional warm-up. Macro practice is not the graded practical. */
            }}
          />
        ) : null}
        {mission.id === "M5" ? <JournalBuilder readOnly={readOnly} /> : null}
        {mission.id === "M1" || mission.id === "M3" ? (
          <button
            type="button"
            className="min-h-11 border border-gold/50 px-4 text-sm text-gold-soft"
            disabled={readOnly}
            onClick={() => setSizerOpen(true)}
          >
            Open Risk Grid
          </button>
        ) : null}
        </div>
      </section>
      )}

      {preview || !mission.quiz || !mission.shuffleNonce ? null : (
      <QuizGate
        items={mission.quiz}
        quizId={mission.id}
        shuffleNonce={mission.shuffleNonce}
        readOnly={readOnly}
        mode={readOnly ? "READ_ONLY_PREVIEW" : "ASSESSED"}
        initialScore={quizScore}
        onScored={(score, topics, detailed) => {
          setQuizScore(score);
          setWeakTopics(topics);
          if (typeof score !== "number") return;
          persistAttempt(score, topics, { id: detailed.attemptId });
        }}
      />
      )}

      {saved?.archivedLegacy ? (
        <p className="border border-line bg-ink/40 p-3 text-sm text-gold-soft">
          {locale === "fa"
            ? "تلاش بایگانی‌شدهٔ قدیمی — نیاز به ارزیابی مجدد."
            : "Archived legacy attempt, reassessment required."}
        </p>
      ) : null}

      {preview ? null : (
      <RiskGridCalculator
        open={sizerOpen}
        onClose={() => setSizerOpen(false)}
        missionId={mission.id}
        onResult={(r) => {
          setRiskStatus(r.status);
          if (quizScore !== null) {
            persistAttempt(quizScore, weakTopics, {
              riskStatus: r.status,
            } as Partial<Attempt>);
          }
        }}
      />
      )}
    </div>
  );
}

export default function MissionWorkspace({ missionId }: { missionId: string }) {
  return (
    <ContentGate missionId={missionId}>
      {(content, refresh) => (
        <MissionBody content={content} refresh={refresh} />
      )}
    </ContentGate>
  );
}
