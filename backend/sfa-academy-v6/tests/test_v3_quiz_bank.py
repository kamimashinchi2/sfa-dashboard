"""v3 week banks score, and old item ids still score. Reports ids and counts only."""
import json
import os
import subprocess
from pathlib import Path

from sfa_api.grading import assess

ROOT = Path(__file__).parents[1]
REPO = ROOT.parents[1]
COMMIT = "c2b8f22"


def _cfg(path):
    return type("Cfg", (), {"answer_key_path": str(path), "quiz_approved": 80, "quiz_partial": 60})()


def _flip(kind, expected):
    if kind == "numeric":
        return "1" if str(expected) in {"0", "0.0", "0.00"} else "0"
    if kind == "mc" and type(expected) is int:
        return 0 if expected != 0 else 1
    if isinstance(expected, list):
        return [] if expected else [0]
    return None


def _packet(quiz_id, rows, wrong=False):
    items = []
    for index, row in enumerate(rows):
        value = _flip(row["kind"], row["answer"]) if wrong and index == 0 else row["answer"]
        items.append(
            {
                "itemId": row["itemId"],
                "itemHash": row["itemHash"],
                "kind": row["kind"],
                "studentAnswer": value,
                "touched": True,
                "clientCorrect": False,
                "topic": row.get("remediationTopic") or "topic",
                "reflection": None,
            }
        )
    return {"quizId": quiz_id, "buildCommit": COMMIT, "items": items}


def _score(cfg, packet):
    result = assess(packet, cfg)
    return {"status": result["status"], "score": result["score"], "verdict": result["verdict"], "reason": result.get("reason")}


def test_answer_shapes_and_legacy_ids(tmp_path):
    current = [
        {"itemId": "L01-Q01", "itemHash": "a" * 64, "kind": "mc", "answer": 1, "remediationTopic": "t"},
        {"itemId": "L01-Q02", "itemHash": "b" * 64, "kind": "numeric", "answer": 100, "remediationTopic": "t"},
        {"itemId": "L01-Q03", "itemHash": "c" * 64, "kind": "numeric", "answer": "1.50", "remediationTopic": "t"},
        {"itemId": "L01-Q04", "itemHash": "d" * 64, "kind": "order", "answer": [1, 0, 2], "remediationTopic": "t"},
        {"itemId": "L01-Q05", "itemHash": "e" * 64, "kind": "mc", "answer": [0, 2], "remediationTopic": "t"},
    ]
    legacy = [{"itemId": "M1-Q1", "itemHash": "f" * 64, "kind": "mc", "answer": 1, "remediationTopic": "t"}]
    key = {"format": "sfa-answer-key", "commit": COMMIT, "quizzes": {"M1": current}, "legacyQuizzes": {"M1": legacy}}
    keys = tmp_path / "keys"
    keys.mkdir()
    (keys / "shapes.json").write_text(json.dumps(key))
    cfg = _cfg(keys)
    given = ["۱۰۰" if row["kind"] == "numeric" and type(row["answer"]) is int else ("1.5" if row["kind"] == "numeric" else ([2, 0] if row["answer"] == [0, 2] else row["answer"])) for row in current]
    perfect = _score(cfg, _packet("M1", [{**row, "answer": answer} for row, answer in zip(current, given)]))
    assert perfect == {"status": "RECOMPUTED", "score": 100, "verdict": "APPROVED", "reason": None}
    missed = _score(cfg, _packet("M1", current, wrong=True))
    assert missed["status"] == "RECOMPUTED" and missed["score"] < 100
    old = _score(cfg, _packet("M1", legacy))
    assert old["score"] == 100 and old["verdict"] == "APPROVED"


def test_extractor_includes_v3_ids_and_scores_them(tmp_path):
    script = ROOT / "tools" / "extract_answer_key.mjs"
    secret = "q" * 48
    env = os.environ.copy()
    env["SFA_QUIZ_ITEM_HMAC_KEY"] = secret
    env.pop("SFA_QUIZ_ITEM_HMAC_FILE", None)
    extracted = subprocess.run(
        ["node", str(script), str(REPO), COMMIT],
        capture_output=True,
        text=True,
        env=env,
    )
    assert extracted.returncode == 0, extracted.stderr
    assert secret not in extracted.stdout
    assert secret not in extracted.stderr
    payload = json.loads(extracted.stdout)
    week_ids = [row["itemId"] for row in payload["quizzes"]["M1"]]
    legacy_ids = [row["itemId"] for row in payload["legacyQuizzes"]["M1"]]
    assert len(week_ids) == 10 and all(item_id.startswith("L01-") for item_id in week_ids)
    assert len(legacy_ids) == 10 and all(item_id.startswith("M1-") for item_id in legacy_ids)
    v3_ids = [
        row["itemId"]
        for quiz_id in ("M1", "M2", "M3", "M4", "M5", "A6", "A7", "A8")
        for row in payload["quizzes"][quiz_id]
    ]
    assert len(v3_ids) == 80 and len(set(v3_ids)) == 80
    keys = tmp_path / "keys"
    keys.mkdir()
    (keys / f"{COMMIT}.json").write_text(extracted.stdout)
    cfg = _cfg(keys)
    perfect = _score(cfg, _packet("M1", payload["quizzes"]["M1"]))
    missed = _score(cfg, _packet("M1", payload["quizzes"]["M1"], wrong=True))
    old = _score(cfg, _packet("M1", payload["legacyQuizzes"]["M1"]))
    assert perfect == {"status": "RECOMPUTED", "score": 100, "verdict": "APPROVED", "reason": None}
    assert missed["status"] == "RECOMPUTED" and missed["score"] < 100
    assert old["score"] == 100 and old["status"] == "RECOMPUTED"
