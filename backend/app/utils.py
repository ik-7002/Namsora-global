import re
from decimal import Decimal, InvalidOperation

def clean_text(value, max_length=500):
    return value.strip()[:max_length] if isinstance(value, str) else ""

def valid_email(value):
    return bool(re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", value or ""))

def money(value):
    try:
        amount = Decimal(str(value))
        return amount.quantize(Decimal("0.01")) if amount.is_finite() and amount >= 0 else None
    except (InvalidOperation, TypeError, ValueError):
        return None
