from dataclasses import dataclass


@dataclass
class errorDto:
    route: str
    title: str
    message: str
    statusCode: int