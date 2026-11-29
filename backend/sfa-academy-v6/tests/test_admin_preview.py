"""Admin preview is a read. It does not unlock a week or store an attempt."""
import pytest
from sfa_api.contracts import Invalid
from .vectors import payload


def _counts(svc):
    quizzes = svc.db.rows("SELECT COUNT(*) AS n FROM quizzes")[0]["n"]
    submissions = svc.db.rows("SELECT COUNT(*) AS n FROM submissions")[0]["n"]
    responses = svc.db.rows("SELECT COUNT(*) AS n FROM responses")[0]["n"]
    return quizzes, submissions, responses


def test_student_stays_locked_and_a_forged_role_does_not_unlock(svc, account):
    student, _token = account
    sid = student["student"]
    before = _counts(svc)
    assert student["role"] != "ADMIN"
    with pytest.raises(Invalid, match="STAGE_LOCKED"):
        svc.authorize(student, 2)
    with pytest.raises(Invalid, match="STAGE_LOCKED"):
        svc.lesson_response(student, 2, {"note": "preview"})
    forged = dict(student)
    forged["role"] = "ADMIN"
    with pytest.raises(Invalid, match="STAGE_LOCKED"):
        svc.authorize(forged, 2)
    assert svc.me(student)["role"] == "STUDENT"
    assert svc.entitlements(sid)["unlockedStage"] == 1
    assert svc.entitlements(sid)["status"] == "LESSON_OPEN"
    assert _counts(svc) == before


def test_admin_can_be_recognized_without_writing_a_locked_week(svc, account):
    student, _token = account
    sid = student["student"]
    before = _counts(svc)
    with svc.db.tx() as c:
        c.execute("UPDATE students SET role='ADMIN' WHERE student=?", (sid,))
    admin = svc.db.rows("SELECT * FROM students WHERE student=?", (sid,))[0]
    assert svc.me(admin)["role"] == "ADMIN"
    assert svc.me(admin)["unlockedStage"] == 1
    with pytest.raises(Invalid, match="STAGE_LOCKED"):
        svc.authorize(admin, 2)
    with pytest.raises(Invalid, match="STAGE_LOCKED"):
        svc.lesson_response(admin, 8, {"note": "read only"})
    packet = payload(stage=2)
    submitted = {
        "attemptId": packet["attemptId"],
        "quizId": packet["quizId"],
        "buildCommit": packet["buildCommit"],
        "items": [
            {key: item[key] for key in ("itemId", "itemHash", "kind", "studentAnswer", "touched", "reflection")}
            for item in packet["items"]
        ],
    }
    with pytest.raises(Invalid, match="locked or historical"):
        svc.quiz_submit(submitted, admin)
    with pytest.raises(Invalid, match="ASSIGNMENT_REQUIRED"):
        svc.draft(admin)
    assert svc.db.rows("SELECT stage FROM students WHERE student=?", (sid,))[0]["stage"] == 1
    assert svc.entitlements(sid)["unlockedStage"] == 1
    assert svc.entitlements(sid)["status"] == "LESSON_OPEN"
    assert _counts(svc) == before
