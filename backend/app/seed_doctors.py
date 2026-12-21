import asyncio

from app.config import db
from app.config.db import connect_database, close_database

async def insert_doctors():
    await connect_database()

    try:
        doctors = [
            {
                "name": "Dr. Ananya Sharma",
                "category": "Ayurveda",
                "qualification": "BAMS, MD Ayurveda",
                "specialization": "Panchakarma",
                "experience": 10,
                "clinic": "Ayur Wellness Clinic",
                "location": "Indore, Madhya Pradesh",
                "contact": "9000000001"
            },
            {
                "name": "Dr. Rahul Verma",
                "category": "Ayurveda",
                "qualification": "BAMS",
                "specialization": "Skin and Digestive Health",
                "experience": 8,
                "clinic": "Ayur Care Centre",
                "location": "Bhopal, Madhya Pradesh",
                "contact": "9000000002"
            },
            {
                "name": "Dr. Priya Mehta",
                "category": "Homeopathy",
                "qualification": "BHMS, MD",
                "specialization": "General Homeopathy",
                "experience": 12,
                "clinic": "Healing Homeopathy Clinic",
                "location": "Indore, Madhya Pradesh",
                "contact": "9000000003"
            },
            {
                "name": "Dr. Amit Patel",
                "category": "Homeopathy",
                "qualification": "BHMS",
                "specialization": "Skin and Allergy",
                "experience": 7,
                "clinic": "Wellness Homeopathy Centre",
                "location": "Ujjain, Madhya Pradesh",
                "contact": "9000000004"
            }
        ]

        result = await db.database["doctors"].insert_many(doctors)

        print(f"Successfully inserted {len(result.inserted_ids)} doctors!")

    finally:
        await close_database()


if __name__ == "__main__":
    asyncio.run(insert_doctors())
