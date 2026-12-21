from fastapi import APIRouter, HTTPException
from app.services.treatment_service import get_treatment_recommendations

router = APIRouter(
    prefix="/treatments",
    tags=["Treatments"]
)


@router.get("/{disease_name}")
async def get_treatments(disease_name: str):

    if not disease_name.strip():
        raise HTTPException(
            status_code=400,
            detail="Disease name is required"
        )

    try:
        result = get_treatment_recommendations(disease_name)
        return result

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch treatment recommendations: {str(e)}"
        )
