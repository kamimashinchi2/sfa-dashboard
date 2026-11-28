import type { EffectiveRiskRules } from "./academyRules";

/** SCALP uses its floor. SWING uses its floor, and null means no numeric floor.
 * A missing style falls back to minNetRR.
 */
export function rrFloor(
  rules: EffectiveRiskRules,
  style: string | null | undefined,
): string | null {
  const floors = rules.minNetRRByStyle ?? {};
  if ((style === "SCALP" || style === "SWING") && Object.prototype.hasOwnProperty.call(floors, style)) {
    return floors[style] ?? null;
  }
  return rules.minNetRR;
}

/** Score only stopMove. Plans that omit it are unscored on that question. */
export function stopMoveHardBlock(paper: {
  stopMove?: string | null;
  stopMoveReason?: string | null;
}): boolean {
  if (!paper.stopMove) return false;
  if (paper.stopMove === "OTHER") return true;
  if (paper.stopMove === "INVALIDATION_EXIT") return !paper.stopMoveReason?.trim();
  return false;
}
