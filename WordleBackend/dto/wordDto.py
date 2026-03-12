from dataclasses import dataclass
from datetime import date
from typing import Literal, Optional
from pydantic import BaseModel

@dataclass
class GetDateWordDto(BaseModel):
    shownLimit: int
    sortingIn: Literal["desc", "asc"]
    sortBy: Optional[Literal["date", "alphabet"]]
    specificDate: Optional[date]
    
    def additionalConstraint(self):
        if self.sortBy is None and self.specificDate is None:
                raise ValueError("You must either provide sortBy/specificDate")
    

