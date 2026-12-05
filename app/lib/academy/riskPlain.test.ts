import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { effectiveRiskRules, type RiskRulesDocument } from "./academyRules";
import { riskPlainLines } from "./riskPlain";

const approved = JSON.parse(
  readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), "../../../content/v3/rules.json"), "utf8"),
) as RiskRulesDocument;

describe("calculator wording follows the approved rules", () => {
  it("states 1% and 1:2 for a scalp, and no numeric floor for a swing", () => {
    const rules = effectiveRiskRules("L01", approved);
    const scalp = riskPlainLines({
      rules,
      issues: [],
      style: "SCALP",
      stopType: "HARD_STRUCTURAL",
      locale: "en",
    });
    expect(scalp[0]).toBe("Risk is at most 1% of equity.");
    expect(scalp[2]).toBe("Net reward is at least 1:2.");
    expect(scalp.join(" ")).not.toMatch(/hard structural stop is required/i);

    const swing = riskPlainLines({
      rules,
      issues: [],
      style: "SWING",
      stopType: "HARD_STRUCTURAL",
      locale: "en",
    });
    expect(swing[2]).toBe(
      "SWING has no numeric net R:R floor unless the chapter sets one. It is judged per chapter.",
    );
    expect(swing[2]).not.toMatch(/1:2/);
  });

  it("uses the 2% L05 cap and blocks only a missing stop", () => {
    const rules = effectiveRiskRules("L05", approved);
    const lines = riskPlainLines({
      rules,
      issues: [{ code: "RISK_PCT_HARD_BLOCK" }],
      style: "SCALP",
      stopType: "HARD_STRUCTURAL",
      locale: "en",
    });
    expect(lines[0]).toBe("Risk is above 2% of equity.");
    expect(lines[1]).toMatch(/registered stop is in place/i);
    expect(lines[1]).toMatch(/only when no stop is registered/i);

    const missing = riskPlainLines({
      rules,
      issues: [{ code: "NO_STOP" }],
      style: "SCALP",
      stopType: "NONE",
      locale: "en",
    });
    expect(missing[1]).toBe("No registered stop. That is a hard block.");

    const mental = riskPlainLines({
      rules,
      issues: [],
      style: "SCALP",
      stopType: "MENTAL",
      locale: "fa",
    });
    expect(mental[1]).toMatch(/حد ذهنی/);
    expect(mental.join(" ")).not.toMatch(/ساختاری سخت لازم/);
  });

  it("keeps a chapter swing floor when the rules name one", () => {
    const rules = effectiveRiskRules("L09", {
      ...approved,
      levels: { ...approved.levels, L09: { minNetRRByStyle: { SWING: "3.00" } } },
    });
    const lines = riskPlainLines({
      rules,
      issues: [{ code: "NET_RR_BELOW_2" }],
      style: "SWING",
      stopType: "HARD_STRUCTURAL",
      locale: "en",
    });
    expect(lines[2]).toBe("Net reward is below 1:3.");
  });
});
