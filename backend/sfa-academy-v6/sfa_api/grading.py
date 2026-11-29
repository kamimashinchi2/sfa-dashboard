"""Private deterministic recomputation. No LLM call, browser key or prefix matching."""
import json, re
from decimal import Decimal, InvalidOperation
from pathlib import Path
from .contracts import require

COMMIT_RE = re.compile(r'[0-9a-f]{7,40}\Z')

def normalize_commit(commit):
    """Strip and lowercase. None unless the value is 7–40 hex characters.
    The Next build stamp is a short sha; answer-key files use the full sha.
    """
    if not isinstance(commit, str): return None
    commit = commit.strip().lower()
    if COMMIT_RE.fullmatch(commit) is None: return None
    return commit

DIGITS=str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩٫٬','01234567890123456789.,')

def verdict(score, approved, partial, hard_block=False):
    if hard_block: return 'NOT_APPROVED'
    return 'APPROVED' if score>=approved else 'PARTIALLY_APPROVED' if score>=partial else 'NOT_APPROVED'

def numeric(value):
    try:
        d=Decimal(str(value).translate(DIGITS).strip().replace(',','').replace(' ',''))
        return d if d.is_finite() else None
    except (InvalidOperation,ValueError): return None

def index_list(value):
    return isinstance(value, list) and all(type(v) is int for v in value)

def answer_shape_ok(kind, expected):
    if kind=='mc': return type(expected) is int or index_list(expected)
    if kind=='numeric': return numeric(expected) is not None
    if kind=='order': return index_list(expected)
    return False

def answer_correct(kind, value, expected, touched):
    """MC index, multi-select list, ordered list, or numeric int/string.
    Numerics use the same decimal equality as the old bank (۱۰۰ = 100 = 100.00).
    """
    if kind=='numeric': return numeric(value) is not None and numeric(value)==numeric(expected)
    if kind=='mc' and type(expected) is int: return type(value) is int and value==expected
    if kind=='mc': return index_list(value) and sorted(value)==sorted(expected) and touched
    return index_list(value) and value==expected and touched

def usable_bank(bank):
    return isinstance(bank, list) and len(bank)>0 and all(isinstance(i, dict) and all(k in i for k in ('itemId','itemHash','kind','answer')) for i in bank) and len({i['itemId'] for i in bank})==len(bank)

def candidate_banks(key, quiz_id):
    banks=[]
    quizzes=key.get('quizzes') if isinstance(key.get('quizzes'), dict) else {}
    if quiz_id in quizzes: banks.append(quizzes.get(quiz_id))
    legacy=key.get('legacyQuizzes')
    if isinstance(legacy, dict) and quiz_id in legacy: banks.append(legacy.get(quiz_id))
    return banks

def load_key(path,commit):
    if not path: return None
    norm=normalize_commit(commit)
    if norm is None: return None
    root=Path(path); files=sorted(root.glob('*.json')) if root.is_dir() else [root]
    matches=[]
    for file in files:
        if not file.is_file(): continue
        key=json.loads(file.read_text())
        if key.get('format')!='sfa-answer-key': continue
        stored=normalize_commit(key.get('commit'))
        if stored is None: continue
        # Short client stamps match the full key commit. Equality still matches.
        if stored==norm or stored.startswith(norm): matches.append(key)
    require(len(matches)<=1,'Ambiguous answer keys for build commit')
    return matches[0] if matches else None

def published_score(status, score):
    """Student-facing quiz score. Pending, unverified, and null stay None. A real 0 stays 0."""
    if status != 'RECOMPUTED' or type(score) is not int: return None
    return score

def published_practical_score(state, body):
    """Student-facing practical total. Only a delivered decision with integer parts counts."""
    if state != 'DELIVERED' or not isinstance(body, dict): return None
    scores = body.get('scores')
    if not isinstance(scores, dict): return None
    total = 0
    for key in ('risk', 'technicalMacro', 'journalPsychology'):
        value = scores.get(key)
        if type(value) is not int: return None
        total += value
    return total

def assess(p,cfg):
    pending=lambda reason: {'status':'UNVERIFIED','reason':reason,'score':None,'verdict':None,'items':[]}
    try: key=load_key(cfg.answer_key_path,p['buildCommit'])
    except (ValueError,OSError,TypeError,AttributeError): return pending('ANSWER_KEY_UNAVAILABLE_OR_INVALID')
    if key is None: return pending('ANSWER_KEY_MISSING')
    candidates=candidate_banks(key, p['quizId'])
    if not candidates: return pending('QUIZ_KEY_MISSING')
    submitted={i['itemId'] for i in p['items']}
    matches=[bank for bank in candidates if usable_bank(bank) and {i['itemId'] for i in bank}==submitted]
    if len(matches)!=1:
        if not any(usable_bank(bank) for bank in candidates): return pending('ANSWER_KEY_INVALID')
        return pending('ITEM_SET_MISMATCH')
    bank=matches[0]
    lookup={i['itemId']:i for i in bank}
    rows=[]
    for item in p['items']:
        k=lookup[item['itemId']]
        if k['itemHash']!=item['itemHash'] or k['kind']!=item['kind']: return pending('ITEM_HASH_OR_KIND_DRIFT')
        value=item['studentAnswer']; expected=k['answer']; kind=k['kind']
        if not answer_shape_ok(kind, expected): return pending('ANSWER_KEY_INVALID')
        correct=answer_correct(kind, value, expected, item['touched'])
        rows.append({'itemId':item['itemId'],'itemHash':item['itemHash'],'correct':bool(correct),'studentAnswer':value,'correctAnswer':expected,'topic':k.get('remediationTopic') or item['topic'],'clientMismatch':correct!=item['clientCorrect']})
    correct=sum(i['correct'] for i in rows); total=len(rows); score=int(100*correct/total+0.5)
    return {'status':'RECOMPUTED','correct':correct,'total':total,'score':score,'verdict':verdict(score,cfg.quiz_approved,cfg.quiz_partial),'items':rows,'clientClaims':'UNVERIFIED'}
