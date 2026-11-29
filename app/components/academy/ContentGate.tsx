"use client";

import type { ReactNode } from "react";
import {
  useAuthorizedContent,
  type AuthorizedContent,
} from "../../lib/academy/useAuthorizedContent";
import { hrefForStage, publicAdvancedOutline, publicMissionOutline } from "../../lib/academy/publicCatalog";
import { t } from "../../lib/academy/dictionary";
import { useProgress } from "./ProgressProvider";

export default function ContentGate({
  missionId,
  moduleId,
  children,
}: {
  missionId?: string;
  moduleId?: string;
  children: (content: AuthorizedContent, refresh: () => void) => ReactNode;
}) {
  const { progress } = useProgress();
  const locale = progress.locale;
  const state = useAuthorizedContent({ missionId, moduleId });
  const outline = missionId
    ? publicMissionOutline(missionId)
    : moduleId
      ? publicAdvancedOutline(moduleId)
      : undefined;

  if (state.status === "loading") {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-fog" data-testid="content-loading">
        {locale === "fa" ? "بارگذاری محتوای مجاز…" : "Loading authorized content…"}
      </div>
    );
  }

  if (state.status === "auth" || state.status === "locked" || state.status === "error") {
    const reason = state.reason ?? {
      fa: "این هفته هنوز باز نشده است. تأیید آزمون درس بعدی را باز نمی‌کند؛ فقط تمرین عملی مثبت مرحله را جلو می‌برد.",
      en: "This week is not unlocked yet. Quiz approval never unlocks the next lesson; a positive practical does.",
    };
    return (
      <div
        className="mx-auto max-w-3xl space-y-4 px-6 py-16"
        data-testid={state.status === "locked" ? "content-locked" : "content-auth"}
      >
        {outline ? (
          <>
            <p className="text-[10px] tracking-[0.22em] text-teal-bright uppercase">
              {outline.id} · outline only
            </p>
            <h1 className="font-display text-3xl text-paper">
              {t(outline.title, locale)}
            </h1>
            <p className="text-fog">{t(outline.summary, locale)}</p>
          </>
        ) : (
          <h1 className="font-display text-3xl text-paper">
            {locale === "fa" ? "محتوا در دسترس نیست" : "Content unavailable"}
          </h1>
        )}
        <div className="border border-gold/50 bg-ink/50 p-4 text-sm text-gold-soft">
          <p>{locale === "fa" ? reason.fa : reason.en}</p>
          {state.status === "auth" ? (
            <p className="mt-3">
              <a className="underline" href="/login">
                {locale === "fa" ? "ورود" : "Log in"}
              </a>
            </p>
          ) : null}
          {state.status === "locked" ? (
            <p className="mt-3">
              <a
                className="underline"
                href={state.unlockedStage ? hrefForStage(state.unlockedStage) ?? "/progress" : "/progress"}
                data-testid="back-to-week"
              >
                {state.unlockedStage
                  ? locale === "fa"
                    ? `بازگشت به هفته ${state.unlockedStage}`
                    : `Back to week ${state.unlockedStage}`
                  : locale === "fa"
                    ? "بازگشت به هفته جاری"
                    : "Back to the current week"}
              </a>
            </p>
          ) : null}
          <button
            type="button"
            className="mt-4 min-h-11 border border-line px-4 text-xs"
            onClick={() => state.refresh()}
            data-testid="content-refresh"
          >
            {locale === "fa" ? "بررسی دوباره" : "Check again"}
          </button>
        </div>
      </div>
    );
  }

  if (state.status !== "ready") {
    return null;
  }
  return <>{children(state.content, state.refresh)}</>;
}
