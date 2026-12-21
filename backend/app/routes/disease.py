
from fastapi import APIRouter, HTTPException

from app.config import db
from app.schemas.disease import DiseaseCreate
from app.models.disease import create_disease_document

router = APIRouter(
    prefix="/diseases",
    tags=["Diseases"]
)


# Add disease information
@router.post("/")
async def create_disease(data: DiseaseCreate):
    try:
        collection = db.database["diseases"]

        existing = await collection.find_one({
            "name": {
                "$regex": f"^{data.name}$",
                "$options": "i"
            }
        })

        if existing:
            raise HTTPException(
                status_code=409,
                detail="Disease already exists"
            )

        disease_document = create_disease_document(
            name=data.name,
            description=data.description,
            common_symptoms=data.common_symptoms,
            causes=data.causes,
            precautions=data.precautions,
            medical_advice=data.medical_advice
        )

        result = await collection.insert_one(disease_document)

        return {
            "success": True,
            "message": "Disease added successfully",
            "disease_id": str(result.inserted_id)
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Failed to add disease"
        )


# Get all diseases
@router.get("/")
async def get_all_diseases():
    try:
        collection = db.database["diseases"]

        cursor = collection.find()

        diseases = await cursor.to_list(length=100)

        for disease in diseases:
            disease["_id"] = str(disease["_id"])

        return {
            "success": True,
            "total": len(diseases),
            "diseases": diseases
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Failed to fetch diseases"
        )


# Get disease by name
@router.get("/{disease_name}")
async def get_disease(disease_name: str):
    try:
        collection = db.database["diseases"]

        disease = await collection.find_one({
            "name": {
                "$regex": f"^{disease_name}$",
                "$options": "i"
            }
        })

        if not disease:
            raise HTTPException(
                status_code=404,
                detail="Disease not found"
            )

        disease["_id"] = str(disease["_id"])

        return {
            "success": True,
            "disease": disease
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Failed to fetch disease"
        )
