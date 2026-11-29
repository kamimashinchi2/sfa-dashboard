/** @vitest-environment jsdom */
import { act } from "react";
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContentGate from "./ContentGate";

vi.mock("../../lib/academy/useAuthorizedContent", () => ({
  useAuthorizedContent: () => ({
    status: "locked",
    code: "STAGE_LOCKED",
    reason: { fa: "محتوا قفل است.", en: "Content locked." },
    unlockedStage: 1,
    requestedStage: 5,
    refresh: () => {},
  }),
}));

vi.mock("./ProgressProvider", () => ({
  useProgress: () => ({ progress: { locale: "en" } }),
}));

describe("locked lesson screen", () => {
  let root: Root | null = null;
  let container: HTMLDivElement | null = null;

  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
  });

  it("does not print the unlockedStage debug line", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root?.render(
        <ContentGate missionId="M5">
          {() => null}
        </ContentGate>,
      );
    });
    const text = container.textContent ?? "";
    expect(container.querySelector("[data-testid=content-locked]")).toBeTruthy();
    expect(text).toMatch(/Content locked/);
    expect(text).toMatch(/Back to week 1/);
    expect(container.querySelector("[data-testid=back-to-week]")?.getAttribute("href")).toBe("/academy/missions/M1");
    expect(text).not.toMatch(/unlockedStage=/);
    expect(text).not.toMatch(/requested=/);
    expect(text).not.toMatch(/Stage 5 is locked/);
  });
});
