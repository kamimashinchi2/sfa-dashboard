import io, json, secrets, time, uuid
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo
from argon2 import PasswordHasher
from argon2.exceptions import VerificationError, InvalidHashError
from .core import CoreService, now
from .contracts import require, canonical, validate_decision, validate_quiz, Invalid, text
from .grading import published_score, published_practical_score
from .daily import DailyMixin, require_window, server_due_friday, parse_iso, week_has_recorded_trade
from .academy_rules import rules_for_stage
from .plan_policy import plan_policy, plan_policy_table
from .security import token_hash
from .uploads import store

PASSWORDS=PasswordHasher(time_cost=3,memory_cost=65536,parallelism=2)
DUMMY=PASSWORDS.hash(secrets.token_urlsafe(32))
NOTICE='Your learning work and grades are stored on the academy server; Echo and the academy mentor review them. No live trading or sensitive account documents required. / تمرین‌ها و نمرات در سرور آکادمی ذخیره و توسط Echo و منتور بررسی می‌شوند. اطلاعات حساس حساب نفرستید.'
PLAN_MISSING_EN='plan missing: redo and re-upload'
PLAN_MISSING_FA='طرح نیست: دوباره انجام دهید و دوباره بارگذاری کنید'
# Mentor-only fields. Students see feedback, not these notes or answer material.
STUDENT_HIDDEN={'echoNotes','noPlanReason','correctAnswer','leaseToken','sessionToken','password','password_hash','passwordHash','contentDigest','academyRules','approval','situations','dailyActiveRiskCap','weeklyCompliancePause','minNetRRByStyle','stopMoveReasons','swingRRJudgement','invalidationExitJudgement','invalidationExitPolicy'}
# Per-kind owner lines for a delivered decision are replaced by one summary in deliver().
_DELIVERED_KINDS=frozenset(('QUIZ_RESULT_READY','ASSIGNMENT_READY','PRACTICAL_GRADED','LESSON_UNLOCKED'))
_OWNER_EVENT_LINES={'DECISION_PENDING_APPROVAL':'decision pending approval','DECISION_RETRACTED':'decision retracted','PLAN_MISSING_REUPLOAD':PLAN_MISSING_EN}
_VERDICTS=frozenset(('APPROVED','PARTIALLY_APPROVED','NOT_APPROVED'))

def _whole(v):
    return v if type(v) is int else None

def _student_id(v):
    return v if isinstance(v,str) and 3<=len(v)<=13 and v[0]=='S' and v[1:].isdigit() else ''

def _pick(row,p,keys):
    for source in (row,p):
        if not hasattr(source,'get'): continue
        for key in keys:
            if source.get(key) not in (None,''): return source.get(key)
    return None

def _fraction(correct,total):
    correct,total=_whole(correct),_whole(total)
    if correct is None or total is None or not 1<=total<=100 or not 0<=correct<=total: return ''
    return f'{correct}/{total}'

def _practical_score(p):
    scores=p.get('scores') if isinstance(p,dict) else None
    if not isinstance(scores,dict): return ''
    parts=[_whole(scores.get(k)) for k in ('risk','technicalMacro','journalPsychology')]
    if any(v is None or not 0<=v<=100 for v in parts): return ''
    total=sum(parts)
    if not 0<=total<=100: return ''
    return f'{total}/100'

def _quiz_fraction(c,attempt):
    if c is None or not isinstance(attempt,str) or not attempt: return ''
    row=c.execute('SELECT assessment FROM quizzes WHERE attempt=?',(attempt,)).fetchone()
    raw=row.get('assessment') if row else None
    if not isinstance(raw,str) or not raw: return ''
    try: assessment=json.loads(raw)
    except (TypeError,ValueError): return ''
    if not isinstance(assessment,dict): return ''
    # Drop per-item records before reading the two totals. Those records hold expected answers.
    assessment.pop('items',None)
    return _fraction(assessment.get('correct'),assessment.get('total'))

def _next_step(p,kind,week):
    if kind=='quiz':
        if p.get('verdict')=='NOT_APPROVED' or not p.get('assignment'):
            return 'retake required' if p.get('verdict')=='NOT_APPROVED' else ''
        return 'practical assigned'
    if kind!='practical': return ''
    if p.get('verdict')=='NOT_APPROVED' or p.get('remedialAssignment'): return 'remedial issued'
    if p.get('unlockNext') is True and week: return f'Week {week+1} unlocked'
    if p.get('unlockNext') is True: return 'next week unlocked'
    if p.get('verdict') in ('APPROVED','PARTIALLY_APPROVED'): return 'awaiting senior mentor'
    return ''

def _owner_decision_line(c,row,p,origin):
    p=p if isinstance(p,dict) else {}
    row=row if hasattr(row,'get') else {}
    sid=_student_id(_pick(row,p,('student','studentId')))
    week=_whole(_pick(row,p,('week',)))
    if week is not None and not 1<=week<=10000: week=None
    kind=_pick(row,p,('kind',))
    if kind not in ('quiz','practical'):
        fmt=p.get('format')
        kind='quiz' if fmt=='sfa-quiz-decision' else 'practical' if fmt=='sfa-practical-decision' else ''
    verdict=p.get('verdict') if p.get('verdict') in _VERDICTS else ''
    if kind=='practical': score=_practical_score(p)
    elif kind=='quiz': score=_fraction(p.get('correct'),p.get('total')) or _quiz_fraction(c,p.get('attemptId'))
    else: score=_practical_score(p) or _fraction(p.get('correct'),p.get('total'))
    step=_next_step(p,kind,week)
    subject=' '.join(x for x in ((f'Week {week}' if week else ''),kind) if x)
    grade=' '.join(x for x in (verdict,score) if x)
    parts=[x for x in (sid,subject,grade,step) if x]
    line=' · '.join(parts) if parts else 'Decision delivered'
    return line+'\n'+str(origin).rstrip('/')+'/admin'

def redact_student(value):
    """Drop mentor-only notes from a student payload, including JSON stored as text."""
    if isinstance(value, str):
        try:
            parsed=json.loads(value)
        except (ValueError, TypeError):
            return value
        if isinstance(parsed, (dict, list)):
            return canonical(redact_student(parsed))
        return value
    if isinstance(value, list):
        return [redact_student(item) for item in value]
    if isinstance(value, dict):
        return {key: redact_student(child) for key, child in value.items() if key not in STUDENT_HIDDEN}
    return value

def _progress_summary(row, plan_missing):
    """Readable status for a student. No event names, timestamps, or JSON ledger."""
    lines=[
        'Educational only; no signals or financial advice.',
        'صرفاً آموزشی؛ سیگنال یا توصیه مالی نیست.',
        f"Stage {row['stage']} of 8. Week {row['current_week']}.",
    ]
    if plan_missing:
        lines.append(PLAN_MISSING_EN)
        lines.append(PLAN_MISSING_FA)
    return '\n'.join(lines)+'\n'

def _student_event_body(event, missing_ids, missing_weeks):
    """Students see the plan-missing line and feedback, not scores or the gate."""
    eid = event['id'] or ''
    if event['kind'] == 'ROUTINE_GATE' and eid.startswith('routine-gate:') and eid[len('routine-gate:'):] in missing_ids:
        return None
    if event['kind'] == 'ECHO_DECISION' and eid.startswith('decision:') and eid[len('decision:'):] in missing_ids:
        body = json.loads(event['body'])
        return canonical({'reasonCode': 'PLAN_MISSING_REMEDIAL', 'en': PLAN_MISSING_EN, 'fa': PLAN_MISSING_FA, 'feedback': body.get('feedback')})
    if event['kind'] == 'PRACTICAL_ASSESSED':
        body = json.loads(event['body'])
        if body.get('week') in missing_weeks and body.get('verdict') == 'NOT_APPROVED':
            return canonical({'week': body.get('week'), 'stage': body.get('stage'), 'reasonCode': 'PLAN_MISSING_REMEDIAL', 'en': PLAN_MISSING_EN, 'fa': PLAN_MISSING_FA})
    return event['body']

def email_value(v):
    import re
    require(isinstance(v,str) and len(v)<=254 and re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',v),'EMAIL_INVALID')
    return v.strip().lower()

def password_value(v):
    require(isinstance(v,str) and 12<=len(v)<=256,'PASSWORD_12_TO_256_REQUIRED'); return v

class Service(DailyMixin, CoreService):
    def invite(self,days=30,max_uses=100):
        require(1<=days<=365 and 1<=max_uses<=10000,'INVITE_LIMIT_INVALID')
        token=secrets.token_urlsafe(32)
        with self.db.tx() as c: c.execute('INSERT INTO invites(hash,expires,max_uses) VALUES(?,?,?)',(token_hash(token),now()+days*86400,max_uses))
        return self.config.origin+'/join/'+token
    def signup(self,p):
        email=email_value(p.get('email')); password=password_value(p.get('password')); name=p.get('displayName')
        require(isinstance(name,str) and 1<=len(name.strip())<=100,'NAME_REQUIRED')
        require(p.get('acceptDataNotice') is True,'DATA_NOTICE_REQUIRED')
        ph=PASSWORDS.hash(password); token=secrets.token_urlsafe(32)
        with self.db.tx() as c:
            inv=c.execute('SELECT * FROM invites WHERE hash=?',(token_hash(str(p.get('inviteToken',''))),)).fetchone()
            require(inv and inv['expires']>now() and inv['uses']<inv['max_uses'],'INVITE_EXPIRED_OR_INVALID')
            require(not c.execute('SELECT 1 FROM students WHERE email=?',(email,)).fetchone(),'SIGNUP_UNAVAILABLE')
            sid='S'+str(c.execute("SELECT nextval('student_number') AS n").fetchone()['n'])
            c.execute('INSERT INTO students(student,alias,enrollment_hash,email,display_name,password_hash,notice_accepted) VALUES(?,?,?,?,?,?,?)',(sid,'Learner-'+sid,token_hash(secrets.token_urlsafe(32)),email,name.strip(),ph,now()))
            self._insert_week(c,sid,1,1,'LESSON_OPEN')
            c.execute('UPDATE invites SET uses=uses+1 WHERE hash=?',(inv['hash'],))
            self._session(c,sid,token)
            self._event(c,'join:'+sid,sid,'ACCOUNT_CREATED',{'dataNoticeVersion':1})
        return token
    def _session(self,c,sid,token):
        c.execute('DELETE FROM sessions WHERE expires<?',(now(),))
        c.execute('INSERT INTO sessions VALUES(?,?,?)',(token_hash(token),sid,now()+7*86400))
    def login(self,p):
        email=email_value(p.get('email')); pw=p.get('password'); require(isinstance(pw,str) and len(pw)<=256,'LOGIN_FAILED')
        rows=self.db.rows('SELECT * FROM students WHERE email=?',(email,)); row=rows[0] if rows else None
        try: ok=PASSWORDS.verify((row or {}).get('password_hash') or DUMMY,pw)
        except (VerificationError,InvalidHashError): ok=False
        require(ok and row is not None,'LOGIN_FAILED')
        token=secrets.token_urlsafe(32)
        with self.db.tx() as c:
            if PASSWORDS.check_needs_rehash(row['password_hash']): c.execute('UPDATE students SET password_hash=? WHERE student=?',(PASSWORDS.hash(pw),row['student']))
            self._session(c,row['student'],token)
        return token
    def logout(self,token):
        with self.db.tx() as c: c.execute('DELETE FROM sessions WHERE hash=?',(token_hash(token),))
    def reset_link(self,email):
        rows=self.db.rows('SELECT student FROM students WHERE email=?',(email_value(email),)); require(bool(rows),'ACCOUNT_NOT_FOUND')
        token=secrets.token_urlsafe(32)
        with self.db.tx() as c:
            c.execute('DELETE FROM resets WHERE student=?',(rows[0]['student'],))
            c.execute('INSERT INTO resets VALUES(?,?,?)',(token_hash(token),rows[0]['student'],now()+1800))
        return self.config.origin+'/reset/'+token
    def reset_password(self,p):
        ph=PASSWORDS.hash(password_value(p.get('password')))
        with self.db.tx() as c:
            r=c.execute('DELETE FROM resets WHERE hash=? AND expires>? RETURNING student',(token_hash(str(p.get('token',''))),now())).fetchone()
            require(r is not None,'RESET_EXPIRED_OR_INVALID')
            c.execute('UPDATE students SET password_hash=? WHERE student=?',(ph,r['student']))
            c.execute('DELETE FROM sessions WHERE student=?',(r['student'],))
    def bot_username(self):
        if not self.config.bot_token: return ''
        rows=self.db.rows("SELECT value FROM settings WHERE key='bot_username'")
        return self.config.bot_username or (rows[0]['value'] if rows else '')
    def me(self,s):
        fresh=self.db.rows('SELECT * FROM students WHERE student=?',(s['student'],))[0]
        return {'studentId':fresh['student'],'displayName':fresh['display_name'] or fresh['alias'],'email':fresh['email'],'role':fresh['role'],**self.entitlements(s['student']),'telegramEnabled':bool(self.config.bot_token and self.bot_username()),'telegramLinked':fresh['telegram'] is not None}
    def authorize(self,s,stage):
        require(type(stage) is int and 1<=stage<=8,'STAGE_INVALID')
        require(stage<=self.entitlements(s['student'])['unlockedStage'],'STAGE_LOCKED')
        return {'allowed':True,'stage':stage}
    def connect(self,s):
        require(bool(self.config.bot_token and self.bot_username()),'TELEGRAM_DISABLED')
        token=secrets.token_urlsafe(32)
        with self.db.tx() as c:
            require(not c.execute('SELECT telegram FROM students WHERE student=?',(s['student'],)).fetchone()['telegram'],'ALREADY_LINKED')
            c.execute('DELETE FROM links WHERE student=?',(s['student'],))
            c.execute('INSERT INTO links VALUES(?,?,?,0)',(token_hash(token),s['student'],now()+900))
        return 'https://t.me/'+self.bot_username()+'?start='+token
    def link(self, code, telegram):
        require(type(telegram) is int and telegram>0,'Private Telegram account required')
        with self.db.tx() as c:
            row=c.execute('SELECT * FROM links WHERE hash=?',(token_hash(code),)).fetchone()
            require(row is not None and not row['used'] and row['expires']>now(),'Expired/used link code')
            require(c.execute('SELECT 1 FROM students WHERE telegram=?',(telegram,)).fetchone() is None,'Telegram already linked')
            require(c.execute('SELECT telegram FROM students WHERE student=?',(row['student'],)).fetchone()['telegram'] is None,'Student already linked')
            c.execute('UPDATE students SET telegram=? WHERE student=?',(telegram,row['student']))
            c.execute('UPDATE links SET used=1 WHERE hash=?',(token_hash(code),))
        return row['student']
    def quiz_submit(self,p,s):
        # Server supplies identity and all client-only claims; input is the full canonical answers.
        require(set(p)=={'attemptId','quizId','buildCommit','items'},'QUIZ_FIELDS_INVALID')
        from .contracts import MISSIONS
        stage=MISSIONS.get(p['quizId']); require(stage is not None,'QUIZ_UNKNOWN')
        require(isinstance(p['items'],list) and 1<=len(p['items'])<=100,'FULL_QUIZ_ITEMS_REQUIRED')
        items=[]
        for i in p['items']:
            require(isinstance(i,dict) and set(i)=={'itemId','itemHash','kind','studentAnswer','touched','reflection'},'ITEM_FIELDS_INVALID')
            items.append({**i,'topic':'Server-verified topic','clientCorrect':False})
        # score/correct here are the schema's unverified client-claim fields, not the grade.
        # Students read published_score() from the assessment. A missing grade stays null.
        body={'format':'sfa-quiz-result','schemaVersion':2,'studentId':s['student'],'alias':s['alias'],'attemptId':p['attemptId'],'quizId':p['quizId'],'missionId':p['quizId'],'stage':stage,'submittedAtISO':datetime.now(ZoneInfo('Europe/Amsterdam')).isoformat(),'buildCommit':p['buildCommit'],'score':0,'correct':0,'total':len(items),'readiness':'REMEDIATION','weakTopics':[],'items':items,'telegramLinkStatus':'UNKNOWN'}
        # submittedAt generated once; repeated same answers must retain original server timestamp.
        old=self.db.rows('SELECT body FROM quizzes WHERE attempt=?',(p['attemptId'],))
        if old: body['submittedAtISO']=json.loads(old[0]['body'])['submittedAtISO']
        self.quiz(body,s,p['attemptId'])
        return self.quiz_feedback(s,p['attemptId'])
    def quiz_feedback(self,s,aid):
        rows=self.db.rows('SELECT * FROM quizzes WHERE student=? AND attempt=?',(s['student'],aid)); require(bool(rows),'ATTEMPT_NOT_FOUND')
        a=json.loads(rows[0]['assessment']); decisions=self.db.rows("SELECT body,state FROM mentor_decisions WHERE target=?",('quiz:'+aid,))
        # Full expected answers are Echo-only; student sees correctness after a complete submission.
        # Never copy the packet's claim score. Pending and null stay None; a recomputed 0 stays 0.
        public={k:v for k,v in a.items() if k in ('status','reason','correct','total','verdict')}
        public['score']=published_score(a.get('status'), a.get('score'))
        public['items']=[{'itemId':i['itemId'],'correct':i['correct']} for i in a['items']]
        decision=json.loads(decisions[0]['body']) if decisions and decisions[0]['state']=='DELIVERED' else None
        return redact_student({'attemptId':aid,'assessment':public,'decision':decision})
    def quiz_history(self,s):
        out=[]
        for r in self.db.rows('SELECT * FROM quizzes WHERE student=? ORDER BY created DESC LIMIT 100',(s['student'],)):
            packet=json.loads(r['body']); assessment=json.loads(r['assessment'])
            out.append({'attemptId':r['attempt'],'quizId':packet['quizId'],'stage':packet['stage'],'week':r['week'],'created':r['created'],'assessmentStatus':assessment.get('status'),'score':published_score(assessment.get('status'), assessment.get('score'))})
        return {'attempts':out}
    def practical_score(self,sid):
        rows=self.db.rows("SELECT state, body FROM mentor_decisions WHERE target=? AND kind='practical'",('practical:'+sid,))
        delivered=[r for r in rows if r['state']=='DELIVERED']
        if not delivered: return None
        return published_practical_score('DELIVERED', json.loads(delivered[-1]['body']))
    def draft(self,s): return self.new_submission(s)
    def upload(self,s,sid,uploaded):
        with self.db.tx() as c:
            r=c.execute('SELECT * FROM submissions WHERE id=? AND student=?',(sid,s['student'])).fetchone()
            w=self._week(c,s['student'])
            require(r and r['state']=='DRAFT' and w['week']==r['week'],'DRAFT_NOT_OPEN')
            require_window(self,c,w)
            require(c.execute('SELECT count(*) AS n FROM files WHERE submission=?',(sid,)).fetchone()['n']<12,'MAX_12_FILES')
            fid=uuid.uuid4().hex; data=store(uploaded.stream,self.config.root/'uploads'/s['student']/sid,fid,uploaded.filename)
            try: c.execute('INSERT INTO files(id,submission,path,digest,name,size,mime) VALUES(?,?,?,?,?,?,?)',(fid,sid,data['path'],data['digest'],data['name'],data['size'],data['mime']))
            except BaseException: Path(data['path']).unlink(missing_ok=True); raise
        return {'fileId':fid,**{k:data[k] for k in ('name','size','digest','mime')}}
    def submit_practical(self,s,sid):
        old=self.db.rows('SELECT * FROM submissions WHERE id=? AND student=?',(sid,s['student'])); require(bool(old),'SUBMISSION_NOT_FOUND')
        if old[0]['state'] in ('QUEUED','DELIVERED'): return sid
        require(self.draft(s)==sid,'DRAFT_MISMATCH'); return self.submit(s)
    def lesson_response(self,s,stage,body):
        self.authorize(s,stage); require(isinstance(body,dict) and len(canonical(body))<=50000,'RESPONSE_TOO_LARGE')
        with self.db.tx() as c: c.execute('INSERT INTO responses VALUES(?,?,?) ON CONFLICT(student,stage) DO UPDATE SET body=EXCLUDED.body',(s['student'],stage,canonical(body)))
    def legacy(self,s,p):
        require(isinstance(p,dict) and len(canonical(p))<=500000,'LEGACY_TOO_LARGE')
        with self.db.tx() as c: self._event(c,'legacy:'+s['student'],s['student'],'LEGACY_UNVERIFIED',p)
        return {'imported':True,'verified':False,'unlocksChanged':False}
    def queue(self):
        self.refresh_assessments(); out=[]
        for kind,table,key in [('quiz','quizzes','attempt'),('practical','submissions','id')]:
            for r in self.db.rows('SELECT * FROM '+table+' ORDER BY created'):
                rid=kind+':'+r[key]
                if kind=='practical' and r['state']!='QUEUED': continue
                if self.db.rows('SELECT 1 FROM mentor_decisions WHERE target=?',(rid,)): continue
                claim=self.db.rows('SELECT expires FROM claims WHERE request=? AND expires>?',(rid,now()))
                item={'requestId':rid,'studentId':r['student'],'week':r['week'],'claimExpires':claim[0]['expires'] if claim else None}
                wrow=self.db.rows('SELECT * FROM weeks WHERE student=? AND week=?',(r['student'],r['week']))
                model=(wrow[0]['practical_model'] if wrow else None) or 'LEGACY'
                stage=json.loads(r['body'])['stage'] if kind=='quiz' else r['stage']
                week_required=bool(wrow[0]['plan_required']) if wrow and wrow[0].get('plan_required') is not None else plan_policy(stage)=='required'
                item.update(practicalModel=model,planPolicy='required' if week_required else 'optional',weekPlanRequired=week_required,nextDueFridayISO=server_due_friday(self.local_now()).isoformat(timespec='seconds'),academyRules=rules_for_stage(stage))
                if kind=='quiz': item.update(kind='quiz_assessment',packet=json.loads(r['body']),assessment=json.loads(r['assessment']))
                else:
                    packet=self.build_daily_log_packet_public(r) if model=='DAILY_LOG_V1' else None
                    if packet is not None: packet['weekPlanRequired']=week_required
                    item.update(kind='practical_submission',stage=r['stage'],files=self.file_list(r['id']),dailyLog=packet)
                out.append(item)
        return out
    def file_list(self,sid):
        return self.db.rows('SELECT id AS "fileId",name,size,digest,mime FROM files WHERE submission=?',(sid,))
    def list_practicals(self,s):
        """Submissions for the current week and that week's practical model only."""
        with self.db.tx() as c:
            w=self._week(c,s['student'])
        model=w.get('practical_model') or 'LEGACY'
        week=w['week']
        rows=self.db.rows(
            '''SELECT submissions.id AS id, submissions.stage AS stage, submissions.week AS week,
                      submissions.state AS state, submissions.created AS created
               FROM submissions
               JOIN weeks ON weeks.student=submissions.student AND weeks.week=submissions.week
               WHERE submissions.student=? AND submissions.week=?
                 AND COALESCE(weeks.practical_model,'LEGACY')=?
               ORDER BY submissions.created DESC LIMIT 100''',
            (s['student'], week, model))
        return {
            'currentWeek': week,
            'practicalModel': model,
            'submissions': [{**r, 'practicalModel': model, 'files': self.file_list(r['id']), 'score': self.practical_score(r['id'])} for r in rows],
        }
    def claim(self,rid):
        require(any(r['requestId']==rid for r in self.queue()),'REQUEST_NOT_PENDING')
        token=secrets.token_urlsafe(32)
        with self.db.tx() as c:
            r=c.execute('SELECT * FROM claims WHERE request=?',(rid,)).fetchone()
            require(not r or r['expires']<=now(),'CLAIM_BUSY')
            c.execute('INSERT INTO claims VALUES(?,?,?) ON CONFLICT(request) DO UPDATE SET lease=EXCLUDED.lease,expires=EXCLUDED.expires',(rid,token_hash(token),now()+1800))
        return {'requestId':rid,'leaseToken':token,'expiresAt':now()+1800}
    def decision(self,p,rid=None,lease=None,risk_evidence=None,no_plan=False,no_plan_reason=None,plan_missing=False):
        require(isinstance(p,dict),'DECISION_REQUIRED')
        isquiz=p.get('format')=='sfa-quiz-decision'; tid=p.get('attemptId') if isquiz else p.get('submissionId'); targetkey=('quiz:' if isquiz else 'practical:')+str(tid)
        require(rid==targetkey,'REQUEST_MISMATCH'); digest=token_hash(canonical(p))
        if no_plan not in (None, False, True): raise Invalid('NO_PLAN_REASON_REQUIRED', error='NO_PLAN_REASON_REQUIRED')
        if plan_missing and (no_plan or risk_evidence is not None): raise Invalid('PLAN_AND_NO_PLAN_CONFLICT', error='PLAN_AND_NO_PLAN_CONFLICT')
        if no_plan and risk_evidence is not None: raise Invalid('PLAN_AND_NO_PLAN_CONFLICT', error='PLAN_AND_NO_PLAN_CONFLICT')
        if no_plan:
            if not isinstance(no_plan_reason, str) or not 20<=len(no_plan_reason)<=500: raise Invalid('NO_PLAN_REASON_REQUIRED', error='NO_PLAN_REASON_REQUIRED')
            text(no_plan_reason, 500)
        with self.db.tx() as c:
            old=c.execute('SELECT * FROM mentor_decisions WHERE target=? OR id=?',(rid,p.get('decisionId'))).fetchone()
            if old:
                require(old['digest']==digest and old['target']==rid and old['id']==p.get('decisionId'),'DECISION_CONFLICT'); return {'decisionId':old['id'],'state':old['state'],'idempotent':True}
            claim=c.execute('SELECT * FROM claims WHERE request=?',(rid,)).fetchone()
            require(claim and claim['expires']>now() and secrets.compare_digest(claim['lease'],token_hash(lease or '')),'CLAIM_REQUIRED')
            r=c.execute('SELECT * FROM '+('quizzes WHERE attempt=?' if isquiz else 'submissions WHERE id=?'),(tid,)).fetchone(); require(r is not None,'TARGET_MISSING')
            target={'id':tid,'student':r['student'],'week':r['week'],'stage':json.loads(r['body'])['stage'] if isquiz else r['stage']}
            if isquiz: target['assessment']=json.loads(r['assessment'])
            week_row=c.execute('SELECT * FROM weeks WHERE student=? AND week=?',(r['student'],r['week'])).fetchone()
            model=(week_row['practical_model'] if week_row else None) or 'LEGACY'
            required=[w['id'] for w in c.execute("SELECT id FROM weaknesses WHERE student=? AND status!='RESOLVED'",(r['student'],))]
            counted=self.counted_for_decision(c,r) if (not isquiz and model=='DAILY_LOG_V1') else []
            if not isquiz:
                plan_required=bool(week_row['plan_required']) if week_row and week_row.get('plan_required') is not None else plan_policy(target['stage'])=='required'
                logged=list(c.execute('SELECT * FROM daily_entries WHERE student=? AND week=?',(r['student'],r['week'])))
                if plan_missing:
                    if not plan_required: raise Invalid('PLAN_MISSING_A8_ONLY', error='PLAN_MISSING_A8_ONLY')
                elif no_plan:
                    if plan_required: raise Invalid('PLAN_REQUIRED_FOR_WEEK', error='PLAN_REQUIRED_FOR_WEEK')
                    if week_has_recorded_trade(logged): raise Invalid('NO_PLAN_REQUIRES_ZERO_TRADES', error='NO_PLAN_REQUIRES_ZERO_TRADES')
                    if p.get('finalHardBlock') is not False: raise Invalid('FINAL_HARD_BLOCK_MISMATCH', error='FINAL_HARD_BLOCK_MISMATCH')
                else:
                    from .risk import hard_block
                    blocked=hard_block(risk_evidence)
                    require(p.get('finalHardBlock') is blocked,'FINAL_HARD_BLOCK_MISMATCH')
            validate_decision(p,target,self.config,required,model,self._new_week_model(),counted,bool(no_plan),plan_missing)
            assignment=p.get('assignment') or p.get('remedialAssignment')
            if assignment:
                due_model=model if p.get('assignment') else self._new_week_model()
                if due_model=='DAILY_LOG_V1':
                    require(parse_iso(assignment['dueAtISO'])==server_due_friday(self.local_now()),'DUE_DATE_MUST_BE_SERVER_FRIDAY')
                else:
                    due=datetime.fromisoformat(assignment['dueAtISO'].replace('Z','+00:00')); delta=due-datetime.now(due.tzinfo)
                    require(timedelta(days=5)<=delta<=timedelta(days=9),'DUE_DATE_MUST_BE_ABOUT_ONE_WEEK')
            w=self._week(c,r['student']); require(w['week']==r['week'] and w['state']==('QUIZ_SUBMITTED' if isquiz else 'PRACTICAL_SUBMITTED'),'STALE_ASSESSMENT')
            if isquiz: require(w['attempt']==tid,'ATTEMPT_SUPERSEDED')
            state='PENDING_APPROVAL' if self.config.approval_required else 'READY'
            c.execute('INSERT INTO mentor_decisions(id,target,student,week,kind,body,digest,state,approved) VALUES(?,?,?,?,?,?,?,?,?)',(p['decisionId'],rid,r['student'],r['week'],'quiz' if isquiz else 'practical',canonical(p),digest,state,int(not self.config.approval_required)))
            row=c.execute('SELECT * FROM mentor_decisions WHERE id=?',(p['decisionId'],)).fetchone()
            if not isquiz and plan_missing: self._event(c,'plan-missing:'+p['decisionId'],r['student'],'PLAN_MISSING_REMEDIAL',{'decisionId':p['decisionId'],'reasonCode':'PLAN_MISSING_REMEDIAL'})
            elif not isquiz and no_plan: self._event(c,'no-plan:'+p['decisionId'],r['student'],'NO_PLAN',{'noPlan':True,'noPlanReason':no_plan_reason})
            elif not isquiz: self._event(c,'risk-evidence:'+p['decisionId'],r['student'],'FINAL_PLAN_RISK_EVIDENCE',risk_evidence)
            if not isquiz and model=='DAILY_LOG_V1': self._event(c,'routine-gate:'+p['decisionId'],r['student'],'ROUTINE_GATE',p['routineGate'])
            if state=='READY': self.deliver(c,row,p)
            else: self._notify(c,r['student'],'DECISION_PENDING_APPROVAL',{'decisionId':p['decisionId']},student_notice=False)
            c.execute('DELETE FROM claims WHERE request=?',(rid,))
        return {'decisionId':p['decisionId'],'state':'DELIVERED' if state=='READY' else state,'idempotent':False}
    def deliver(self,c,row,p):
        sid=row['student']
        snapshot={'student':dict(c.execute('SELECT stage,current_week FROM students WHERE student=?',(sid,)).fetchone()),'weeks':list(c.execute('SELECT * FROM weeks WHERE student=?',(sid,))),'weaknesses':list(c.execute('SELECT * FROM weaknesses WHERE student=?',(sid,)))}
        c.execute('UPDATE mentor_decisions SET snapshot=?,delivered_at=? WHERE id=?',(canonical(snapshot),now(),row['id']))
        self.apply_delivered(c,row,p,None)
        c.execute("UPDATE mentor_decisions SET state='DELIVERED' WHERE id=?",(row['id'],))
        plan_missing=c.execute('SELECT 1 FROM events WHERE id=?',('plan-missing:'+row['id'],)).fetchone() is not None
        if plan_missing and row['kind']=='practical':
            # Own label, not the NOT_APPROVED / remedial summary and not the raw decision.
            self._notify(c,sid,'PLAN_MISSING_REUPLOAD',{'decisionId':row['id'],'reasonCode':'PLAN_MISSING_REMEDIAL','en':PLAN_MISSING_EN,'fa':PLAN_MISSING_FA})
        else:
            kinds=['QUIZ_RESULT_READY','ASSIGNMENT_READY'] if row['kind']=='quiz' and p['verdict']!='NOT_APPROVED' else ['QUIZ_RESULT_READY'] if row['kind']=='quiz' else ['PRACTICAL_GRADED']+(['LESSON_UNLOCKED'] if p['unlockNext'] else [])
            # In-app rows and the student line stay per kind. The owner gets one summary below.
            for kind in kinds: self._notify(c,sid,kind,{'decisionId':row['id'],'verdict':p['verdict']},owner_notice=False)
            if self.config.admin_id:
                c.execute('INSERT INTO outbox(id,chat,body) VALUES(?,?,?)',(uuid.uuid4().hex,self.config.admin_id,_owner_decision_line(c,row,p,self.config.origin)))
    def _notify(self,c,sid,kind,data,student_notice=True,owner_notice=True):
        body=canonical({'kind':kind,**data,'url':self.config.origin+'/progress'})
        if student_notice:
            c.execute('INSERT INTO notifications(id,student,body,created) VALUES(?,?,?,?)',(uuid.uuid4().hex,sid,body,now()))
            r=c.execute('SELECT telegram FROM students WHERE student=?',(sid,)).fetchone()
            if r and r['telegram']:
                text_line=PLAN_MISSING_EN+'\n'+PLAN_MISSING_FA+'\n'+self.config.origin+'/progress' if kind=='PLAN_MISSING_REUPLOAD' else kind+' / نتیجه در داشبورد آماده است\n'+self.config.origin+'/progress'
                c.execute('INSERT INTO outbox(id,chat,body) VALUES(?,?,?)',(uuid.uuid4().hex,r['telegram'],text_line))
        if owner_notice and self.config.admin_id and kind not in _DELIVERED_KINDS:
            label=_OWNER_EVENT_LINES.get(kind) or 'academy notice'
            who=_student_id(sid) or 'Student'
            c.execute('INSERT INTO outbox(id,chat,body) VALUES(?,?,?)',(uuid.uuid4().hex,self.config.admin_id,who+' · '+label+'\n'+str(self.config.origin).rstrip('/')+'/admin'))
    def override(self,did,reason):
        require(isinstance(reason,str) and 5<=len(reason)<=1000,'OVERRIDE_REASON_REQUIRED')
        with self.db.tx() as c:
            row=c.execute('SELECT * FROM mentor_decisions WHERE id=?',(did,)).fetchone()
            require(row and row['state']=='DELIVERED' and row['delivered_at']>=now()-86400,'OVERRIDE_WINDOW_CLOSED')
            sid=row['student']; snapshot=json.loads(row['snapshot']); old=snapshot['student']
            # Do not erase subsequent assessed work or pretend an unsafe rollback succeeded.
            require(not c.execute('SELECT 1 FROM mentor_decisions WHERE student=? AND (delivered_at>? OR week>?) AND id!=? AND state=?',(sid,row['delivered_at'],row['week'],did,'DELIVERED')).fetchone(),'LATER_DECISION_REQUIRES_MANUAL_REVIEW')
            require(not c.execute('SELECT 1 FROM quizzes WHERE student=? AND week>?',(sid,row['week'])).fetchone() and not c.execute('SELECT 1 FROM submissions WHERE student=? AND week>?',(sid,row['week'])).fetchone(),'NEXT_STAGE_WORK_EXISTS_CONTACT_MENTOR')
            if row['kind']=='quiz':
                require(not c.execute('SELECT 1 FROM submissions WHERE student=? AND week=?',(sid,row['week'])).fetchone(),'PRACTICAL_STARTED_CONTACT_MENTOR')
            c.execute('UPDATE students SET stage=?,current_week=? WHERE student=?',(old['stage'],old['current_week'],sid))
            c.execute('DELETE FROM weeks WHERE student=?',(sid,))
            for w in snapshot['weeks']: c.execute('INSERT INTO weeks(student,week,stage,state,attempt,assignment,quiz_verdict,practical_verdict,issued_at,due_friday,window_start,practical_model,resume_state,plan_required) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)',(w['student'],w['week'],w['stage'],w['state'],w.get('attempt'),w.get('assignment'),w.get('quiz_verdict'),w.get('practical_verdict'),w.get('issued_at'),w.get('due_friday'),w.get('window_start'),w.get('practical_model') or 'LEGACY',w.get('resume_state'), int(w['plan_required']) if w.get('plan_required') is not None else int(plan_policy(w['stage'])=='required')))
            c.execute('DELETE FROM weaknesses WHERE student=?',(sid,))
            for w in snapshot['weaknesses']: c.execute('INSERT INTO weaknesses VALUES(?,?,?,?,?,?,?,?,?)',tuple(w[k] for k in ('student','id','skill','first_week','evidence','status','last_drilled','clean_weeks','last_clean_week')))
            # Reopen assessment under a new target; immutable old decision remains in audit history.
            p=json.loads(row['body']); new=uuid.uuid4().hex
            if row['kind']=='quiz':
                q=c.execute('SELECT * FROM quizzes WHERE attempt=?',(p['attemptId'],)).fetchone(); packet=json.loads(q['body']); packet['attemptId']=new
                c.execute('INSERT INTO quizzes(attempt,student,digest,body,created,assessment,week) VALUES(?,?,?,?,?,?,?)',(new,sid,token_hash(canonical(packet)),canonical(packet),now(),q['assessment'],q['week']))
                c.execute('UPDATE weeks SET attempt=? WHERE student=? AND week=?',(new,sid,row['week']))
            else:
                c.execute("UPDATE submissions SET state='RETRACTED' WHERE id=?",(p['submissionId'],))
                c.execute("INSERT INTO submissions(id,student,stage,state,created,week) VALUES(?,?,?,'QUEUED',?,?)",(new,sid,p['stage'],now(),row['week']))
                c.execute('UPDATE files SET submission=? WHERE submission=?',(new,p['submissionId']))
            c.execute("UPDATE mentor_decisions SET state='RETRACTED',override_reason=? WHERE id=?",(reason,did))
            self._event(c,'override:'+did,sid,'DECISION_RETRACTED',{'decisionId':did,'reason':reason,'replacementRequestId':('quiz:' if row['kind']=='quiz' else 'practical:')+new})
            self._notify(c,sid,'DECISION_RETRACTED',{'decisionId':did,'reason':reason})
    def report(self,sid,audience='full'):
        rows=self.db.rows('SELECT student,alias,stage,current_week FROM students WHERE student=?',(sid,)); require(bool(rows),'STUDENT_NOT_FOUND')
        weaknesses=self.weaknesses(sid); events=self.db.rows('SELECT id,kind,body,created FROM events WHERE student=? ORDER BY created,id',(sid,))
        weeks=self.db.rows('SELECT * FROM weeks WHERE student=? ORDER BY week',(sid,)); decisions=self.db.rows('SELECT id,state,body,override_reason FROM mentor_decisions WHERE student=? ORDER BY delivered_at NULLS LAST,id',(sid,))
        codes, missing = {}, set()
        for e in events:
            if e['kind']=='PLAN_MISSING_REMEDIAL':
                parsed=json.loads(e['body']); codes[parsed.get('decisionId')]=parsed.get('reasonCode')
                if parsed.get('decisionId'): missing.add(parsed['decisionId'])
        # 'student' is the short page summary. 'admin' is the redacted ledger. 'full' is Echo.
        redacted = audience != 'full'
        shown=[]
        missing_weeks=set()
        for d in decisions:
            body=json.loads(d['body']); reason=codes.get(d['id'])
            if redacted and reason=='PLAN_MISSING_REMEDIAL':
                missing_weeks.add(body.get('week'))
                body={'feedback':body.get('feedback')}
            if redacted:
                body=redact_student(body)
            shown.append({**d,'reasonCode':reason,'body':body})
        if redacted and missing_weeks:
            hidden=[]
            for w in weeks:
                w=dict(w)
                if w.get('week') in missing_weeks and w.get('practical_verdict')=='NOT_APPROVED':
                    w['practical_verdict']=None
                hidden.append(w)
            weeks=hidden
        if audience == 'student':
            md = _progress_summary(rows[0], bool(missing))
        else:
            md='# Cumulative Progress Report — '+sid+'\n\nEducational only; no signals or financial advice. / صرفاً آموزشی\n'
            for e in events:
                body=_student_event_body(e, missing, missing_weeks) if redacted else e['body']
                if body is None: continue
                if redacted:
                    body=redact_student(body)
                stamp=datetime.fromtimestamp(e['created'],ZoneInfo('Europe/Amsterdam')).isoformat()
                md+='\n## '+stamp+' Europe/Amsterdam — '+e['kind']+'\n```json\n'+body+'\n```\n'
            md+='\n## Weaknesses\n```json\n'+canonical(weaknesses)+'\n```\n'
        return {'student':rows[0],'markdown':md,'weaknesses':weaknesses,'weeks':weeks,'decisions':shown}
