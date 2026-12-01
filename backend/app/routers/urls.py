from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.responses import RedirectResponse
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.config import settings
from app.database import get_db
from app.models.url import URL
from app.models.user import User
from app.schemas.url import URLCreate, URLCreated, URLOut
from app.core.dependencies import get_current_user, get_optional_user
from app.services.shortener import create_unique_code
from app.services.cache import get_cached_url, cache_url, delete_cached_url
from app.services.analytics import record_click, count_clicks

router = APIRouter(tags=["URLs"])

def short_url(code: str) -> str:
    return f"{settings.public_base_url.rstrip('/')}/{code}"

@router.post("/api/urls/shorten", response_model=URLCreated, status_code=status.HTTP_201_CREATED)
def shorten(payload: URLCreate, db: Session = Depends(get_db), user: User | None = Depends(get_optional_user)):
    for _ in range(5):
        item = URL(original_url=str(payload.original_url), short_code=create_unique_code(db),
                   user_id=user.id if user else None)
        db.add(item)
        try:
            db.commit()
            db.refresh(item)
            return URLCreated(original_url=item.original_url, short_code=item.short_code, short_url=short_url(item.short_code))
        except IntegrityError:
            db.rollback()
    raise HTTPException(status_code=503, detail="Could not create a short link. Please try again.")

@router.get("/api/urls", response_model=list[URLOut])
def list_urls(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    rows = db.query(URL).filter(URL.user_id == user.id).order_by(URL.created_at.desc()).all()
    return [URLOut(id=row.id, original_url=row.original_url, short_code=row.short_code,
                   short_url=short_url(row.short_code), clicks=count_clicks(db, row.id),
                   created_at=row.created_at, is_active=row.is_active) for row in rows]

@router.delete("/api/urls/{code}", status_code=status.HTTP_204_NO_CONTENT)
def delete_url(code: str, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    row = db.query(URL).filter(URL.short_code == code, URL.user_id == user.id).first()
    if not row:
        raise HTTPException(status_code=404, detail="URL not found.")
    delete_cached_url(code)
    db.delete(row)
    db.commit()

@router.get("/{short_code}", include_in_schema=False)
def redirect_url(short_code: str, request: Request, db: Session = Depends(get_db)):
    cached = get_cached_url(short_code)
    if cached:
        url_id = cached["url_id"]
        original = cached["original_url"]
        active = db.query(URL.is_active, URL.expires_at).filter(URL.id == url_id).first()
        if not active or not active.is_active:
            delete_cached_url(short_code)
            raise HTTPException(status_code=404, detail="Short link not found.")
        if active.expires_at and active.expires_at <= datetime.now(timezone.utc):
            raise HTTPException(status_code=410, detail="This short link has expired.")
    else:
        row = db.query(URL).filter(URL.short_code == short_code, URL.is_active.is_(True)).first()
        if not row:
            raise HTTPException(status_code=404, detail="Short link not found.")
        if row.expires_at and row.expires_at <= datetime.now(timezone.utc):
            raise HTTPException(status_code=410, detail="This short link has expired.")
        url_id, original = row.id, row.original_url
        cache_url(short_code, url_id, original)
    record_click(db, url_id, request.headers.get("referer"), request.headers.get("user-agent"))
    return RedirectResponse(url=original, status_code=307)
