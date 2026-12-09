from datetime import datetime, timezone


def create_symptom_document(
    user_id: str,
    symptoms: list[str],
    duration: str,
    severity: str,
    age: int | None = None,
    gender: str | None = None,
    additional_details: str | None = None
) -> dict:

    current_time = datetime.now(timezone.utc)

    return {
        "user_id": user_id,
        "symptoms": symptoms,
        "duration": duration,
        "severity": severity,
        "age": age,
        "gender": gender,
        "additional_details": additional_details,
        "created_at": current_time
    }
