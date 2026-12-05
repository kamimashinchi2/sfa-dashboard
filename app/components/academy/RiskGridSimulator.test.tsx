/** @vitest-environment jsdom */
import { act, type ReactNode } from "react";
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import RiskGridSimulator from "./RiskGridSimulator";

vi.mock("./ProgressProvider", () => ({
  useProgress: () => ({ progress: { locale: "en", selectedStage: 1 } }),
}));

describe("risk-grid simulator route", () => {
  let root: Root | null = null;

  afterEach(() => {
    act(() => root?.unmount());
    root = null;
    document.body.innerHTML = "";
  });

  function render(node: ReactNode) {
    const host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    act(() => {
      root?.render(node);
    });
  }

  function text(): string {
    return document.body.textContent ?? "";
  }

  function choose(style: "SCALP" | "SWING") {
    const select = document.body.querySelector("[data-testid=risk-style]") as HTMLSelectElement;
    act(() => {
      select.value = style;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }

  it("shows the default cap and the scalp floor when no level is set", () => {
    render(<RiskGridSimulator />);
    const body = text();
    expect(body).toMatch(/The default risk cap is 1%/);
    expect(body).toMatch(/L05 allows up to 2%/);
    expect(body).toMatch(/Net reward is at least 1:2/);
    expect(body).toMatch(/only when no stop is registered/);
    expect(body).toMatch(/Load 1% example/);
    expect(body).not.toMatch(/unsafe/i);
    expect(body).not.toMatch(/1% max/);
  });

  it("does not invent a swing floor on the default level", () => {
    render(<RiskGridSimulator />);
    choose("SWING");
    const body = text();
    expect(body).toMatch(/The default risk cap is 1%/);
    expect(body).toMatch(/SWING has no numeric net R:R floor unless the chapter sets one/);
    expect(body).toMatch(/judged per chapter/);
    expect(body).not.toMatch(/1:2/);
    expect(body).not.toMatch(/unsafe/i);
  });

  it("uses the L05 cap for a scalp", () => {
    render(<RiskGridSimulator level="L05" />);
    const body = text();
    expect(body).toMatch(/Risk is at most 2% of equity\. It applies to L05/);
    expect(body).toMatch(/Net reward is at least 1:2/);
    expect(body).toMatch(/Load 2% example/);
    expect(body).not.toMatch(/unsafe/i);
    expect(body).not.toMatch(/at most 1%/);
  });

  it("keeps swing on L05 free of a numeric floor", () => {
    render(<RiskGridSimulator level="L05" />);
    choose("SWING");
    const body = text();
    expect(body).toMatch(/Risk is at most 2% of equity\. It applies to L05/);
    expect(body).toMatch(/SWING has no numeric net R:R floor unless the chapter sets one/);
    expect(body).toMatch(/judged per chapter/);
    expect(body).not.toMatch(/1:2/);
    expect(body).not.toMatch(/unsafe/i);
  });
});
