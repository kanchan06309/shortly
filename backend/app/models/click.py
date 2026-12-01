from sqlalchemy import Column, DateTime, ForeignKey, Index, Integer, String, func
from sqlalchemy.orm import relationship
from app.database import Base

class Click(Base):
    __tablename__ = "clicks"
    __table_args__ = (Index("ix_clicks_url_clicked", "url_id", "clicked_at"),)
    id = Column(Integer, primary_key=True, index=True)
    url_id = Column(Integer, ForeignKey("urls.id", ondelete="CASCADE"), nullable=False)
    clicked_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    referrer = Column(String(2048), nullable=True)
    user_agent = Column(String(1024), nullable=True)
    url = relationship("URL", back_populates="clicks")
