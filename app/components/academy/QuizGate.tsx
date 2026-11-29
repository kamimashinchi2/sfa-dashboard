"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { QuizItem } from "../../lib/academy/curriculum";
import { t } from "../../lib/academy/dictionary";
import {
  makeAttemptNonce4,
  type QuizAnswer,
} from "../../lib/academy/grading";
import { buildQuizSubmission, normalizeBuildCommit } from "../../lib/academy/quizSubmit";
import { buildDisplayedQuiz, displayToCanonicalMc } from "../../lib/academy/quizShuffle";
import { ASSESSMENT_CRITERIA_VERSION } from "../../lib/academy/assessmentVersion";
import { scoreText } from "../../lib/academy/studentCopy";
import { QUIZ_THRESHOLDS } from "../../lib/academy/thresholds";
import { resolveBuildStamp } from "../../lib/academy/buildStamp";
import { SafeInline } from "../../lib/academy/safeMarkdown";
import {
  attemptMatchesServedBank,
  latestAttemptForServedBank,
  prefsStore,
  pushQuizAttempt,
  quizStore,
  type QuizAttemptRecord,
} from "../../lib/academy/persist";
import { useProgress } from "./ProgressProvider";
import type { PublicQuizItem } from "../../lib/academy/useAuthorizedContent";

export type { PublicQuizItem };

export type QuizScoredPayload = {
  score: number;
  weakTopics: string[];
  attempt: QuizAttemptRecord;
};

export default function QuizGate({
  items,
  quizId,
  shuffleNonce,
  onScored,
  initialAnswers,
  initialScore: _initialScore,
  readOnly,
  mode,
}: {
  items: PublicQuizItem[];
  quizId: string;
  shuffleNonce: string;
  onScored: (score: number | null, weakTopics: string[], attempt: QuizAttemptRecord) => void;
  initialAnswers?: Record<string, QuizAnswer>;
  initialScore?: number | null;
  readOnly?: boolean;
  mode?: "ASSESSED" | "READ_ONLY_PREVIEW";
}) {
  void _initialScore;
  const { progress } = useProgress();
  const locale = progress.locale;
  const assessmentMode =
    mode ?? (readOnly ? "READ_ONLY_PREVIEW" : "ASSESSED");

  const prefs = useSyncExternalStore(
    prefsStore.subscribe,
    prefsStore.getSnapshot,
    prefsStore.getServerSnapshot,
  );
  const quizSnap = useSyncExternalStore(
    quizStore.subscribe,
    quizStore.getSnapshot,
    quizStore.getServerSnapshot,
  );

  const [attemptNonce] = useState(() => makeAttemptNonce4());
  const [attemptId, setAttemptId] = useState(() => crypto.randomUUID());
  const [startedAtISO] = useState(() => new Date().toISOString());
  const studentId = prefs.studentId?.trim() || "S00";
  const shuffleSeed = `${studentId}:${quizId}:${attemptNonce}`;

  const asQuizItems = items as QuizItem[];

  const displayed = useMemo(
    () => buildDisplayedQuiz(asQuizItems, shuffleSeed),
    [asQuizItems, shuffleSeed],
  );

  const draftKey = `sfa-quiz-draft:${quizId}`;
  const [answers, setAnswers] = useState<Record<string, QuizAnswer>>(
    () => initialAnswers ?? {},
  );
  const [touched, setTouched] = useState<Set<string>>(() => new Set());
  const [draftReady, setDraftReady] = useState(false);
  const [skipped, setSkipped] = useState<Set<string>>(() => new Set());
  const [result, setResult] = useState<{
    score: number | null;
    correct: number;
    total: number;
    weakTopics: string[];
    perItem: {
      id: string;
      pass: boolean;
      unanswered: boolean;
      skipped: boolean;
      remediationTopic: string;
      kind: QuizItem["kind"];
      rationale?: QuizItem["rationale"];
    }[];
    allAnswered: boolean;
  } | null>(null);
  const [lastAttempt, setLastAttempt] = useState<QuizAttemptRecord | null>(null);
  const [scoring, setScoring] = useState(false);
  const [persistError, setPersistError] = useState<string | null>(null);
  const [outboxNote, setOutboxNote] = useState<string | null>(null);

  const servedItemIds = items.map((item) => item.id);
  const storedForThisBank = latestAttemptForServedBank(quizSnap, quizId, servedItemIds);
  const priorAttempt =
    lastAttempt && attemptMatchesServedBank(lastAttempt, servedItemIds)
      ? lastAttempt
      : storedForThisBank;

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey) || "null") as {
        answers?: Record<string, QuizAnswer>;
        touched?: string[];
      } | null;
      // Restore a same-tab draft after hydration. The server render must stay empty.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is not available during SSR
      if (!initialAnswers && saved?.answers) setAnswers(saved.answers);
      if (Array.isArray(saved?.touched)) setTouched(new Set(saved.touched));
    } catch {
      sessionStorage.removeItem(draftKey);
    }
    setDraftReady(true);
  }, [draftKey, initialAnswers]);

  useEffect(() => {
    if (!draftReady) return;
    if (result) {
      sessionStorage.removeItem(draftKey);
      return;
    }
    sessionStorage.setItem(draftKey, JSON.stringify({ answers, touched: [...touched] }));
  }, [answers, touched, result, draftKey, draftReady]);

  const markTouched = (id: string) => {
    setTouched((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const setOrder = (item: QuizItem, next: number[]) => {
    markTouched(item.id);
    setAnswers((a) => ({ ...a, [item.id]: next }));
  };

  const move = (item: QuizItem, index: number, dir: -1 | 1, orderState: number[]) => {
    const j = index + dir;
    if (j < 0 || j >= orderState.length) return;
    const next = [...orderState];
    const tmp = next[index]!;
    next[index] = next[j]!;
    next[j] = tmp;
    setOrder(item, next);
  };

  const scoreAndPersist = async () => {
    setScoring(true);
    setPersistError(null);
    setOutboxNote(null);
    try {
      const stamp = resolveBuildStamp();
      const built = buildQuizSubmission({
        attemptId,
        quizId,
        buildCommit: normalizeBuildCommit(stamp.commit),
        shuffleNonce,
        items: items.map((item) => ({
          id: item.id,
          kind: item.kind,
          itemHash: item.itemHash,
        })),
        answers,
        touchedIds: touched,
        skippedIds: skipped,
      });
      if (!built.ok) throw new Error(built.error);
      const res = await fetch("/api/mentor/quizzes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(built.body),
      });
      const payload = (await res.json().catch(() => ({}))) as {
        error?: string;
        fa?: string;
        en?: string;
        attemptId?: string;
        assessment?: {
          status?: "RECOMPUTED" | "UNVERIFIED";
          reason?: string;
          score?: number | null;
          correct?: number;
          total?: number;
          verdict?: string | null;
          items?: { itemId: string; correct: boolean }[];
        };
        decision?: { verdict?: string; feedback?: { fa: string; en: string } } | null;
      };
      if (!res.ok) {
        throw new Error(
          locale === "fa"
            ? payload.fa ?? payload.error ?? `SCORE_HTTP_${res.status}`
            : payload.en ?? payload.error ?? `SCORE_HTTP_${res.status}`,
        );
      }
      const assessment = payload.assessment;
      const rawScore = assessment?.score;
      const published =
        assessment?.status === "RECOMPUTED" && typeof rawScore === "number" && Number.isFinite(rawScore)
          ? rawScore
          : null;
      const pending = published === null;
      const byId = new Map((assessment?.items ?? []).map((item) => [item.itemId, item.correct]));
      const scored = {
        score: published,
        correct: assessment?.correct ?? 0,
        total: assessment?.total ?? asQuizItems.length,
        weakTopics: [] as string[],
        pending,
        pendingReason: assessment?.reason,
        verdict: assessment?.verdict ?? payload.decision?.verdict ?? null,
        feedback: payload.decision?.feedback,
        perItem: items.map((item) => ({
          id: item.id,
          pass: byId.get(item.id) === true,
          unanswered: !touched.has(item.id) || skipped.has(item.id),
          skipped: skipped.has(item.id),
          remediationTopic: item.remediationTopic,
          kind: item.kind,
          itemHash: item.itemHash,
        })),
        allAnswered: asQuizItems.every((item) => touched.has(item.id) && !skipped.has(item.id)),
      };
      setResult(scored);
      if (!pending) setAttemptId(crypto.randomUUID());

      const submittedAt = new Date();

      const itemRecords = await Promise.all(
        displayed.map(async (d) => {
          const item = d.item;
          const per = scored.perItem.find((p) => p.id === item.id)!;
          const raw = answers[item.id] ?? null;
          let canonical: unknown = raw;
          if (item.kind === "mc" && typeof raw === "number") {
            canonical = raw;
          } else if (item.kind === "order" && Array.isArray(raw)) {
            canonical = raw;
          } else if (item.kind === "numeric") {
            canonical = raw == null ? null : String(raw);
          }
          const hashFromServer =
            "itemHash" in per && typeof per.itemHash === "string"
              ? per.itemHash
              : items.find((i) => i.id === item.id)?.itemHash;
          if (!hashFromServer || !/^[0-9a-f]{64}$/.test(hashFromServer)) {
            throw new Error(`ITEM_HASH_REQUIRED:${item.id}`);
          }
          return {
            itemId: item.id,
            itemHash: hashFromServer,
            kind: item.kind,
            displayedOrder:
              item.kind === "mc"
                ? d.optionMap
                : item.kind === "order"
                  ? d.initialOrder
                  : null,
            answer: { raw, canonical },
            touched: touched.has(item.id) || skipped.has(item.id),
            clientCorrect: per.pass,
            reflection: null as string | null,
          };
        }),
      );

      const attempt: QuizAttemptRecord = {
        attemptId,
        quizId,
        mode: assessmentMode,
        assessmentCriteriaVersion: ASSESSMENT_CRITERIA_VERSION,
        startedAtISO,
        submittedAtISO: submittedAt.toISOString(),
        shuffleSeed,
        buildCommit: stamp.commit,
        items: itemRecords,
        client: {
          correct: scored.correct,
          total: scored.total,
          score: scored.score,
          numericPass: scored.score !== null && scored.score >= QUIZ_THRESHOLDS.approvedMin,
          weakTopics: scored.weakTopics,
        },
        unverifiedClaim: true,
      };

      const nextStore = pushQuizAttempt(quizStore.getSnapshot(), attempt);
      const write = quizStore.set(nextStore);
      if (!write.ok) {
        setPersistError(
          locale === "fa"
            ? `ذخیره نشد — همگام‌سازی ادعا نمی‌شود (${write.error ?? "STORAGE"})`
            : `Persist failed — not claiming sync (${write.error ?? "STORAGE"})`,
        );
        return;
      }

      setLastAttempt(attempt);
      onScored(scored.score, scored.weakTopics, attempt);
      setOutboxNote(
        pending
          ? locale === "fa"
            ? `در انتظار بررسی سرور${scored.pendingReason ? ` (${scored.pendingReason})` : ""}. این حالت مردود یا قبول خودکار نیست.`
            : `Pending server review${scored.pendingReason ? ` (${scored.pendingReason})` : ""}. This is not an automatic fail or pass.`
          : locale === "fa"
            ? "درستی هر مورد پس از ثبت کامل از سرور آمد. توضیح آموزشی بعد از تصمیم Echo می‌آید. تأیید آزمون درس بعدی را باز نمی‌کند."
            : "Per-item correctness came from the server after a complete submission. Teaching notes arrive with Echo's decision. Quiz approval does not unlock the next lesson.",
      );
    } catch (e) {
      setPersistError(
        e instanceof Error
          ? e.message
          : locale === "fa"
            ? "خطای نمره‌دهی"
            : "Scoring failed",
      );
    } finally {
      setScoring(false);
    }
  };

  const displayAttempt = priorAttempt;
  const showResult =
    result ??
    (displayAttempt
      ? {
          score: displayAttempt.client.score,
          correct: displayAttempt.client.correct,
          total: displayAttempt.client.total,
          weakTopics: displayAttempt.client.weakTopics,
          perItem: displayAttempt.items.map((it) => ({
            id: it.itemId,
            pass: it.clientCorrect,
            unanswered: !it.touched,
            skipped: false,
            remediationTopic:
              items.find((i) => i.id === it.itemId)?.remediationTopic ?? it.itemId,
            kind: it.kind,
          })),
          allAnswered: displayAttempt.items.every((it) => it.touched),
        }
      : null);
  const formLocked = readOnly || !!result || scoring;

  return (
    <section className="space-y-4" aria-labelledby="quiz-heading" data-testid="quiz-gate">
      <h3 id="quiz-heading" className="font-display text-2xl text-paper">
        {locale === "fa" ? "آزمون عینی (۱۰ مورد)" : "Objective quiz (10 items)"}
        {assessmentMode === "READ_ONLY_PREVIEW"
          ? locale === "fa"
            ? " — پیش‌نمایش فقط‌خواندنی"
            : " — read-only preview"
          : ""}
      </h3>
      <p className="text-xs text-fog">
        {locale === "fa"
          ? "درستی را سرور بعد از ارسال کامل بانک محاسبه می‌کند. تا رسیدن کلید یا بررسی Echo، وضعیت Pending است. تأیید آزمون درس بعدی را باز نمی‌کند."
          : "The server scores the full bank after you submit. Missing keys stay Pending. Quiz approval never unlocks the next lesson."}
      </p>

      {displayed.map(({ item, optionMap, initialOrder }) => {
        const orderState =
          (answers[item.id] as number[] | undefined) ??
          initialOrder ??
          (item.options?.map((_, i) => i) ?? []);
        const unanswered =
          showResult?.perItem.find((p) => p.id === item.id)?.unanswered;
        return (
          <div key={item.id} className="border border-line bg-ink/40 p-4" data-item-id={item.id}>
            <p className="text-sm text-paper">
              <SafeInline source={t(item.prompt, locale)} />
            </p>
            {item.kind === "mc" && item.options && optionMap ? (
              <div className="mt-3 space-y-2" role="radiogroup" aria-label={item.id}>
                {optionMap.map((canonicalIdx, displayIdx) => (
                  <label
                    key={displayIdx}
                    className="flex min-h-11 items-center gap-2 text-sm text-fog"
                  >
                    <input
                      type="radio"
                      name={item.id}
                      checked={answers[item.id] === canonicalIdx}
                      disabled={formLocked}
                      onChange={() => {
                        markTouched(item.id);
                        setAnswers((a) => ({
                          ...a,
                          [item.id]: displayToCanonicalMc(optionMap, displayIdx),
                        }));
                      }}
                    />
                    <SafeInline source={t(item.options![canonicalIdx]!, locale)} />
                  </label>
                ))}
              </div>
            ) : null}
            {item.kind === "numeric" ? (
              <input
                className="mt-3 min-h-11 w-full max-w-xs border border-line bg-ink px-3 font-mono text-sm text-paper"
                value={String(answers[item.id] ?? "")}
                disabled={formLocked}
                onChange={(e) => {
                  markTouched(item.id);
                  setAnswers((a) => ({ ...a, [item.id]: e.target.value }));
                }}
              />
            ) : null}
            {item.kind === "order" && item.options ? (
              <div className="mt-3 space-y-2" role="list" aria-label={`${item.id}-order`}>
                <p className="text-xs text-fog">
                  {locale === "fa"
                    ? "با دکمه‌های بالا/پایین ترتیب را تنظیم کنید. دست‌نخورده = بدون پاسخ."
                    : "Use Up/Down to set the order. Untouched = not answered."}
                </p>
                {!touched.has(item.id) && !result ? (
                  <p className="text-xs text-gold-soft" data-testid={`${item.id}-not-answered`}>
                    {locale === "fa" ? "پاسخ داده نشده" : "not answered"}
                  </p>
                ) : null}
                {unanswered && showResult ? (
                  <p className="text-xs text-gold-soft">
                    {locale === "fa" ? "پاسخ داده نشده" : "not answered"}
                  </p>
                ) : null}
                {orderState.map((optIdx, pos) => (
                  <div
                    key={`${item.id}-${optIdx}`}
                    role="listitem"
                    className="flex min-h-11 items-center gap-2 border border-line/60 px-2"
                  >
                    <span className="w-6 font-mono text-xs text-teal-bright">
                      {pos + 1}.
                    </span>
                    <span className="flex-1 text-sm text-fog">
                      <SafeInline source={t(item.options![optIdx]!, locale)} />
                    </span>
                    <button
                      type="button"
                      className="min-h-11 border border-line px-2 text-xs text-fog"
                      disabled={formLocked || pos === 0}
                      aria-label={`Move up ${item.id} item ${pos + 1}`}
                      onClick={() => move(item, pos, -1, orderState)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="min-h-11 border border-line px-2 text-xs text-fog"
                      disabled={formLocked || pos === orderState.length - 1}
                      aria-label={`Move down ${item.id} item ${pos + 1}`}
                      onClick={() => move(item, pos, 1, orderState)}
                    >
                      ↓
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
            <label className="mt-2 flex min-h-11 items-center gap-2 text-xs text-fog">
              <input
                type="checkbox"
                checked={skipped.has(item.id)}
                disabled={formLocked}
                onChange={(e) => {
                  setSkipped((prev) => {
                    const next = new Set(prev);
                    if (e.target.checked) next.add(item.id);
                    else next.delete(item.id);
                    return next;
                  });
                }}
              />
              {locale === "fa" ? "رد کردن این مورد" : "Skip this item"}
            </label>
            {showResult && typeof showResult.score === "number" ? (
              <p className="mt-3 text-xs text-fog" data-testid={`rationale-${item.id}`}>
                {showResult.perItem.find((p) => p.id === item.id)?.unanswered
                  ? locale === "fa"
                    ? "بدون پاسخ"
                    : "Not answered"
                  : showResult.perItem.find((p) => p.id === item.id)?.pass
                    ? locale === "fa"
                      ? "درست (سرور)"
                      : "Correct (server)"
                    : locale === "fa"
                      ? "نادرست (سرور)"
                      : "Wrong (server)"}
              </p>
            ) : null}
          </div>
        );
      })}

      <button
        type="button"
        className="min-h-11 bg-gold px-4 text-sm font-semibold text-ink disabled:opacity-40"
        disabled={formLocked}
        data-testid="score-quiz"
        onClick={() => void scoreAndPersist()}
      >
        {scoring
          ? locale === "fa"
            ? "در حال ثبت…"
            : "Submitting…"
          : locale === "fa"
            ? "ثبت آزمون"
            : "Submit quiz"}
      </button>
      <p className="text-xs text-fog">
        {locale === "fa"
          ? "اگر صفحه را تازه کنید، پاسخ‌های همین آزمون روی این دستگاه می‌ماند تا ثبت شود. درس بعدی با این آزمون باز نمی‌شود."
          : "If you refresh, answers for this quiz stay on this device until you submit. This quiz does not open the next lesson."}
      </p>

      {persistError ? (
        <p className="text-sm text-red-300" data-testid="quiz-persist-error" role="alert">
          {persistError}
        </p>
      ) : null}
      {outboxNote ? (
        <p className="text-xs text-gold-soft" data-testid="quiz-outbox-note">
          {outboxNote}
        </p>
      ) : null}

      {showResult ? (
        <div
          className="space-y-3 border border-line bg-ink/50 p-4"
          data-testid="quiz-results"
          aria-live="polite"
        >
          <p className="text-sm text-gold-soft">
            {typeof showResult.score === "number"
              ? locale === "fa"
                ? `نمره ${showResult.score} از ۱۰۰`
                : `Score ${showResult.score} out of 100`
              : scoreText(null)}
          </p>
          <ul className="space-y-1 text-sm text-fog" data-testid="per-item-table">
            {showResult.perItem.map((item, index) => (
              <li key={item.id}>
                {locale === "fa" ? `سؤال ${index + 1}: ` : `Question ${index + 1}: `}
                {typeof showResult.score !== "number" || ("pending" in showResult && showResult.pending)
                  ? locale === "fa"
                    ? "در انتظار"
                    : "waiting"
                  : item.unanswered
                    ? locale === "fa"
                      ? "بدون پاسخ"
                      : "not answered"
                    : item.pass
                      ? locale === "fa"
                        ? "درست"
                        : "right"
                      : locale === "fa"
                        ? "نادرست"
                        : "wrong"}
              </li>
            ))}
          </ul>
          <p className="text-sm text-paper">
            {locale === "fa"
              ? "Echo آزمون را می‌خواند و بازخورد را روی داشبورد می‌فرستد."
              : "Echo will review your quiz and send feedback on your dashboard."}
          </p>
        </div>
      ) : null}
    </section>
  );
}
