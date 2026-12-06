import json
from pathlib import Path

from sfa_api.academy_rules import effective_rules, rules_for_stage
from sfa_api.service import redact_student
from sfa_api.paper_fields import classify_stop, parse_lenient_decimal
from sfa_api.risk import hard_block

ROOT = Path(__file__).resolve().parents[3]
APPROVED = json.loads((ROOT / "content" / "v3" / "rules.json").read_text())
LEGACY = effective_rules(None, json.loads((ROOT / "shared" / "legacy-rules.json").read_text()))


def evidence(stop="STRUCTURAL_HARD", risk="100", reward="200", **extra):
    body = {
        "currentEquity": "10000",
        "riskAmount": risk,
        "netReward": reward,
        "stopType": stop,
        "evidenceRefs": ["p"],
    }
    body.update(extra)
    return body


def test_legacy_fixture_still_blocks_a_mental_stop():
    assert hard_block(evidence("MENTAL"), rules=LEGACY) is True
    assert hard_block(evidence("NONE"), rules=LEGACY) is True
    assert hard_block(evidence(), rules=LEGACY) is False


def test_approved_file_changes_the_stop_gate():
    rules = effective_rules(None, APPROVED)
    assert rules["stopBlockMode"] == "NO_STOP_ONLY"
    assert rules["mentalStopIsHardBlock"] is False
    assert hard_block(evidence("MENTAL"), rules=rules) is False
    assert hard_block(evidence("NONE"), rules=rules) is True
    assert hard_block(evidence(tradeStyle="SCALP", netReward="150"), rules=rules) is True
    assert hard_block(evidence(tradeStyle="SWING", netReward="150"), rules=rules) is False
    assert hard_block(evidence(netReward="150"), rules=rules) is True
    assert hard_block(evidence(stopMove="PLANNED"), rules=rules) is False
    assert hard_block(evidence(stopMove="NO_MOVE"), rules=rules) is False
    assert hard_block(evidence(stopMove="OTHER"), rules=rules) is True
    assert hard_block(evidence(stopMove="INVALIDATION_EXIT", stopMoveReason=""), rules=rules) is True
    assert hard_block(evidence(stopMove="INVALIDATION_EXIT", stopMoveReason="The level broke."), rules=rules) is False
    assert hard_block(evidence(stopMoved="unplanned"), rules=rules) is False


def test_two_percent_is_allowed_only_in_l05():
    l05 = effective_rules("L05", APPROVED)
    l01 = effective_rules("L01", APPROVED)
    assert l05["maxRiskPctPerTrade"] == "2.00"
    assert l01["maxRiskPctPerTrade"] == "1.00"
    assert hard_block(evidence(risk="200", reward="400"), rules=l05) is False
    assert hard_block(evidence(risk="201", reward="500"), rules=l05) is True
    assert hard_block(evidence(risk="200", reward="400"), rules=l01) is True


def test_l05_packet_carries_situations_and_hides_approval():
    packet = rules_for_stage(5, APPROVED)
    assert packet["dailyActiveRiskCap"] == "STUDENT_PRESTATED"
    assert "75" in packet["weeklyCompliancePause"]
    assert packet["situations"]
    assert "approval" not in packet
    assert "Kamyar" not in json.dumps(packet)


EFFECTIVE_KEYS = {
    "maxRiskPctPerTrade",
    "minRiskPctPerTrade",
    "stopRequirement",
    "mentalStopIsHardBlock",
    "minNetRR",
    "stopBlockMode",
    "unplannedStopMoveIsHardBlock",
    "plannedStopMoveAllowed",
    "dailyLossCapPct",
    "minNetRRByStyle",
    "stopMoveReasons",
}


def test_effective_includes_style_floors_and_stop_move_reasons():
    defaults = APPROVED["defaults"]
    # Stage 1 (L01) and stage 4 (L04) keep the default maps. L05 overrides risk only.
    for stage in (1, 4, 5):
        packet = rules_for_stage(stage, APPROVED)
        effective = packet["effective"]
        assert set(effective) == EFFECTIVE_KEYS
        assert effective["minNetRRByStyle"] == {"SCALP": "2.00", "SWING": None}
        assert effective["minNetRRByStyle"] == defaults["minNetRRByStyle"]
        assert effective["stopMoveReasons"] == defaults["stopMoveReasons"]
        assert effective["unplannedStopMoveIsHardBlock"] is True
        assert effective["plannedStopMoveAllowed"] is True
        assert "dailyActiveRiskCap" not in effective
        assert "weeklyCompliancePause" not in effective
        assert "approval" not in packet
        assert "Kamyar" not in json.dumps(packet)
    assert rules_for_stage(1, APPROVED)["effective"]["maxRiskPctPerTrade"] == "1.00"
    assert rules_for_stage(4, APPROVED)["effective"]["maxRiskPctPerTrade"] == "1.00"
    assert rules_for_stage(4, APPROVED)["situations"] == []
    l05 = rules_for_stage(5, APPROVED)
    assert l05["level"] == "L05"
    assert l05["effective"]["maxRiskPctPerTrade"] == "2.00"
    assert l05["dailyActiveRiskCap"] == "STUDENT_PRESTATED"
    assert l05["weeklyCompliancePause"] == APPROVED["levels"]["L05"]["weeklyCompliancePause"]
    overridden = {
        **APPROVED,
        "levels": {
            **APPROVED["levels"],
            "L01": {
                **APPROVED["levels"]["L01"],
                "minNetRRByStyle": {"SWING": "3.00"},
                "stopMoveReasons": {"OTHER": {"unplannedWideningOrRemoval": "MENTOR_REVIEW"}},
            },
        },
    }
    merged = rules_for_stage(1, overridden)["effective"]
    assert merged["minNetRRByStyle"] == {"SCALP": "2.00", "SWING": "3.00"}
    assert merged["stopMoveReasons"]["PLANNED"] == defaults["stopMoveReasons"]["PLANNED"]
    assert merged["stopMoveReasons"]["INVALIDATION_EXIT"] == defaults["stopMoveReasons"]["INVALIDATION_EXIT"]
    assert merged["stopMoveReasons"]["OTHER"] == {"unplannedWideningOrRemoval": "MENTOR_REVIEW"}
    # The packet copy does not retune the gate. OTHER stays a hard block in code.
    rules = effective_rules("L01", overridden)
    assert hard_block(evidence(stopMove="OTHER"), rules=rules) is True
    assert hard_block(evidence(tradeStyle="SWING", netReward="250"), rules=rules) is True
    assert hard_block(evidence(tradeStyle="SWING", netReward="300"), rules=rules) is False


def test_student_redaction_drops_the_mentor_rule_maps():
    hidden = redact_student({
        "academyRules": {
            "effective": {
                "minNetRRByStyle": {"SCALP": "2.00", "SWING": None},
                "stopMoveReasons": {"OTHER": {"unplannedWideningOrRemoval": "HARD_BLOCK"}},
            }
        },
        "note": {
            "minNetRRByStyle": {"SWING": None},
            "stopMoveReasons": {"PLANNED": {"hardBlock": False}},
            "ok": 1,
        },
    })
    assert hidden == {"note": {"ok": 1}}


def test_reset_test_account_refuses_a_student_and_clears_a_flagged_one(svc, account):
    from sfa_api.contracts import Invalid
    import pytest
    student, _session = account
    with pytest.raises(Invalid, match="TEST_ACCOUNT_REQUIRED"):
        svc.reset_test_account(student["student"])
    svc.enable_test_account(student["student"], 1, "bot E2E test")
    wiped = svc.reset_test_account(student["student"])
    assert wiped["reset"] is True and wiped["isTestAccount"] is True
    row = svc.db.rows("SELECT is_test_account, stage, current_week FROM students WHERE student=?", (student["student"],))[0]
    assert row["is_test_account"] and row["stage"] == 1 and row["current_week"] == 1
    assert len(svc.db.rows("SELECT week FROM weeks WHERE student=?", (student["student"],))) == 1


def test_echo_packet_markers_and_a_level_style_override(svc, account):
    from sfa_api.daily import _unsafe_reasons
    from sfa_api.academy_rules import effective_rules
    student, _session = account
    _arm = __import__('tests.test_daily_log', fromlist=['_arm'])._arm
    _trade = __import__('tests.test_daily_log', fromlist=['_trade'])._trade
    at = __import__('tests.test_daily_log', fromlist=['at']).at
    _arm(svc, student, at(2026, 11, 24, 9), stage=1)
    svc.create_daily_entry(student, _trade(tradeStyle='SWING', netRR='1.2', stopMove='INVALIDATION_EXIT', stopMoveReason='The swing high failed.'))
    sid = __import__('tests.test_daily_log', fromlist=['_submit_friday'])._submit_friday(svc, student, bypass_days_gate=True)
    packet = next(item for item in svc.queue() if item['requestId'] == 'practical:' + sid)['dailyLog']
    assert packet['swingRRJudgement'] == 'MENTOR'
    assert packet['invalidationExitJudgement'] == 'MENTOR'
    assert packet['invalidationExitPolicy'] == 'HEAVY_PENALTY'
    assert packet['academyRules']['situations']
    view = json.dumps(svc.daily_log_view(student))
    assert 'swingRRJudgement' not in view and 'HEAVY_PENALTY' not in view and 'invalidationExitJudgement' not in view
    assert 'minNetRRByStyle' not in view and 'stopMoveReasons' not in view
    echo_rules = packet['academyRules']['effective']
    assert echo_rules['minNetRRByStyle']['SWING'] is None
    assert echo_rules['stopMoveReasons']['INVALIDATION_EXIT']['emotionalOrUnexplained'] == 'HEAVY_PENALTY'
    rules = effective_rules('L09', {**APPROVED, 'levels': {**APPROVED['levels'], 'L09': {'minNetRRByStyle': {'SWING': '3.00'}}}})
    assert 'NET_RR_UNDER_2' in _unsafe_reasons({'stopType': 'hard', 'riskPct': '1', 'netRR': '2.5', 'tradeStyle': 'SWING'}, rules)
    assert 'NET_RR_UNDER_2' not in _unsafe_reasons({'stopType': 'hard', 'riskPct': '1', 'netRR': '1.2', 'tradeStyle': 'SWING'}, effective_rules(None, APPROVED))
    assert 'STOP_MOVE_OTHER' in _unsafe_reasons({'stopType': 'hard', 'riskPct': '1', 'netRR': '3', 'tradeStyle': 'SCALP', 'stopMove': 'OTHER'}, effective_rules(None, APPROVED))
    assert _unsafe_reasons({'stopType': 'hard', 'riskPct': '1', 'netRR': '3', 'stopMoved': 'unplanned'}, effective_rules(None, APPROVED)) == []


def test_old_free_text_paper_fields_parse():
    assert classify_stop("Hard structural stop (below the swept low)") == "HARD_STRUCTURAL"
    assert classify_stop("mental") == "MENTAL"
    assert classify_stop("") == "NONE"
    assert parse_lenient_decimal("1% (100)") == parse_lenient_decimal("1.00")
    assert parse_lenient_decimal("about 2.2") == parse_lenient_decimal("2.20")
