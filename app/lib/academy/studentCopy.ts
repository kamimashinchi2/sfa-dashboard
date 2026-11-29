export type Locale = "fa" | "en";

export type NextStep = {
  heading: string;
  body: string;
  href: string | null;
  cta: string | null;
};

const STATUS: Record<string, { fa: string; en: string }> = {
  LESSON_OPEN: { fa: "درس این هفته باز است", en: "This week's lesson is open" },
  QUIZ_SUBMITTED: { fa: "آزمون ثبت شد؛ در انتظار Echo", en: "Quiz submitted; waiting for Echo" },
  QUIZ_ASSESSED: { fa: "آزمون بررسی شد", en: "Quiz reviewed" },
  ASSIGNMENT_ISSUED: { fa: "تکلیف شخصی صادر شد", en: "Personal assignment is ready" },
  REMEDIAL_ISSUED: { fa: "هفته جبرانی همین مرحله", en: "Remedial week, same stage" },
  PRACTICAL_OVERDUE: { fa: "جمعه تمرین گذشت؛ پنجره به جمعه بعد رفت", en: "Friday passed; the window moved to the next Friday" },
  PRACTICAL_SUBMITTED: { fa: "تمرین ارسال شد؛ در انتظار Echo", en: "Practical submitted; waiting for Echo" },
  PRACTICAL_ASSESSED: { fa: "تمرین بررسی شد", en: "Practical reviewed" },
  NEXT_UNLOCKED: { fa: "درس بعدی باز شد", en: "Next lesson unlocked" },
  DOSSIER_READY: { fa: "پرونده مرحله ۸ آماده است", en: "Stage 8 dossier is ready" },
  AWAITING_SENIOR_MENTOR: { fa: "در انتظار جلسه منتور ارشد", en: "Waiting for the senior-mentor session" },
};

const NOTICE: Record<string, { fa: string; en: string }> = {
  QUIZ_RESULT_READY: { fa: "نتیجه آزمون آماده است", en: "Quiz result is ready" },
  ASSIGNMENT_READY: { fa: "تکلیف شخصی آماده است", en: "Personal assignment is ready" },
  PRACTICAL_GRADED: { fa: "تمرین عملی نمره گرفت", en: "Practical was graded" },
  PLAN_MISSING_REUPLOAD: {
    fa: "طرح نیست: دوباره انجام دهید و دوباره بارگذاری کنید",
    en: "plan missing: redo and re-upload",
  },
  LESSON_UNLOCKED: { fa: "درس بعدی باز شد", en: "Next lesson unlocked" },
  DECISION_RETRACTED: { fa: "یک نمره در ۲۴ ساعت اصلاح شد", en: "A grade was corrected within 24 hours" },
  DECISION_PENDING_APPROVAL: { fa: "نمره منتظر تأیید مدیر است", en: "Grade is waiting for an admin" },
};

export function missionIdForStage(stage: number): string {
  if (stage >= 6 && stage <= 8) return `A${stage}`;
  if (stage >= 1 && stage <= 5) return `M${stage}`;
  return "M1";
}

export function missionHref(stage: number): string {
  const id = missionIdForStage(stage);
  return stage >= 6 ? `/academy/advanced/${id}` : `/academy/missions/${id}`;
}

/** Shown when a quiz or practical has no grade yet. A real 0 is not this string. */
export const NOT_SCORED = { en: "not scored", fa: "نمره‌دهی نشده" } as const;

export function scoreText(score: number | null | undefined): string {
  if (typeof score === "number" && Number.isFinite(score)) return String(score);
  return `${NOT_SCORED.en} / ${NOT_SCORED.fa}`;
}

export function statusLabel(status: string, locale: Locale): string {
  return (STATUS[status] ?? { fa: "وضعیت نامشخص", en: "Status unavailable" })[locale];
}

export function noticeLabel(kind: string | undefined, locale: Locale): string {
  if (!kind) return locale === "fa" ? "اعلان" : "Notice";
  return (NOTICE[kind] ?? { fa: "اعلان داشبورد", en: "Dashboard notice" })[locale];
}

export function decisionPresentation(
  decision: {
    reasonCode?: string | null;
    body?: {
      verdict?: string;
      format?: string;
      feedback?: { fa?: string; en?: string };
      scores?: unknown;
      routineGate?: unknown;
    };
  },
  locale: Locale,
): { headline: string; feedback: string; showRejectionNote: boolean } {
  const feedback = decision.body?.feedback?.[locale] ?? "";
  if (decision.reasonCode === "PLAN_MISSING_REMEDIAL") {
    return {
      headline: NOTICE.PLAN_MISSING_REUPLOAD[locale],
      feedback,
      showRejectionNote: false,
    };
  }
  const kind = decision.body?.format === "sfa-quiz-decision" ? "quiz" : "practical";
  return {
    headline: `Echo · ${decision.body?.verdict ?? ""} · ${kind}`,
    feedback,
    showRejectionNote: decision.body?.verdict === "NOT_APPROVED",
  };
}

export function nextStep(input: {
  signedIn: boolean;
  status: string | null;
  stage: number;
  locale: Locale;
}): NextStep {
  const { signedIn, status, stage, locale } = input;
  const fa = locale === "fa";
  if (!signedIn) {
    return {
      heading: fa ? "اول وارد شوید" : "Start by signing in",
      body: fa
        ? "اگر دعوت‌نامه دارید، همان پیوند را باز کنید. اگر حساب دارید، وارد شوید. رمز را فراموش کردید؟ از منتور یک پیوند بازنشانی بخواهید."
        : "Open your invite link to join, or log in if you already have an account. Forgot your password? Ask your mentor for a reset link.",
      href: "/login",
      cta: fa ? "ورود" : "Log in",
    };
  }
  const href = missionHref(stage);
  const id = missionIdForStage(stage);
  if (status === "LESSON_OPEN" || status === "QUIZ_ASSESSED") {
    return {
      heading: fa ? `درس ${id} را بخوانید و آزمون را کامل بفرستید` : `Read ${id} and submit the full quiz`,
      body: fa
        ? "همه سؤال‌ها لازم است. تأیید آزمون فقط تکلیف عملی را باز می‌کند و درس بعدی را باز نمی‌کند. اگر آزمون رد شد، همان درس را دوباره بخوانید و آزمون را تکرار کنید."
        : "Answer every question. Quiz approval only opens the practical. It does not open the next lesson. If the quiz is not approved, reread this lesson and retake it.",
      href,
      cta: fa ? "رفتن به درس" : "Open the lesson",
    };
  }
  if (status === "QUIZ_SUBMITTED" || status === "PRACTICAL_SUBMITTED") {
    return {
      heading: fa ? "منتظر بررسی Echo بمانید" : "Wait for Echo's review",
      body: fa
        ? "چیزی را دوباره نفرستید و درس بعدی را با نشانی باز نکنید. نتیجه همین‌جا می‌آید."
        : "Do not resubmit, and do not open the next lesson by typing its address. The result will show up here.",
      href: "/progress",
      cta: fa ? "ماندن در داشبورد" : "Stay on the dashboard",
    };
  }
  if (status === "ASSIGNMENT_ISSUED" || status === "REMEDIAL_ISSUED") {
    return {
      heading: fa ? "تکلیف را انجام دهید و یک سند بفرستید" : "Do the assignment and upload a document",
      body: fa
        ? "موعد به وقت آمستردام و وقت دستگاه شما نشان داده می‌شود. حداکثر ۱۲ فایل و هر کدام ۲۰ مگابایت: PDF، DOCX، TXT، MD، PNG، JPG. عکس HEIC گوشی پذیرفته نمی‌شود؛ آن را JPEG کنید. فقط تصویر کافی نیست. نام فارسی فایل مشکلی ندارد. بعد از آپلود، ثبت نهایی را بزنید."
        : "The deadline is shown in Europe/Amsterdam and in your device time. Up to 12 files, 20 MiB each: PDF, DOCX, TXT, MD, PNG, or JPG. Phone HEIC photos are rejected; export JPEG. Screenshots alone are not enough. Persian filenames are fine. After the files upload, press final submit.",
      href: "/progress#upload",
      cta: fa ? "رفتن به بارگذاری" : "Go to upload",
    };
  }
  if (status === "AWAITING_SENIOR_MENTOR" || status === "DOSSIER_READY") {
    return {
      heading: fa ? "هشت هفته تمام شد" : "The eight weeks are complete",
      body: fa
        ? "تمرین مثبت مرحله ۸ پرونده را برای منتور ارشد آماده کرد. مرحله ۹ و فارغ‌التحصیلی خودکار وجود ندارد. جلسه جمع‌بندی را با مالک آکادمی هماهنگ کنید."
        : "A positive stage 8 practical prepared your dossier for the senior mentor. There is no stage 9 and no automatic graduation. Arrange the wrap-up session with the academy owner.",
      href: null,
      cta: null,
    };
  }
  return {
    heading: fa ? "داشبورد را تازه کنید" : "Refresh the dashboard",
    body: fa
      ? "وضعیت این هفته هنوز مشخص نیست. صفحه را تازه کنید."
      : "This week's status is not available yet. Refresh the page.",
    href: "/progress",
    cta: fa ? "تازه‌سازی" : "Refresh",
  };
}

export function formatDualTime(isoOrUnix: string | number): { amsterdam: string; local: string } {
  const date = typeof isoOrUnix === "number" ? new Date(isoOrUnix * 1000) : new Date(isoOrUnix);
  const format = (timeZone?: string) => {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        timeZone,
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
    } catch {
      return date.toISOString();
    }
  };
  return { amsterdam: format("Europe/Amsterdam"), local: format(undefined) };
}
