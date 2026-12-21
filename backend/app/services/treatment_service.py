
def get_treatment_recommendations(disease_name: str) -> dict:

    return {
        "success": True,
        "disease": disease_name,

        "recommendations": {
            "yoga": [
                {
                    "name": "Gentle Yoga",
                    "description": "Gentle stretching and breathing exercises "
                                   "for general physical and mental well-being.",
                    "precaution": "Practice only if comfortable and stop "
                                  "if symptoms worsen."
                },
                {
                    "name": "Meditation",
                    "description": "Relaxation and mindfulness practices "
                                   "to support general well-being.",
                    "precaution": "Not a treatment for the underlying disease."
                }
            ],

            "ayurveda": {
                "information": "Consult a qualified Ayurvedic practitioner "
                               "for an individualized assessment.",
                "precaution": "Herbal products may have side effects and "
                              "interact with prescribed medicines. "
                              "Do not start them without professional advice."
            },

            "homeopathy": {
                "information": "Consult a qualified healthcare professional "
                               "for appropriate diagnosis and treatment.",
                "precaution": "Homeopathy has not been shown to be effective "
                              "for treating diseases beyond placebo. "
                              "Do not replace proven medical treatment."
            }
        },

        "medical_disclaimer": (
            "These recommendations are informational only. "
            "AI predictions are not medical diagnoses. "
            "Consult a qualified doctor for diagnosis and treatment."
        )
    }
