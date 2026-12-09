
import logging

from fastapi import APIRouter, HTTPException, Depends

from app.config import db
from app.schemas.symptom import SymptomInput
from app.models.symptom_history import create_symptom_document
from app.utils.dependencies import get_current_user

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/symptoms",
    tags=["Symptoms"]
)


@router.post("/")
async def submit_symptoms(
    data: SymptomInput,
    current_user: dict = Depends(get_current_user)
):
    try:
        symptom_document = create_symptom_document(
            user_id=str(current_user["_id"]),
            symptoms=data.symptoms,
            duration=data.duration,
            severity=data.severity,
            age=data.age,
            gender=data.gender,
            additional_details=data.additional_details
        )

        result = await db.database["symptom_history"].insert_one(
            symptom_document
        )

        return {
            "success": True,
            "message": "Symptoms submitted successfully",
            "symptom_id": str(result.inserted_id)
        }

    except Exception:
        logger.exception("Failed to save symptoms")

        raise HTTPException(
            status_code=500,
            detail="Failed to save symptoms"
        )
