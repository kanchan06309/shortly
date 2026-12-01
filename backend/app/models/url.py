from sqlalchemy import Boolean, Column, DateTime, ForeignKey, Index, Integer, String, Text, func
from sqlalchemy.orm import relationship
from app.database import Base

class URL(Base):
    __tablename__ = "urls"
    __table_args__ = (Index("ix_urls_user_created", "user_id", "created_at"),)
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    original_url = Column(Text, nullable=False)
    short_code = Column(String(16), unique=True, index=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    expires_at = Column(DateTime(timezone=True), nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    user = relationship("User", backref="urls")
    clicks = relationship("Click", back_populates="url", cascade="all, delete-orphan")
