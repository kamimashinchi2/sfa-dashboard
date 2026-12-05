import { describe, expect, it } from "vitest";
import { getAdvanced } from "./advancedCurriculum";
import { getMission } from "./curriculum";
import { V3_CHAPTERS } from "./generated/v3Chapters";
import { V3_LEVELS } from "./generated/v3Manifest";
import { publicAdvancedOutline, publicMissionOutline } from "./publicCatalog";

function openingTitle(level: string): { fa: string; en: string } {
  const row = V3_LEVELS.find((item) => item.level === level);
  const code = row?.chapters[0];
  if (!code) throw new Error(`missing ${level}`);
  return V3_CHAPTERS[code as keyof typeof V3_CHAPTERS].title;
}

describe("student-facing track titles", () => {
  it("uses the first L01 chapter the manifest lists for every M1 title", () => {
    const title = openingTitle("L01");
    const expected = { en: `M1 — ${title.en}`, fa: `M1 — ${title.fa}` };
    expect(title.en).toBe("FX Market Structure, Broker, and Trading Contracts");
    expect(title.fa).toBe("ساختار بازار FX، کارگزار و قراردادهای معاملاتی");
    expect(getMission("M1")?.title).toEqual(expected);
    expect(publicMissionOutline("M1")?.title).toEqual(expected);
  });

  it("keeps M2–A8 catalogs on the same title, and mismatched ones on the manifest chapter", () => {
    for (const id of ["M2", "M3", "M4", "M5"] as const) {
      expect(publicMissionOutline(id)?.title).toEqual(getMission(id)?.title);
    }
    for (const id of ["A6", "A7", "A8"] as const) {
      expect(publicAdvancedOutline(id)?.title).toEqual(getAdvanced(id)?.title);
    }
    expect(getMission("M3")?.title.en).toBe(`M3 — ${openingTitle("L03").en}`);
    expect(getMission("M3")?.title.fa).toBe(`M3 — ${openingTitle("L03").fa}`);
    expect(getMission("M4")?.title.en).toBe(`M4 — ${openingTitle("L04").en}`);
    expect(getAdvanced("A7")?.title.en).toBe(`A7 — ${openingTitle("L07").en}`);
    expect(getAdvanced("A8")?.title.fa).toBe(`A8 — ${openingTitle("L08").fa}`);
    expect(getMission("M2")?.title.en).toBe("M2 — Liquidity & Order Types");
    expect(getMission("M5")?.title.en).toBe("M5 — Intermarket");
    expect(getAdvanced("A6")?.title.en).toBe("A6 — Research Lab");
  });
});
