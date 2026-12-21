
from pydantic import BaseModel, Field


class DiseaseCreate(BaseModel):
    name: str = Field(min_length=2)
    description: str
    common_symptoms: list[str]
    causes: list[str]
    precautions: list[str]
    medical_advice: str


class DiseaseResponse(BaseModel):
    name: str
    description: str
    common_symptoms: list[str]
    causes: list[str]
    precautions: list[str]
    medical_advice: str
