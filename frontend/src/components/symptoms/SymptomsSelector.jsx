
import { useState } from "react";

const SymptomSelector = ({ symptoms, setSymptoms }) => {
    const [input, setInput] = useState("");

    // Add symptom
    const handleAddSymptom = () => {
        const newSymptom = input.trim().toLowerCase();

        if (!newSymptom) return;

        const alreadyExists = symptoms.some(
            (symptom) => symptom.toLowerCase() === newSymptom
        );

        if (alreadyExists) {
            alert("Symptom already added!");
            return;
        }

        setSymptoms([...symptoms, newSymptom]);
        setInput("");
    };

    // Remove symptom
    const handleRemoveSymptom = (symptomToRemove) => {
        setSymptoms(
            symptoms.filter(
                (symptom) => symptom !== symptomToRemove
            )
        );
    };

    return (
        <div className="symptom-selector">

            <h3>Enter Your Symptoms</h3>

            <div className="symptom-input">
                <input
                    type="text"
                    placeholder="Example: fever, headache, cough"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddSymptom();
                        }
                    }}
                />

                <button
                    type="button"
                    onClick={handleAddSymptom}
                >
                    Add Symptom
                </button>
            </div>

            <div className="selected-symptoms">

                {symptoms.map((symptom) => (
                    <div
                        className="symptom-tag"
                        key={symptom}
                    >
                        <span>{symptom}</span>

                        <button
                            type="button"
                            onClick={() => handleRemoveSymptom(symptom)}
                        >
                            ×
                        </button>
                    </div>
                ))}

            </div>

        </div>
    );
};

export default SymptomSelector;
