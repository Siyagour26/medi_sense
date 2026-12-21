import joblib
import pandas as pd
from pathlib import Path

MODEL_DIR = Path(__file__).parent / "models"

# Load ML models
disease_data = joblib.load(MODEL_DIR / "disease_model.pkl")
nlp_data = joblib.load(MODEL_DIR / "symptom_nlp_model.pkl")

disease_model = disease_data["model"]
symptoms = disease_data["symptoms"]
label_encoder = disease_data["label_encoder"]

nlp_model = nlp_data["model"]
tfidf = nlp_data["tfidf"]


# Disease prediction using selected symptoms
def predict_disease(user_symptoms):
    data = pd.DataFrame(0, index=[0], columns=symptoms)

    for symptom in user_symptoms:
        if symptom in data.columns:
            data.loc[0, symptom] = 1

    prediction = disease_model.predict(data)

    return label_encoder.inverse_transform(prediction)[0]


# Disease prediction using text
def predict_from_text(text):
    vector = tfidf.transform([text])
    return nlp_model.predict(vector)[0]
