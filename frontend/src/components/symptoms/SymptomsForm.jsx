
import { useState } from "react";
import SymptomSelector from "./SymptomsSelector";

const SymptomForm = ({ onSubmit, loading }) => {

    const [symptoms, setSymptoms] = useState([]);
    const [duration, setDuration] = useState("");
    const [severity, setSeverity] = useState("mild");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [additionalDetails, setAdditionalDetails] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (symptoms.length === 0) {
            alert("Please add at least one symptom.");
            return;
        }

        if (!duration.trim()) {
            alert("Please enter symptom duration.");
            return;
        }

        const symptomData = {
            symptoms,
            duration,
            severity,
            age: age ? Number(age) : null,
            gender: gender || null,
            additional_details: additionalDetails.trim() || null
        };

        onSubmit(symptomData);
    };

    return (
        <form onSubmit={handleSubmit} className="symptom-form">

            <h2>Symptom Checker</h2>

            <p>
                Enter your symptoms and provide some additional details.
            </p>

            {/* Symptoms */}
            <SymptomSelector
                symptoms={symptoms}
                setSymptoms={setSymptoms}
            />

            {/* Duration */}
            <div className="form-group">
                <label>How long have you had these symptoms?</label>

                <input
                    type="text"
                    placeholder="Example: 3 days"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                />
            </div>

            {/* Severity */}
            <div className="form-group">
                <label>Symptom Severity</label>

                <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                >
                    <option value="mild">Mild</option>
                    <option value="moderate">Moderate</option>
                    <option value="severe">Severe</option>
                </select>
            </div>

            {/* Age */}
            <div className="form-group">
                <label>Age</label>

                <input
                    type="number"
                    min="1"
                    max="120"
                    placeholder="Enter your age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />
            </div>

            {/* Gender */}
            <div className="form-group">
                <label>Gender (Optional)</label>

                <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                >
                    <option value="">Prefer not to say</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>

            {/* Additional Details */}
            <div className="form-group">
                <label>Additional Details (Optional)</label>

                <textarea
                    placeholder="Describe any other relevant information..."
                    value={additionalDetails}
                    onChange={(e) => setAdditionalDetails(e.target.value)}
                    rows="4"
                />
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}>
                {loading ? "Submitting..." : "Submit Symptoms"}
            </button>

        </form>
    );
};

export default SymptomForm;
