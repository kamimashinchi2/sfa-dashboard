"use client";

import { useState } from "react";
import RiskGridCalculator from "./RiskGridCalculator";

/**
 * Always-open risk grid for /simulators/risk-grid.
 * This route has no mission. Pass `level` when the student's level is known;
 * otherwise the calculator shows the default cap and names the levels it covers.
 */
export default function RiskGridSimulator({
  level,
}: {
  level?: string | null;
} = {}) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <button
        type="button"
        className="mb-4 min-h-11 border border-gold/50 px-4 text-sm text-gold-soft"
        onClick={() => setOpen(true)}
      >
        Open calculator dialog
      </button>
      <RiskGridCalculator open={open} onClose={() => setOpen(false)} level={level ?? null} />
      {!open ? (
        <p className="text-sm text-fog">Dialog closed — reopen to continue practice.</p>
      ) : null}
    </div>
  );
}
