
from fastapi import APIRouter
from app.config import db

router = APIRouter(
    prefix="/api/doctors",
    tags=["Doctors"]
)


@router.get("/ayurveda")
async def get_ayurveda_doctors():
    doctors = await db.database["doctors"].find(
        {"category": "Ayurveda"},
        {"_id": 0}
    ).to_list(length=100)

    return {
        "success": True,
        "category": "Ayurveda",
        "total": len(doctors),
        "doctors": doctors
    }


@router.get("/homeopathy")
async def get_homeopathy_doctors():
    doctors = await db.database["doctors"].find(
        {"category": "Homeopathy"},
        {"_id": 0}
    ).to_list(length=100)

    return {
        "success": True,
        "category": "Homeopathy",
        "total": len(doctors),
        "doctors": doctors
    }
