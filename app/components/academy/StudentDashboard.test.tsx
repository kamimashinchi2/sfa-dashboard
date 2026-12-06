/** @vitest-environment jsdom */
import { act } from "react";
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import StudentDashboard from "./StudentDashboard";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

const assignment = {
  week: 1,
  stage: 1,
  title: { en: "Week one", fa: "هفته یک" },
  coreTasks: [{ en: "Write the plan.", fa: "طرح را بنویسید." }],
  weaknessDrills: [],
  spiralReview: [],
  riskRules: { maxRiskPct: "1", hardStructuralStop: true, minNetRR: "2", noSignals: true },
  deliverables: [{ en: "One document.", fa: "یک سند." }],
  dueAtISO: "2026-12-05T16:00:00+01:00",
};

describe("dashboard after practical submit", () => {
  let root: Root | null = null;
  let container: HTMLDivElement | null = null;

  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  it("switches the next step to awaiting review without a reload", async () => {
    let submitted = false;
    const me = () => ({
      studentId: "S01",
      displayName: "Learner",
      email: null,
      role: "STUDENT",
      unlockedStage: 1,
      currentWeek: 1,
      status: submitted ? "PRACTICAL_SUBMITTED" : "ASSIGNMENT_ISSUED",
      telegramEnabled: false,
      telegramLinked: false,
    });
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init?: RequestInit) => {
        const target = String(url);
        if (target.endsWith("/api/mentor/me")) return jsonResponse(me());
        if (target.endsWith("/api/mentor/legacy-import")) return jsonResponse({ unlocksChanged: false });
        if (target.endsWith("/api/mentor/assignment")) {
          return jsonResponse({
            status: submitted ? "PRACTICAL_SUBMITTED" : "ASSIGNMENT_ISSUED",
            assignment,
          });
        }
        if (target.endsWith("/api/mentor/report")) return jsonResponse({ markdown: "", decisions: [] });
        if (target.endsWith("/api/mentor/notifications")) return jsonResponse({ notifications: [] });
        if (target.endsWith("/api/mentor/practicals")) {
          return jsonResponse({
            currentWeek: 1,
            submissions: [
              {
                id: "sub-1",
                state: submitted ? "QUEUED" : "DRAFT",
                week: 1,
                files: [{ fileId: "f1", name: "notes.pdf", size: 12, digest: "abc" }],
              },
            ],
          });
        }
        if (target.endsWith("/submit") && init?.method === "POST") {
          submitted = true;
          return jsonResponse({ submissionId: "sub-1", status: "QUEUED" });
        }
        return jsonResponse({ error: "UNEXPECTED" }, 500);
      }),
    );

    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root?.render(<StudentDashboard locale="en" />);
    });
    await flush();
    await flush();

    const banner = () => container?.querySelector("[data-testid=next-step]")?.textContent ?? "";
    expect(banner()).toMatch(/upload a document/i);
    const button = container?.querySelector("[data-testid=upload-submit]") as HTMLButtonElement | null;
    expect(button?.disabled).toBe(false);

    await act(async () => {
      button?.click();
    });
    await flush();
    await flush();

    expect(banner()).toMatch(/Wait for Echo's review/);
    expect(banner()).not.toMatch(/upload a document/i);
    expect(container?.querySelector("[data-testid=week-status]")?.textContent).toMatch(/Practical submitted/i);
  });

  it("shows the raw report only to an admin, and keeps it collapsed", async () => {
    const report = [
      "# Cumulative Progress Report — S10001",
      "## 2026-01-01T00:00:00+01:00 Europe/Amsterdam — ACCOUNT_CREATED",
      "```json",
      '{"dataNoticeVersion":"1"}',
      "```",
      "## 2026-01-02T00:00:00+01:00 Europe/Amsterdam — LEGACY_UNVERIFIED",
      "## 2026-01-03T00:00:00+01:00 Europe/Amsterdam — QUIZ_ASSESSMENT_REQUEST",
      '{"assessmentStatus":"RECOMPUTED","attemptId":"abc"}',
    ].join("\n");
    const renderAs = async (role: "STUDENT" | "ADMIN") => {
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string) => {
          const target = String(url);
          if (target.endsWith("/api/mentor/me")) {
            return jsonResponse({
              studentId: "S01",
              displayName: "Learner",
              email: null,
              role,
              unlockedStage: 1,
              currentWeek: 1,
              status: "LESSON_OPEN",
              telegramEnabled: false,
              telegramLinked: false,
            });
          }
          if (target.endsWith("/api/mentor/legacy-import")) return jsonResponse({ unlocksChanged: false });
          if (target.endsWith("/api/mentor/assignment")) return jsonResponse({ status: "LESSON_OPEN", assignment: null });
          if (target.endsWith("/api/mentor/report")) return jsonResponse({ markdown: report, decisions: [] });
          if (target.endsWith("/api/mentor/notifications")) return jsonResponse({ notifications: [] });
          return jsonResponse({ error: "UNEXPECTED" }, 500);
        }),
      );
      container = document.createElement("div");
      document.body.appendChild(container);
      root = createRoot(container);
      await act(async () => {
        root?.render(<StudentDashboard locale="en" />);
      });
      await flush();
      await flush();
    };

    await renderAs("STUDENT");
    expect(container?.querySelector("[data-testid=report-panel]")).toBeNull();
    expect(container?.textContent).not.toMatch(/ACCOUNT_CREATED|LEGACY_UNVERIFIED|QUIZ_ASSESSMENT_REQUEST|dataNoticeVersion|attemptId|assessmentStatus/);
    act(() => root?.unmount());
    container?.remove();

    await renderAs("ADMIN");
    const panel = container?.querySelector("[data-testid=report-panel]") as HTMLDetailsElement | null;
    expect(panel?.tagName).toBe("DETAILS");
    expect(panel?.open).toBe(false);
    expect(panel?.textContent).toContain("ACCOUNT_CREATED");
    expect(panel?.textContent).toContain("attemptId");
  });

  it("shows the rolled Friday for an overdue practical and the upload link only while the window is open", async () => {
    const renderOverdue = async (windowOpen: boolean) => {
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string) => {
          const target = String(url);
          if (target.endsWith("/api/mentor/me")) {
            return jsonResponse({
              studentId: "S01",
              displayName: "Learner",
              email: null,
              role: "STUDENT",
              unlockedStage: 2,
              currentWeek: 3,
              status: "PRACTICAL_OVERDUE",
              telegramEnabled: false,
              telegramLinked: false,
            });
          }
          if (target.endsWith("/api/mentor/legacy-import")) return jsonResponse({ unlocksChanged: false });
          if (target.endsWith("/api/mentor/assignment")) {
            return jsonResponse({ status: "PRACTICAL_OVERDUE", assignment });
          }
          if (target.includes("/api/mentor/daily-log")) {
            return jsonResponse({ dueFriday: "2026-12-04", windowOpen, active: true, state: "PRACTICAL_OVERDUE" });
          }
          if (target.endsWith("/api/mentor/report")) return jsonResponse({ markdown: "", decisions: [] });
          if (target.endsWith("/api/mentor/notifications")) return jsonResponse({ notifications: [] });
          if (target.endsWith("/api/mentor/practicals")) {
            return jsonResponse({ currentWeek: 3, practicalModel: "DAILY_LOG_V1", submissions: [] });
          }
          return jsonResponse({ error: "UNEXPECTED" }, 500);
        }),
      );
      container = document.createElement("div");
      document.body.appendChild(container);
      root = createRoot(container);
      await act(async () => {
        root?.render(<StudentDashboard locale="en" />);
      });
      await flush();
      await flush();
    };

    await renderOverdue(false);
    const closed = container?.querySelector("[data-testid=next-step]")?.textContent ?? "";
    expect(closed).toMatch(/Your practical is overdue/);
    expect(closed).toMatch(/4 Dec 2026/);
    expect(closed).not.toMatch(/Refresh the dashboard/);
    expect(container?.querySelector("[data-testid=next-step-link]")).toBeNull();
    expect(container?.querySelector("[data-testid=assignment-due]")?.textContent).toBe(
      "Due 4 Dec 2026 Europe/Amsterdam",
    );
    act(() => root?.unmount());
    container?.remove();

    await renderOverdue(true);
    expect(container?.querySelector("[data-testid=next-step-link]")?.getAttribute("href")).toBe("/progress#upload");
  });
});
