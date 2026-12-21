from datetime import datetime, timezone
import logging

from fastapi import APIRouter, HTTPException, Depends

from app.config import db
from app.schemas.symptom import SymptomInput
from app.models.symptom_history import create_symptom_document
from app.utils.dependencies import get_current_user

from machine_learning.predict import (
    predict_disease,
    predict_from_text,
    symptoms as available_symptoms
)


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



@router.post("/analyze")
async def analyze_symptoms(
    data: SymptomInput,
    current_user: dict = Depends(get_current_user)
):
    try:
        # 1. Validate symptoms
        unknown = [
            s for s in data.symptoms
            if s not in available_symptoms
        ]

        if unknown:
            raise HTTPException(
                status_code=422,
                detail=f"Unknown symptoms: {unknown}"
            )

        if not data.symptoms:
            raise HTTPException(
                status_code=422,
                detail="Please provide at least one symptom"
            )

        # 2. ML prediction
        ml_prediction = predict_disease(data.symptoms)

        # 3. NLP prediction
        text = " ".join(data.symptoms)

        if data.additional_details:
            text += " " + data.additional_details

        nlp_prediction = predict_from_text(text)

        # 4. Prepare prediction document
        prediction_document = {
            "user_id": str(current_user["_id"]),
            "symptoms": data.symptoms,
            "duration": data.duration,
            "severity": data.severity,
            "age": data.age,
            "gender": data.gender,
            "additional_details": data.additional_details,
            "ml_prediction": str(ml_prediction),
            "nlp_prediction": str(nlp_prediction),
            "created_at": datetime.now(timezone.utc)
        }

        # 5. Save prediction in MongoDB
        result = await db.database["disease_predictions"].insert_one(
            prediction_document
        )

        # 6. Fetch disease information
        disease_info = await db.database["diseases"].find_one({
            "name": {
                "$regex": f"^{ml_prediction}$",
                "$options": "i"
            }
        })

        if disease_info:
            disease_info["_id"] = str(disease_info["_id"])

        # 6. Return response
        return {
            "success": True,
            "message": "Disease analysis completed",
            "prediction_id": str(result.inserted_id),
            "ml_prediction": str(ml_prediction),
            "nlp_prediction": str(nlp_prediction),
            "disease_information": disease_info,
            "disclaimer": (
                "AI-generated predictions are informational "
                "and are not medical diagnoses."
            )
        }

    except HTTPException:
        raise

    except Exception:
        logger.exception("Disease analysis failed")

        raise HTTPException(
            status_code=500,
            detail="Disease analysis failed"
        )


@router.get("/history")
async def get_prediction_history(
    current_user: dict = Depends(get_current_user)
):
    try:
        user_id = str(current_user["_id"])

        cursor = db.database["disease_predictions"].find(
            {"user_id": user_id}
        ).sort("created_at", -1)

        predictions = await cursor.to_list(length=100)

        for prediction in predictions:
            prediction["_id"] = str(prediction["_id"])

        return {
            "success": True,
            "total": len(predictions),
            "history": predictions
        }

    except Exception:
        logger.exception("Failed to fetch prediction history")

        raise HTTPException(
            status_code=500,
            detail="Failed to fetch prediction history"
        )
