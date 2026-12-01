import secrets
import string
from sqlalchemy.orm import Session
from app.config import settings
from app.models.url import URL

ALPHABET = string.ascii_letters + string.digits

def generate_short_code(length: int | None = None) -> str:
    return "".join(secrets.choice(ALPHABET) for _ in range(length or settings.short_code_length))

def create_unique_code(db: Session, attempts: int = 10) -> str:
    for _ in range(attempts):
        code = generate_short_code()
        if not db.query(URL.id).filter(URL.short_code == code).first():
            return code
    raise RuntimeError("Unable to generate a unique code. Try again.")
