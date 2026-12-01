from sqlalchemy import func
from sqlalchemy.orm import Session
from app.models.click import Click

def record_click(db: Session, url_id: int, referrer: str | None, user_agent: str | None):
    db.add(Click(url_id=url_id, referrer=referrer[:2048] if referrer else None,
                 user_agent=user_agent[:1024] if user_agent else None))
    db.commit()

def count_clicks(db: Session, url_id: int) -> int:
    return db.query(func.count(Click.id)).filter(Click.url_id == url_id).scalar() or 0
