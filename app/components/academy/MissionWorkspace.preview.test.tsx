/** @vitest-environment jsdom */
import { act } from "react";
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const seen: unknown[][] = [];

vi.mock("../../lib/academy/stageResponses", () => ({
  useServerResponses: (...args: unknown[]) => {
    seen.push(args);
  },
}));

vi.mock("../../lib/academy/useAuthorizedContent", () => ({
  useAuthorizedContent: () => ({
    status: "ready",
    refresh: () => {},
    content: {
      kind: "mission",
      id: "M2",
      stages: [2],
      title: { en: "Week 2", fa: "هفته ۲" },
      summary: { en: "Liquidity", fa: "نقدینگی" },
      lessons: [
        {
          id: "MCFX-L02-C01",
          missionId: "M2",
          stages: [2],
          title: { en: "Chapter", fa: "فصل" },
          core: { en: "Read **GOLD-B** and $R$.", fa: "متن" },
          trap: { en: "", fa: "" },
          reality: { en: "", fa: "" },
          question: { en: "", fa: "" },
          selfReviewRubric: [],
        },
      ],
      preview: true,
    },
  }),
}));

vi.mock("./ProgressProvider", () => ({
  useProgress: () => ({
    progress: { locale: "en", attempts: [] },
    recordAttempt: () => {},
  }),
}));

import MissionWorkspace from "./MissionWorkspace";

describe("admin preview", () => {
  let root: Root | null = null;

  afterEach(() => {
    act(() => root?.unmount());
    root = null;
    document.body.innerHTML = "";
    seen.length = 0;
  });

  it("shows the read-only banner and does not offer a quiz or write progress", () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    act(() => {
      root?.render(<MissionWorkspace missionId="M2" />);
    });
    const text = document.body.textContent ?? "";
    expect(text).toContain("Admin preview – read only");
    expect(text).toContain("GOLD-B");
    expect(text).not.toContain("**");
    expect(text).not.toContain("$R$");
    expect(document.body.querySelector("[data-testid=score-quiz]")).toBeNull();
    expect(document.body.querySelector("[data-testid=optional-warmup]")).toBeNull();
    expect(seen[0]?.[0]).toBeUndefined();
  });
});