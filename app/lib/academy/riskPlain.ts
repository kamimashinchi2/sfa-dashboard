import { effectiveRiskRules, type EffectiveRiskRules } from "./academyRules";
import type { StopType } from "./contracts";
import { rrFloor } from "./paperPlanRules";

export type RiskStyle = "SCALP" | "SWING";

/** "2.00" → "2", "1.50" → "1.5". Non-numeric text is returned unchanged. */
export function displayPct(raw: string): string {
  if (!/^\d+(\.\d+)?$/.test(raw)) return raw;
  const [whole, frac = ""] = raw.split(".");
  const trimmed = frac.replace(/0+$/, "");
  const head = String(Number(whole));
  return trimmed ? `${head}.${trimmed}` : head;
}

/** "2.00" → "1:2". The ratio is the rule's own floor, not a separate rule. */
export function displayRewardRatio(floor: string): string {
  return `1:${displayPct(floor)}`;
}

export function riskPlainLines(input: {
  rules: EffectiveRiskRules;
  issues: { code: string }[];
  style: RiskStyle;
  stopType: StopType;
  locale: "fa" | "en";
  /** Null means no mission and no level: state the default and name where it applies. */
  level?: string | null;
}): string[] {
  const { rules, issues, style, stopType, locale, level } = input;
  const fa = locale === "fa";
  const pct = displayPct(rules.maxRiskPctPerTrade);
  const overRisk = issues.some(
    (issue) => issue.code === "RISK_PCT_HARD_BLOCK" || issue.code === "ACTUAL_RISK_OVER_CAP",
  );
  const l05Cap = displayPct(effectiveRiskRules("L05").maxRiskPctPerTrade);
  const defaultScope = fa
    ? `این سقف پیش‌فرض است و برای هر سطحی است که سقف خودش را تعیین نکرده. L05 تا ${l05Cap}٪ مجاز است.`
    : `This default cap applies to every level that does not set its own cap. L05 allows up to ${l05Cap}%.`;
  const named = level ? (fa ? ` این سقف برای ${level} است.` : ` It applies to ${level}.`) : "";
  const risk =
    level === null
      ? overRisk
        ? fa
          ? `ریسک بیش از ${pct}٪ سرمایه است. ${defaultScope}`
          : `Risk is above ${pct}% of equity. ${defaultScope}`
        : fa
          ? `سقف ریسک پیش‌فرض ${pct}٪ است. ${defaultScope}`
          : `The default risk cap is ${pct}%. ${defaultScope}`
      : overRisk
        ? fa
          ? `ریسک بیش از ${pct}٪ سرمایه است.${named}`
          : `Risk is above ${pct}% of equity.${named}`
        : fa
          ? `ریسک حداکثر ${pct}٪ سرمایه است.${named}`
          : `Risk is at most ${pct}% of equity.${named}`;

  const blocksMental = rules.stopBlockMode === "MENTAL_OR_NONE" && rules.mentalStopIsHardBlock;
  const noStop = stopType === "NONE" || issues.some((issue) => issue.code === "NO_STOP");
  let stop: string;
  if (blocksMental) {
    const blocked = noStop || stopType === "MENTAL" || issues.some((issue) => issue.code === "MENTAL_STOP");
    stop = blocked
      ? fa
        ? "حد ضرر ساختاری سخت لازم است."
        : "A hard structural stop is required."
      : fa
        ? "حد ضرر ساختاری سخت ثبت شده است."
        : "A hard structural stop is in place.";
  } else if (noStop) {
    stop = fa
      ? "حد ضرر ثبت‌شده‌ای نیست. این یک توقف سخت است."
      : "No registered stop. That is a hard block.";
  } else if (stopType === "MENTAL") {
    stop = fa
      ? "حد ذهنی توقف سخت نیست. توقف سخت فقط وقتی است که حد ضرری ثبت نشده باشد."
      : "A mental stop is not a hard block. A hard block applies only when no stop is registered.";
  } else {
    stop = fa
      ? "حد ضرر ثبت شده است. توقف سخت فقط وقتی است که حد ضرری ثبت نشده باشد."
      : "A registered stop is in place. A hard block applies only when no stop is registered.";
  }

  const floor = rrFloor(rules, style);
  const below = issues.some((issue) => issue.code === "NET_RR_BELOW_2");
  let reward: string;
  if (floor == null) {
    const name = style === "SWING" ? (fa ? "سوئینگ" : "SWING") : fa ? "اسکالپ" : "SCALP";
    reward = fa
      ? `${name} کف عددی برای نسبت پاداش خالص ندارد، مگر اینکه فصل یکی تعیین کند. قضاوت با همان فصل است.`
      : `${name} has no numeric net R:R floor unless the chapter sets one. It is judged per chapter.`;
  } else {
    const ratio = displayRewardRatio(floor);
    reward = below
      ? fa
        ? `پاداش خالص کمتر از ${ratio} است.`
        : `Net reward is below ${ratio}.`
      : fa
        ? `پاداش خالص حداقل ${ratio} است.`
        : `Net reward is at least ${ratio}.`;
  }
  return [risk, stop, reward];
}
