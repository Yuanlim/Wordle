from sqlalchemy import VARCHAR, Integer, Column
from sqlalchemy.orm import relationship

from .base import Base


class WordleWord(Base):
    __tablename__ = 'wordle_words'
    id = Column(Integer, primary_key=True)
    word = Column(VARCHAR(255), unique=True)
    
    today_words = relationship("TodayWord", back_populates="word")