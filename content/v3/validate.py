#!/usr/bin/env python3
"""Validate the SFA v3 content pack against FORMAT.md. Prints only ids, never key values."""
import json, os, sys, glob
ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = "/workspace/academy/notebook-v3/md"
errs, warns = [], []
def load(p):
    try:
        with open(p, encoding="utf-8") as f: return json.load(f)
    except Exception as e:
        errs.append(f"{os.path.relpath(p, ROOT)}: cannot parse ({e.__class__.__name__})"); return None
def is_text(t): return isinstance(t, dict) and isinstance(t.get("fa"), str) and isinstance(t.get("en"), str) and t["fa"].strip() and t["en"].strip()
def chk_text(where, obj, key, required=False):
    if key not in obj or obj[key] is None:
        if required: errs.append(f"{where}: missing {key}")
        return
    v = obj[key]
    if isinstance(v, list):
        for i, t in enumerate(v):
            if not is_text(t): errs.append(f"{where}: {key}[{i}] is not a Text with fa+en")
    elif not is_text(v): errs.append(f"{where}: {key} is not a Text with fa+en")
ANSWER_FIELDS = {"answer", "answers", "correct", "correctAnswer", "correctIndex", "key", "solution"}
def scan_answers(where, o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in ANSWER_FIELDS: errs.append(f"{where}: public quiz contains answer field '{k}'")
            scan_answers(where, v)
    elif isinstance(o, list):
        for v in o: scan_answers(where, v)

m = load(os.path.join(ROOT, "manifest.json"))
if not m: print("\n".join(errs) or "manifest.json missing"); sys.exit(1)
src_codes = sorted(os.path.basename(p)[:-3] for p in glob.glob(os.path.join(SRC, "MCFX-L*-C*.md")))
listed = []
for lv in m.get("levels", []):
    L = lv.get("level"); chs = lv.get("chapters", [])
    listed += chs
    if not (6 <= len(chs) <= 12): warns.append(f"{L}: {len(chs)} chapters (expected 6-12)")
    if L == "L00" and (lv.get("graded") or not lv.get("public")): errs.append("L00 must be public and ungraded")
    for i, c in enumerate(chs, 1):
        p = os.path.join(ROOT, "chapters", c + ".json")
        if not os.path.exists(p): errs.append(f"{L}: chapter file missing {c}"); continue
        ch = load(p)
        if not ch: continue
        w = f"chapters/{c}"
        if ch.get("code") != c or ch.get("level") != L: errs.append(f"{w}: code/level mismatch")
        if ch.get("order") != i: warns.append(f"{w}: order {ch.get('order')} != manifest position {i}")
        for k in ("title", "body", "question"): chk_text(w, ch, k, True)
        for k in ("objectives", "workedExample", "riskExample", "trap", "reality", "summary", "selfReviewRubric"): chk_text(w, ch, k)
        for j, ex in enumerate(ch.get("exercises") or []):
            chk_text(f"{w} exercises[{j}]", ex, "prompt", True); chk_text(f"{w} exercises[{j}]", ex, "selfCheck")
        refs = ch.get("sourceRefs") or []
        if not refs: errs.append(f"{w}: no sourceRefs")
        for r in refs:
            fp = r.split("#")[0]; fp = fp if os.path.isabs(fp) else os.path.join(os.path.dirname(SRC), fp)
            if not os.path.exists(fp): errs.append(f"{w}: sourceRef file not found {r}")
        if not ch.get("enReviewed"): warns.append(f"{w}: English not reviewed")
    if not lv.get("graded"): continue
    q = load(os.path.join(ROOT, "quizzes", f"{L}.quiz.json")) if os.path.exists(os.path.join(ROOT, "quizzes", f"{L}.quiz.json")) else errs.append(f"{L}: quiz missing")
    k = load(os.path.join(ROOT, "keys", f"{L}.key.json")) if os.path.exists(os.path.join(ROOT, "keys", f"{L}.key.json")) else errs.append(f"{L}: key missing")
    hw = os.path.join(ROOT, "homework", f"{L}.json")
    if not os.path.exists(hw): errs.append(f"{L}: homework missing")
    else:
        h = load(hw)
        if h:
            chk_text(f"homework/{L}", h, "dailyTask", True); chk_text(f"homework/{L}", h, "checklist")
            if h.get("fridayPlanRequired") and lv.get("advancedId") != "A8": errs.append(f"homework/{L}: fridayPlanRequired only allowed for A8")
    if q:
        scan_answers(f"quizzes/{L}", q)
        items = q.get("items", [])
        if len(items) != 10: errs.append(f"quizzes/{L}: {len(items)} items (need 10)")
        ids = [it.get("id") for it in items]
        if len(set(ids)) != len(ids): errs.append(f"quizzes/{L}: duplicate ids")
        for it in items:
            w = f"quizzes/{L} {it.get('id')}"
            if it.get("kind") not in ("mc", "numeric", "order"): errs.append(f"{w}: bad kind")
            chk_text(w, it, "prompt", True); chk_text(w, it, "rationale", True)
            if it.get("kind") == "mc" and len(it.get("options") or []) != 4: errs.append(f"{w}: mc needs 4 options")
            if it.get("kind") == "order" and len(it.get("options") or []) < 2: errs.append(f"{w}: order needs options")
            if it.get("kind") == "numeric" and it.get("options"): errs.append(f"{w}: numeric must not have options")
            chk_text(w, it, "options")
            if it.get("chapterRef") not in chs: errs.append(f"{w}: chapterRef not in {L}")
            if not it.get("remediationTopic"): errs.append(f"{w}: missing remediationTopic")
        if k:
            ans, prov = k.get("answers", {}), k.get("provenance", {})
            if set(ans) != set(ids): errs.append(f"keys/{L}: answer ids don't match quiz ids")
            if set(prov) != set(ids): errs.append(f"keys/{L}: provenance ids don't match quiz ids")
            mc_idx = []
            for it in items:
                a = ans.get(it.get("id")); kind = it.get("kind"); n = len(it.get("options") or [])
                ok = (kind == "mc" and isinstance(a, int) and 0 <= a < n) or \
                     (kind == "numeric" and isinstance(a, str)) or \
                     (kind == "order" and isinstance(a, list) and sorted(a) == list(range(n)))
                if not ok: errs.append(f"keys/{L} {it.get('id')}: answer has wrong shape for {kind}")
                if kind == "mc" and isinstance(a, int): mc_idx.append(a)
            if mc_idx and len(set(mc_idx)) == 1: warns.append(f"keys/{L}: all mc answers share one index")
missing = sorted(set(src_codes) - set(listed)); extra = sorted(set(listed) - set(src_codes))
if missing: errs.append(f"source chapters not in manifest: {', '.join(missing)}")
if extra: errs.append(f"manifest chapters with no source: {', '.join(extra)}")
for w in warns: print("WARN ", w)
for e in errs: print("ERROR", e)
print(f"{len(errs)} errors, {len(warns)} warnings")
sys.exit(1 if errs else 0)
