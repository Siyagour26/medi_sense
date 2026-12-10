import SymptomForm from "../components/symptoms/SymptomsForm";
function SymptomChecker() {
    return (
        <div>
            <h1>AI Symptom Checker</h1>
            <p>Enter your symptoms to get a prediction.</p>

            <SymptomForm />
        </div>
    );
}

export default SymptomChecker;
