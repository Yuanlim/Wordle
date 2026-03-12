from typing import Any, Self


class dtoChecker:
    
    @classmethod
    def validateDto(cls, data: Any) -> Self:
        # check data is json
        if(not isinstance(data, dict)):
            raise ValueError("Is not a json type!")
        
        # try initialize to subclass, if cant error
        dto:Self = cls(**data)
        
        # validate more
        dto._additionalConstraint()
        
        return dto
        

    def _additionalConstraint(self) -> None:
        pass