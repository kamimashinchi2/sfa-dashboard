import json
import pytest
from sfa_api.contracts import Invalid
from sfa_api.grading import published_practical_score, published_score
from .test_units import grade_quiz, input_quiz, practical, risk_evidence
from .vectors import payload, pdecision


def _submit(svc, student, correct):
    raw = payload(correct)
    body = {k: raw[k] for k in ("attemptId", "quizId", "buildCommit")} | {
        "items": [{k: item[k] for k in ("itemId", "itemHash", "kind", "studentAnswer", "touched", "reflection")} for item in raw["items"]]
    }
    return svc.quiz_submit(body, student)


def test_published_score_keeps_zero_and_drops_pending():
    assert published_score("UNVERIFIED", None) is None
    assert published_score("UNVERIFIED", 0) is None
    assert published_score("RECOMPUTED", None) is None
    assert published_score("RECOMPUTED", True) is None
    assert published_score("RECOMPUTED", 0) == 0
    assert published_score("RECOMPUTED", 80) == 80
    assert published_practical_score("QUEUED", {"scores": {"risk": 0, "technicalMacro": 0, "journalPsychology": 0}}) is None
    assert published_practical_score("DELIVERED", {"scores": {"risk": 0, "technicalMacro": 0, "journalPsychology": 0}}) == 0
    assert published_practical_score("DELIVERED", {"scores": {"risk": None, "technicalMacro": 0, "journalPsychology": 0}}) is None


def test_pending_quiz_payload_does_not_coerce_null_to_zero(svc, account):
    student, _ = account
    submitted = input_quiz()
    result = svc.quiz_submit(submitted, student)
    assert result["assessment"]["status"] == "UNVERIFIED"
    assert result["assessment"]["score"] is None
    history = svc.quiz_history(student)["attempts"][0]
    assert history["score"] is None and history["assessmentStatus"] == "UNVERIFIED"
    blob = json.dumps({"feedback": result, "history": svc.quiz_history(student)})
    assert '"score": 0' not in blob and '"score":0' not in blob
    stored = json.loads(svc.db.rows("SELECT body FROM quizzes WHERE attempt=?", (submitted["attemptId"],))[0]["body"])
    assert stored["score"] == 0


def test_recomputed_zero_quiz_stays_zero(svc, account, bank):
    student, _ = account
    result = _submit(svc, student, 0)
    assert result["assessment"]["status"] == "RECOMPUTED"
    assert result["assessment"]["score"] == 0
    assert svc.quiz_history(student)["attempts"][0]["score"] == 0


def test_ungraded_practical_score_is_null_and_a_real_zero_stays_zero(svc, account, bank):
    student, _ = account
    _, decision, rid, lease = grade_quiz(svc, student)
    svc.decision(decision, rid, lease)
    sid = practical(svc, student)
    listed = svc.list_practicals(student)["submissions"][0]
    assert listed["id"] == sid and listed["state"] == "QUEUED" and listed["score"] is None
    zero = pdecision(svc, sid, 0, False)
    svc.decision(zero, "practical:" + sid, svc.claim("practical:" + sid)["leaseToken"], risk_evidence(zero))
    assert svc.practical_score(sid) == 0


def test_new_student_opens_only_the_first_stage(svc):
    token = svc.invite(days=30, max_uses=1).rsplit("/", 1)[1]
    session = svc.signup({
        "inviteToken": token,
        "email": "fresh@example.test",
        "displayName": "Fresh Learner",
        "password": "correct horse battery staple",
        "acceptDataNotice": True,
    })
    student = svc.auth(session)
    me = svc.me(student)
    assert (me["unlockedStage"], me["currentWeek"], me["status"], me["role"]) == (1, 1, "LESSON_OPEN", "STUDENT")
    assert svc.authorize(student, 1) == {"allowed": True, "stage": 1}
    with pytest.raises(Invalid):
        svc.authorize(student, 2)
    with pytest.raises(Invalid):
        svc.authorize(student, 8)
