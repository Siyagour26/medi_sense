from pydantic import BaseModel, Field
from typing import Literal, Optional

class SymptomInput(BaseModel):
    symptoms: list[str] = Field(min_length=1)
    duration: str
    severity: Literal["mild", "moderate", "severe"]
    age: Optional[int] = Field(default=None, ge=1, le=120)
    gender: Optional[str] = None
    additional_details: Optional[str] = None
