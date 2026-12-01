from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.core.security import decode_access_token

bearer = HTTPBearer(auto_error=False)

def get_optional_user(credentials: HTTPAuthorizationCredentials | None = Depends(bearer), db: Session = Depends(get_db)):
    if not credentials:
        return None
    subject = decode_access_token(credentials.credentials)
    if not subject or not subject.isdigit():
        return None
    return db.query(User).filter(User.id == int(subject)).first()

def get_current_user(user: User | None = Depends(get_optional_user)) -> User:
    if user is None:
        raise HTTPException(status_code=401, detail="Please log in to access this resource.", headers={"WWW-Authenticate": "Bearer"})
    return user
