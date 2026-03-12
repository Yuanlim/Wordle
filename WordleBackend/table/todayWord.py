from sqlalchemy import Date, ForeignKey, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship
from datetime import date

from .base import Base


class TodayWord(Base):
    __tablename__ = "today_word"
    id: Mapped[int] = mapped_column(primary_key=True)
    word_id: Mapped[int] = mapped_column(ForeignKey("wordle_words.id"))
    date: Mapped[date] = mapped_column(
        Date, 
        unique=True, 
        server_default=func.current_date()
    )
    
    word = relationship("WordleWord", back_populates="today_words")