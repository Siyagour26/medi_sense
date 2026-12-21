
from datetime import datetime, timezone


def create_disease_document(
    name: str,
    description: str,
    common_symptoms: list,
    causes: list,
    precautions: list,
    medical_advice: str
):
    current_time = datetime.now(timezone.utc)

    return {
        "name": name,
        "description": description,
        "common_symptoms": common_symptoms,
        "causes": causes,
        "precautions": precautions,
        "medical_advice": medical_advice,
        "created_at": current_time,
        "updated_at": current_time
    }
