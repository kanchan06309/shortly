from datetime import datetime
from pydantic import BaseModel, ConfigDict, HttpUrl

class URLCreate(BaseModel):
    original_url: HttpUrl

class URLCreated(BaseModel):
    original_url: str
    short_code: str
    short_url: str

class URLOut(BaseModel):
    id: int
    original_url: str
    short_code: str
    short_url: str
    clicks: int
    created_at: datetime | None = None
    is_active: bool
    model_config = ConfigDict(from_attributes=True)

class AnalyticsOut(BaseModel):
    short_code: str
    total_clicks: int
