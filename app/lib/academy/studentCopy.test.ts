import { describe, expect, it } from "vitest";
import { decisionPresentation, missionHref, nextStep, scoreText, statusLabel } from "./studentCopy";

/** Resting and transitional week states from sfa_api/core.py `_transition`. */
const BACKEND_WEEK_STATUSES = [
  "LESSON_OPEN",
  "QUIZ_SUBMITTED",
  "QUIZ_ASSESSED",
  "ASSIGNMENT_ISSUED",
  "REMEDIAL_ISSUED",
  "PRACTICAL_OVERDUE",
  "PRACTICAL_SUBMITTED",
  "PRACTICAL_ASSESSED",
  "NEXT_UNLOCKED",
  "DOSSIER_READY",
  "AWAITING_SENIOR_MENTOR",
] as const;

describe("student next step", () => {
  it("tells a signed-out student to log in and use chat, not email", () => {
    const step = nextStep({ signedIn: false, status: null, stage: 1, locale: "en" });
    expect(step.href).toBe("/login");
    expect(step.body).toMatch(/Ask your mentor for a reset link/);
  });

  it("points an open lesson at the current mission and refuses a skip", () => {
    const step = nextStep({ signedIn: true, status: "LESSON_OPEN", stage: 5, locale: "en" });
    expect(step.href).toBe("/academy/missions/M5");
    expect(step.body).toMatch(/does not open the next lesson/i);
    expect(missionHref(8)).toBe("/academy/advanced/A8");
  });

  it("tells an overdue student the Friday moved, and links upload only while the window is open", () => {
    const closed = nextStep({
      signedIn: true,
      status: "PRACTICAL_OVERDUE",
      stage: 2,
      locale: "en",
      dueAt: "2026-12-04",
      uploadAllowed: false,
    });
    expect(closed.heading).toBe("Your practical is overdue");
    expect(closed.body).toMatch(/Friday passed without an upload/);
    expect(closed.body).toMatch(/4 Dec 2026 \(Europe\/Amsterdam\)/);
    expect(closed.body).toMatch(/daily tasks/i);
    expect(closed.body).toMatch(/same practical/i);
    expect(closed.body).not.toMatch(/01:00|00:00/);
    expect(closed.href).toBeNull();
    expect(closed.cta).toBeNull();

    const open = nextStep({
      signedIn: true,
      status: "PRACTICAL_OVERDUE",
      stage: 2,
      locale: "fa",
      dueAt: "2026-12-04",
      uploadAllowed: true,
    });
    expect(open.heading).toBe("تمرین عملی‌تان عقب افتاده است");
    expect(open.body).toMatch(/جمعه بدون بارگذاری گذشت/);
    expect(open.body).toMatch(/4 Dec 2026 \(وقت آمستردام\)/);
    expect(open.body).toMatch(/کار روزانه/);
    expect(open.body).toMatch(/همان تمرین/);
    expect(open.href).toBe("/progress#upload");
    expect(open.cta).toBe("رفتن به بارگذاری");

    const noDate = nextStep({ signedIn: true, status: "PRACTICAL_OVERDUE", stage: 2, locale: "en" });
    expect(noDate.body).toMatch(/next Friday \(Europe\/Amsterdam\)/);
    expect(noDate.body).not.toMatch(/\d{4}/);
    expect(noDate.href).toBeNull();
  });

  it("gives every backend week status a step, and refreshes only when status is missing", () => {
    for (const status of BACKEND_WEEK_STATUSES) {
      for (const locale of ["en", "fa"] as const) {
        const step = nextStep({ signedIn: true, status, stage: 3, locale, dueAt: "2026-12-04", uploadAllowed: true });
        expect(step.heading, `${status}/${locale}`).not.toMatch(/Refresh the dashboard|داشبورد را تازه کنید/);
        expect(step.body, `${status}/${locale}`).not.toMatch(/not available yet|هنوز مشخص نیست/);
      }
    }
    expect(nextStep({ signedIn: true, status: null, stage: 1, locale: "en" }).heading).toBe("Refresh the dashboard");
    expect(nextStep({ signedIn: true, status: "NOPE", stage: 1, locale: "fa" }).heading).toBe("داشبورد را تازه کنید");
    expect(nextStep({ signedIn: true, status: "NEXT_UNLOCKED", stage: 3, locale: "en" }).href).toBe("/academy/missions/M3");
    expect(nextStep({ signedIn: true, status: "PRACTICAL_ASSESSED", stage: 4, locale: "en" }).body).toMatch(/remedial week/i);
  });

  it("says a submitted practical is waiting, and stage 8 is the senior mentor", () => {
    expect(nextStep({ signedIn: true, status: "PRACTICAL_SUBMITTED", stage: 3, locale: "fa" }).body).toMatch(/نتیجه/);
    const done = nextStep({ signedIn: true, status: "AWAITING_SENIOR_MENTOR", stage: 8, locale: "en" });
    expect(done.body).toMatch(/no stage 9/i);
    expect(done.href).toBeNull();
  });

  it("prints not scored for a missing grade and keeps a real zero", () => {
    expect(scoreText(null)).toBe("not scored / نمره‌دهی نشده");
    expect(scoreText(undefined)).toBe("not scored / نمره‌دهی نشده");
    expect(scoreText(0)).toBe("0");
    expect(scoreText(80)).toBe("80");
  });

  it("uses plain status words", () => {
    expect(statusLabel("ASSIGNMENT_ISSUED", "en")).toMatch(/assignment/i);
    expect(statusLabel("NOPE", "fa")).toMatch(/نامشخص/);
  });

  it("shows a plan-missing decision as the redo line and feedback only", () => {
    const shown = decisionPresentation(
      {
        reasonCode: "PLAN_MISSING_REMEDIAL",
        body: {
          verdict: "NOT_APPROVED",
          format: "sfa-practical-decision",
          feedback: { en: "Upload the Final Paper Plan.", fa: "پلن نهایی را بارگذاری کنید." },
          scores: { risk: 40, technicalMacro: 40, journalPsychology: 16 },
          routineGate: { passed: true, genuineDays: 3 },
        },
      },
      "en",
    );
    expect(shown.headline).toBe("plan missing: redo and re-upload");
    expect(shown.feedback).toBe("Upload the Final Paper Plan.");
    expect(shown.showRejectionNote).toBe(false);
    expect(JSON.stringify(shown)).not.toMatch(/NOT_APPROVED|routineGate|"risk"/);
  });
});
