import { describe, expect, it } from "vitest";
import { stages } from "../curriculum";
import { getAdvanced } from "./advancedCurriculum";
import { getMission, stageTitles } from "./curriculum";
import { V3_CHAPTERS } from "./generated/v3Chapters";
import { V3_LEVELS } from "./generated/v3Manifest";
import { publicAdvancedOutline, publicMissionOutline, publicStageTitles } from "./publicCatalog";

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

  it("uses the first manifest chapter for M2, M5, and A6 as well", () => {
    for (const id of ["M2", "M3", "M4", "M5"] as const) {
      expect(publicMissionOutline(id)?.title).toEqual(getMission(id)?.title);
    }
    for (const id of ["A6", "A7", "A8"] as const) {
      expect(publicAdvancedOutline(id)?.title).toEqual(getAdvanced(id)?.title);
    }
    expect(getMission("M2")?.title).toEqual({
      en: "M2 — Liquidity and Trade Execution Mechanics",
      fa: "M2 — نقدینگی و سازوکار اجرای معامله",
    });
    expect(getMission("M2")?.title.en).toBe(`M2 — ${openingTitle("L02").en}`);
    expect(getMission("M2")?.title.fa).toBe(`M2 — ${openingTitle("L02").fa}`);
    expect(getMission("M3")?.title.en).toBe(`M3 — ${openingTitle("L03").en}`);
    expect(getMission("M4")?.title.en).toBe(`M4 — ${openingTitle("L04").en}`);
    expect(getMission("M5")?.title).toEqual({
      en: "M5 — Intermarket Relationships, Treasury Bond Yields, Dollar, and Gold",
      fa: "M5 — روابط بین‌بازاری، بازده اوراق خزانه، دلار و طلا",
    });
    expect(getMission("M5")?.title.en).toBe(`M5 — ${openingTitle("L05").en}`);
    expect(getAdvanced("A6")?.title).toEqual({
      en: "A6 — Data Design, Time-Series Quality, and Preventing Information Leakage",
      fa: "A6 — طراحی داده، کیفیت سری زمانی و جلوگیری از نشت اطلاعات",
    });
    expect(getAdvanced("A6")?.title.fa).toBe(`A6 — ${openingTitle("L06").fa}`);
    expect(getAdvanced("A7")?.title.en).toBe(`A7 — ${openingTitle("L07").en}`);
    expect(getAdvanced("A8")?.title.fa).toBe(`A8 — ${openingTitle("L08").fa}`);
  });

  it("names level-map stages 7 and 8 with the v3 opening chapters", () => {
    expect(publicStageTitles[7]).toEqual(openingTitle("L07"));
    expect(publicStageTitles[8]).toEqual(openingTitle("L08"));
    expect(stageTitles[7]).toEqual(publicStageTitles[7]);
    expect(stageTitles[8]).toEqual(publicStageTitles[8]);
    expect(publicStageTitles[7]).toEqual({
      en: "Probability Modeling, Expectancy, and Heavy-Tailed Distributions",
      fa: "مدل‌سازی احتمال، امید ریاضی و توزیع‌های دنباله‌سنگین",
    });
    expect(publicStageTitles[8]).toEqual({
      en: "Data Preparation and Feature Engineering for AI",
      fa: "آماده‌سازی داده و مهندسی ویژگی برای هوش مصنوعی",
    });
    expect(stages.find((stage) => stage.id === 7)?.title).toBe(publicStageTitles[7].en);
    expect(stages.find((stage) => stage.id === 8)?.title).toBe(publicStageTitles[8].en);
    expect(JSON.stringify(stages)).not.toMatch(/Risk Discipline & Simulation Math|Capstone Macro Notebook/);
    expect(JSON.stringify({ stageTitles, publicStageTitles })).not.toMatch(
      /Risk Discipline & Simulation Math|Capstone Macro Notebook|انضباط ریسک و ریاضی شبیه‌سازی|دفتر کلان پایانی/,
    );
  });
});
