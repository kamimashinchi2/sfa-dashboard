/** Numeric risk bounds for the client grader. Situations are omitted on purpose. */
export const V3_RISK_RULES = {
  "defaults": {
    "maxRiskPctPerTrade": "1.00",
    "stopRequirement": "REGISTERED_STOP",
    "mentalStopIsHardBlock": false,
    "minNetRR": "2.00",
    "minNetRRByStyle": {
      "SCALP": "2.00",
      "SWING": null
    },
    "stopBlockMode": "NO_STOP_ONLY",
    "unplannedStopMoveIsHardBlock": true,
    "plannedStopMoveAllowed": true,
    "stopMoveReasons": {
      "PLANNED": {
        "writtenReasonRequired": false,
        "hardBlock": false
      },
      "INVALIDATION_EXIT": {
        "writtenReasonRequired": true,
        "hardBlockWhenReasonMissing": true,
        "emotionalOrUnexplained": "HEAVY_PENALTY"
      },
      "OTHER": {
        "unplannedWideningOrRemoval": "HARD_BLOCK"
      }
    },
    "dailyLossCapPct": null
  },
  "levels": {
    "L00": {},
    "L01": {},
    "L02": {},
    "L03": {},
    "L05": {
      "maxRiskPctPerTrade": "2.00"
    },
    "L06": {},
    "L07": {}
  }
} as const;
