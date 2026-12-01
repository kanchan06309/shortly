from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.url import URL
from app.models.user import User
from app.schemas.url import AnalyticsOut
from app.core.dependencies import get_current_user
from app.services.analytics import count_clicks

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])

@router.get("/{code}", response_model=AnalyticsOut)
def analytics(code: str, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    row = db.query(URL).filter(URL.short_code == code, URL.user_id == user.id).first()
    if not row:
        raise HTTPException(status_code=404, detail="URL not found.")
    return AnalyticsOut(short_code=code, total_clicks=count_clicks(db, row.id))
