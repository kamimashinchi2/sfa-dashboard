"""Read old free-text paper plans and the new selects the same way."""
import re
from decimal import Decimal, InvalidOperation

def classify_stop(value):
    raw = '' if value is None else str(value).strip()
    if not raw:
        return 'NONE'
    compact = re.sub(r'[\s-]+', '_', raw.upper())
    if compact in ('HARD_STRUCTURAL', 'STRUCTURAL_HARD'):
        return 'HARD_STRUCTURAL'
    if compact == 'MENTAL':
        return 'MENTAL'
    if compact == 'NONE':
        return 'NONE'
    token = re.sub(r'[^a-z]', '', raw.lower())
    if 'mental' in token:
        return 'MENTAL'
    if 'hard' in token or 'structural' in token:
        return 'HARD_STRUCTURAL'
    if token in ('none', 'nostop', 'missing'):
        return 'NONE'
    return 'NONE'


def parse_lenient_decimal(value):
    """'1% (100)' is 1. 'about 2.2' is 2.2. A bare Decimal string still parses."""
    if isinstance(value, Decimal):
        return value if value.is_finite() else None
    if isinstance(value, bool) or value is None:
        return None
    if isinstance(value, (int, float)):
        try:
            number = Decimal(str(value))
        except InvalidOperation:
            return None
        return number if number.is_finite() else None
    if not isinstance(value, str):
        return None
    text = value.strip().replace(',', '')
    if not text:
        return None
    percent = re.search(r'(\d+(?:\.\d+)?)\s*%', text)
    match = percent or re.search(r'(\d+(?:\.\d+)?)', text)
    if not match:
        return None
    try:
        number = Decimal(match.group(1))
    except InvalidOperation:
        return None
    return number if number.is_finite() else None


def rr_floor(rules, style):
    """SCALP uses its floor. SWING uses its own floor, and null means no floor.
    A missing style falls back to minNetRR.
    """
    floors = rules.get('minNetRRByStyle') or {}
    if style in ('SCALP', 'SWING') and style in floors:
        return floors[style]
    return rules.get('minNetRR')


def stop_move_is_hard_block(paper):
    """Score only stopMove. A plan that omits it is unscored on that question."""
    if not isinstance(paper, dict):
        return False
    move = paper.get('stopMove')
    if move in (None, ''):
        return False
    if move == 'OTHER':
        return True
    if move == 'INVALIDATION_EXIT':
        reason = paper.get('stopMoveReason')
        return not (isinstance(reason, str) and reason.strip())
    return False


def judgement_markers(plans):
    """Echo-only markers. Student responses must not include these keys."""
    markers = {}
    if any(isinstance(item.get('paper'), dict) and item['paper'].get('tradeStyle') == 'SWING' for item in plans):
        markers['swingRRJudgement'] = 'MENTOR'
    explained = [
        item for item in plans
        if isinstance(item.get('paper'), dict)
        and item['paper'].get('stopMove') == 'INVALIDATION_EXIT'
        and isinstance(item['paper'].get('stopMoveReason'), str)
        and item['paper']['stopMoveReason'].strip()
    ]
    if explained:
        markers['invalidationExitJudgement'] = 'MENTOR'
        markers['invalidationExitPolicy'] = 'HEAVY_PENALTY'
    return markers
