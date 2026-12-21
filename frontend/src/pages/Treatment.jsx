
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTreatmentRecommendations } from "../services/treatmentService";

const Treatment = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const token = localStorage.getItem("token");
        const diseaseName = localStorage.getItem("predictedDisease");

        if (!diseaseName) {
          throw new Error("Please analyze your symptoms first.");
        }

        const data = await getTreatmentRecommendations(diseaseName, token);
        setResult(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTreatments();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading treatment recommendations...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  const recommendations = result?.recommendations;

  if (!recommendations) {
    return (
      <div className="p-6 text-red-400">
        Treatment recommendations not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-4xl">

        <h1 className="text-3xl font-bold text-emerald-400">
          Treatment Recommendations
        </h1>

        <p className="mt-2 text-gray-400">
          Recommendations for: {result.disease}
        </p>

        {/* Yoga */}
        <section className="mt-8 rounded-xl bg-slate-800 p-6">
          <h2 className="text-2xl font-semibold text-green-400">
            Yoga Recommendations
          </h2>

          {recommendations.yoga.map((item, index) => (
            <div key={index} className="mt-4 border-b border-slate-700 pb-4">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="mt-2 text-gray-300">{item.description}</p>
              <p className="mt-2 text-sm text-yellow-300">
                Precaution: {item.precaution}
              </p>
            </div>
          ))}
        </section>

        {/* Ayurveda */}
        <section className="mt-6 rounded-xl bg-slate-800 p-6">
          <h2 className="text-2xl font-semibold text-orange-400">
            Ayurveda Information
          </h2>

          <p className="mt-4 text-gray-300">
            {recommendations.ayurveda.information}
          </p>

          <p className="mt-3 text-sm text-yellow-300">
            Precaution: {recommendations.ayurveda.precaution}
          </p>

          <button
            onClick={() => navigate("/ayurveda-doctors")}
            className="mt-5 rounded-lg bg-orange-500 px-5 py-2 font-semibold text-white hover:bg-orange-600"
          >
            Visit Ayurveda Doctors →
          </button>
        </section>

        {/* Homeopathy */}
        <section className="mt-6 rounded-xl bg-slate-800 p-6">
          <h2 className="text-2xl font-semibold text-purple-400">
            Homeopathy Information
          </h2>

          <p className="mt-4 text-gray-300">
            {recommendations.homeopathy.information}
          </p>

          <p className="mt-3 text-sm text-yellow-300">
            Precaution: {recommendations.homeopathy.precaution}
          </p>

          <button
            onClick={() => navigate("/homeopathy-doctors")}
            className="mt-5 rounded-lg bg-purple-500 px-5 py-2 font-semibold text-white hover:bg-purple-600"
          >
            Visit Homeopathy Doctors →
          </button>
        </section>

        {/* Disclaimer */}
        <div className="mt-6 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-4">
          <p className="text-sm text-yellow-200">
            {result.medical_disclaimer}
          </p>
        </div>

      </div>
    </div>
  );
};

export default Treatment;
