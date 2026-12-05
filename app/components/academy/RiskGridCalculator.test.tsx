/** @vitest-environment jsdom */
import { act } from "react";
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import RiskGridCalculator from "./RiskGridCalculator";

vi.mock("./ProgressProvider", () => ({
  useProgress: () => ({ progress: { locale: "en" } }),
}));

describe("risk calculator rules", () => {
  let root: Root | null = null;

  afterEach(() => {
    act(() => root?.unmount());
    root = null;
    document.body.innerHTML = "";
  });

  async function open(missionId: string | null) {
    const host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    await act(async () => {
      root?.render(
        <RiskGridCalculator open missionId={missionId} onClose={() => {}} />,
      );
    });
    return document.body.querySelector("[data-testid=risk-plain]")?.textContent ?? "";
  }

  it("reads 1% for week 1 and 2% from L05", async () => {
    expect(await open("M1")).toMatch(/Risk is at most 1% of equity/);
    expect(document.body.textContent).toMatch(/Net reward is at least 1:2/);
    expect(document.body.textContent).toMatch(/Load 1% example/);
    expect(document.body.textContent).not.toMatch(/unsafe/i);
    act(() => root?.unmount());
    document.body.innerHTML = "";
    expect(await open("M5")).toMatch(/Risk is at most 2% of equity/);
    expect(document.body.textContent).toMatch(/Load 2% example/);
    expect(document.body.textContent).not.toMatch(/at most 1%/);
  });

  it("does not invent a 1:2 floor for a swing", async () => {
    await open("M1");
    const select = document.body.querySelector("[data-testid=risk-style]") as HTMLSelectElement;
    await act(async () => {
      select.value = "SWING";
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
    const text = document.body.querySelector("[data-testid=risk-plain]")?.textContent ?? "";
    expect(text).toMatch(/judged per chapter/);
    expect(text).toMatch(/no numeric net R:R floor/);
    expect(text).not.toMatch(/1:2/);
    expect(text).not.toMatch(/hard structural stop is required/i);
  });
});
