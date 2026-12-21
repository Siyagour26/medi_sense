import { useNavigate } from "react-router-dom";

const PredictionResult = ({ result }) => {
  const navigate = useNavigate();

  if (!result) return null;

  const disease = result.disease_information;

  return (
    <div className="mt-8 space-y-6 text-white">
      {/* Prediction Header */}
      <div className="rounded-xl bg-slate-800 p-6">
        <h2 className="text-2xl font-bold text-emerald-400">
          Disease Analysis Results
        </h2>

        <p className="mt-2 text-gray-300">{result.message}</p>

        <p className="mt-4 text-sm text-gray-400">
          Prediction ID: {result.prediction_id}
        </p>
      </div>

      {/* ML and NLP Predictions */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-blue-500/30 bg-slate-800 p-5">
          <h3 className="text-lg font-semibold text-blue-400">
            Machine Learning Prediction
          </h3>

          <p className="mt-3 text-xl font-bold">{result.ml_prediction}</p>
        </div>

        <div className="rounded-xl border border-purple-500/30 bg-slate-800 p-5">
          <h3 className="text-lg font-semibold text-purple-400">
            NLP Prediction
          </h3>

          <p className="mt-3 text-xl font-bold">{result.nlp_prediction}</p>
        </div>
      </div>

      {/* Disease Information */}
      {disease && (
        <div className="rounded-xl bg-slate-800 p-6">
          <h3 className="text-xl font-bold text-emerald-400">
            Disease Information
          </h3>

          <h4 className="mt-4 text-lg font-semibold">{disease.name}</h4>

          <p className="mt-2 text-gray-300">{disease.description}</p>

          {disease.common_symptoms?.length > 0 && (
            <div className="mt-5">
              <h4 className="font-semibold">Common Symptoms</h4>

              <ul className="mt-2 list-disc pl-6 text-gray-300">
                {disease.common_symptoms.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {disease.causes?.length > 0 && (
            <div className="mt-5">
              <h4 className="font-semibold">Causes</h4>

              <ul className="mt-2 list-disc pl-6 text-gray-300">
                {disease.causes.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-4">
        <h3 className="font-semibold text-yellow-400">Medical Disclaimer</h3>

        <p className="mt-2 text-sm text-gray-300">{result.disclaimer}</p>

        <button
          onClick={() => navigate("/treatment")}
          className="mt-6 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          View Treatment Recommendations
        </button>
      </div>
    </div>
  );
};

export default PredictionResult;
