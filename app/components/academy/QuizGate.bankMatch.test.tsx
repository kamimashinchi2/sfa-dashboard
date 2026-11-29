/** @vitest-environment jsdom */
import { act } from "react";
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { ASSESSMENT_CRITERIA_VERSION } from "../../lib/academy/assessmentVersion";
import type { Attempt, MissionId } from "../../lib/academy/contracts";
import {
  attemptMatchesServedBank,
  defaultQuiz,
  latestAttemptForServedBank,
  quizStore,
  type QuizAttemptRecord,
} from "../../lib/academy/persist";
import { defaultProgress } from "../../lib/academy/progress";
import { earnedStageProgress, missionPassedForUnlock } from "../../lib/academy/unlock";
import type { PublicQuizItem } from "../../lib/academy/useAuthorizedContent";
import { ProgressProvider } from "./ProgressProvider";
import QuizGate from "./QuizGate";

function jsonItem(id: string): PublicQuizItem {
  return {
    id,
    kind: "mc",
    prompt: { en: `Prompt ${id}`, fa: `سوال ${id}` },
    options: [
      { en: "A", fa: "الف" },
      { en: "B", fa: "ب" },
    ],
    remediationTopic: "topic",
    itemHash: "b".repeat(64),
  };
}

function storedAttempt(quizId: string, ids: string[], score: number | null = 100): QuizAttemptRecord {
  return {
    attemptId: `${quizId}-${ids[0]}`,
    quizId,
    mode: "ASSESSED",
    assessmentCriteriaVersion: ASSESSMENT_CRITERIA_VERSION,
    startedAtISO: "2026-11-01T00:00:00.000Z",
    submittedAtISO: "2026-11-01T00:05:00.000Z",
    shuffleSeed: "seed",
    buildCommit: "9d5e2e3",
    items: ids.map((itemId) => ({
      itemId,
      itemHash: "a".repeat(64),
      kind: "mc",
      displayedOrder: [0, 1],
      answer: { raw: 1, canonical: 1 },
      touched: true,
      clientCorrect: true,
      reflection: null,
    })),
    client: {
      correct: ids.length,
      total: ids.length,
      score,
      numericPass: typeof score === "number" && score >= 80,
      weakTopics: [],
    },
    unverifiedClaim: true,
  };
}

function approval(missionId: MissionId): Attempt {
  return {
    id: `${missionId}-approval`,
    missionId,
    scenarioVersion: 1,
    quizScore: 100,
    numericPass: true,
    taskComplete: true,
    riskStatus: null,
    readiness: "MENTOR_PENDING",
    weakTopics: [],
    assessmentCriteriaVersion: ASSESSMENT_CRITERIA_VERSION,
  };
}

const oldIds = ["M2-Q1", "M2-Q2"];
const v3Ids = ["L02-Q01", "L02-Q02"];
const v3Items = v3Ids.map(jsonItem);

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function renderQuiz(items: PublicQuizItem[] = v3Items) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(
      <ProgressProvider>
        <QuizGate
          items={items}
          quizId="M2"
          shuffleNonce={"a".repeat(32)}
          onScored={() => {}}
        />
      </ProgressProvider>,
    );
  });
  await flush();
  return { container, root };
}

describe("quiz UI ignores a stored attempt from another bank", () => {
  let root: Root | null = null;
  let container: HTMLDivElement | null = null;

  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
    quizStore.set(defaultQuiz());
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it("treats an old-bank attempt as not yet attempted on the v3 quiz", async () => {
    const old = storedAttempt("M2", oldIds, 100);
    quizStore.set({ schemaVersion: 3, attempts: [old] });
    expect(attemptMatchesServedBank(old, v3Ids)).toBe(false);
    expect(latestAttemptForServedBank(quizStore.getSnapshot(), "M2", v3Ids)).toBeNull();

    ({ container, root } = await renderQuiz());
    expect(container?.querySelector("[data-testid=quiz-results]")).toBeNull();
    expect(container?.textContent ?? "").not.toMatch(/Wrong \(server\)|نادرست \(سرور\)/);
    expect(container?.textContent ?? "").toMatch(/L02-Q01/);
    const button = container?.querySelector("[data-testid=score-quiz]") as HTMLButtonElement;
    expect(button.disabled).toBe(false);
    expect(quizStore.getSnapshot().attempts).toEqual([old]);
  });

  it("still shows the result when the stored item ids are the served bank", async () => {
    const current = storedAttempt("M2", v3Ids, 100);
    quizStore.set({ schemaVersion: 3, attempts: [current, storedAttempt("M2", oldIds, 40)] });
    expect(attemptMatchesServedBank(current, v3Ids)).toBe(true);

    ({ container, root } = await renderQuiz());
    const panel = container?.querySelector("[data-testid=quiz-results]");
    expect(panel?.textContent).toMatch(/100/);
    expect(container?.textContent ?? "").toMatch(/Correct \(server\)|درست \(سرور\)/);
    expect(quizStore.getSnapshot().attempts).toHaveLength(2);
  });

  it("shows not scored for a pending attempt and keeps a real zero", async () => {
    quizStore.set({ schemaVersion: 3, attempts: [storedAttempt("M2", v3Ids, null)] });
    ({ container, root } = await renderQuiz());
    const pending = container?.querySelector("[data-testid=quiz-results]")?.textContent ?? "";
    expect(pending).toMatch(/not scored/);
    expect(pending).toMatch(/نمره‌دهی نشده/);
    expect(pending).not.toMatch(/Score 0/);

    act(() => root?.unmount());
    container?.remove();
    quizStore.set({ schemaVersion: 3, attempts: [storedAttempt("M2", v3Ids, 0)] });
    ({ container, root } = await renderQuiz());
    const zero = container?.querySelector("[data-testid=quiz-results]")?.textContent ?? "";
    expect(zero).toMatch(/Score 0 out of 100|نمره 0 از ۱۰۰/);
    expect(zero).not.toMatch(/not scored/);
  });

  it("keeps the old approval on the stage map", () => {
    const progress = defaultProgress("en");
    progress.attempts.push(approval("M1"), approval("M2"));
    expect(missionPassedForUnlock(progress, "M2")).toBe(true);
    expect(earnedStageProgress(progress)).toBe(2);
    expect(attemptMatchesServedBank(storedAttempt("M2", oldIds), v3Ids)).toBe(false);
  });
});
