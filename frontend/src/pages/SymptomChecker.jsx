import { useState } from "react";
import { analyzeSymptoms } from "../services/symptomService";
import SymptomForm from "../components/symptoms/SymptomsForm";
import PredictionResult from "./PredictionResult";

const SymptomChecker = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (symptomData) => {
    console.log("onSubmit received:");
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const token = localStorage.getItem("token");

      const response = await analyzeSymptoms(symptomData, token);

      console.log("API Response:", response);

      if (response.ml_prediction) {
        localStorage.setItem("predictedDisease", response.ml_prediction);
      }

      setResult(response);
    } catch (error) {
      console.error("Symptom submission error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-2xl">
        <SymptomForm onSubmit={handleSubmit} loading={loading} />

        {error && <p className="mt-4 text-red-400">{error}</p>}

        {result && <PredictionResult result={result} />}
      </div>
    </div>
  );
};

export default SymptomChecker;
