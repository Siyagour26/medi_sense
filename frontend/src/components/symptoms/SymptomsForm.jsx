
import { useState } from "react";
import SymptomSelector from "./SymptomsSelector";

const SymptomForm = ({ onSubmit, loading }) => {
    const [symptoms, setSymptoms] = useState([]);
    const [duration, setDuration] = useState("");
    const [severity, setSeverity] = useState("mild");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [additionalDetails, setAdditionalDetails] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (symptoms.length === 0) {
            setError("Please add at least one symptom.");
            return;
        }

        if (!duration.trim()) {
            setError("Please enter how long you have had these symptoms.");
            return;
        }

        if (age && (Number(age) < 1 || Number(age) > 120)) {
            setError("Please enter a valid age between 1 and 120.");
            return;
        }

        const symptomData = {
            symptoms,
            duration: duration.trim(),
            severity,
            age: age ? Number(age) : null,
            gender: gender || null,
            additional_details: additionalDetails.trim() || null,
        };

        onSubmit(symptomData);
    };

    const severityOptions = [
        {
            value: "mild",
            label: "Mild",
            description: "Manageable discomfort",
            icon: "🟢",
        },
        {
            value: "moderate",
            label: "Moderate",
            description: "Noticeable discomfort",
            icon: "🟡",
        },
        {
            value: "severe",
            label: "Severe",
            description: "Significant discomfort",
            icon: "🔴",
        },
    ];

    const inputClass =
        "w-full rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20";

    const labelClass =
        "mb-2 block text-sm font-semibold text-slate-200";

    return (
        <div className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6">

            <div className="mx-auto max-w-3xl">

                {/* Header */}
                <div className="mb-8 text-center">

                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-3xl">
                        🩺
                    </div>

                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-400">
                        Medi-Sense Health Assessment
                    </p>

                    <h1 className="text-3xl font-bold sm:text-4xl">
                        Symptom Checker
                    </h1>

                    <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-400">
                        Tell us what you're experiencing. Provide accurate
                        information to help explore possible health conditions.
                    </p>
                </div>

                {/* Form Card */}
                <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-8"
                >

                    {/* Section 1 */}
                    <div className="mb-8">

                        <div className="mb-5 flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 font-bold text-emerald-400">
                                01
                            </span>

                            <div>
                                <h2 className="font-bold text-white">
                                    Your Symptoms
                                </h2>
                                <p className="text-sm text-slate-400">
                                    Select the symptoms you are experiencing.
                                </p>
                            </div>
                        </div>

                        <SymptomSelector
                            symptoms={symptoms}
                            setSymptoms={setSymptoms}
                        />

                    </div>

                    <div className="my-8 border-t border-slate-800" />

                    {/* Section 2 */}
                    <div className="mb-8">

                        <div className="mb-5 flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 font-bold text-emerald-400">
                                02
                            </span>

                            <div>
                                <h2 className="font-bold text-white">
                                    Symptom Details
                                </h2>
                                <p className="text-sm text-slate-400">
                                    Tell us about duration and severity.
                                </p>
                            </div>
                        </div>

                        {/* Duration */}
                        <div className="mb-6">
                            <label className={labelClass}>
                                How long have you had these symptoms?
                                <span className="text-red-400"> *</span>
                            </label>

                            <input
                                type="text"
                                placeholder="e.g. 3 days, 2 weeks"
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                required
                                className={inputClass}
                            />
                        </div>

                        {/* Severity */}
                        <div>
                            <label className={labelClass}>
                                How severe are your symptoms?
                            </label>

                            <div className="grid gap-3 sm:grid-cols-3">
                                {severityOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => setSeverity(option.value)}
                                        className={`rounded-xl border p-4 text-left transition ${
                                            severity === option.value
                                                ? "border-emerald-400 bg-emerald-500/10 ring-1 ring-emerald-400"
                                                : "border-slate-700 bg-slate-800 hover:border-slate-500"
                                        }`}
                                    >
                                        <span className="text-xl">
                                            {option.icon}
                                        </span>

                                        <p className="mt-2 font-semibold text-white">
                                            {option.label}
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-slate-400">
                                            {option.description}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>

                    <div className="my-8 border-t border-slate-800" />

                    {/* Section 3 */}
                    <div className="mb-8">

                        <div className="mb-5 flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 font-bold text-emerald-400">
                                03
                            </span>

                            <div>
                                <h2 className="font-bold text-white">
                                    Basic Information
                                </h2>
                                <p className="text-sm text-slate-400">
                                    These details are optional.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">

                            {/* Age */}
                            <div>
                                <label className={labelClass}>
                                    Age
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    max="120"
                                    placeholder="Enter your age"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    className={inputClass}
                                />
                            </div>

                            {/* Gender */}
                            <div>
                                <label className={labelClass}>
                                    Gender
                                </label>

                                <select
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                    className={inputClass}
                                >
                                    <option value="">Prefer not to say</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                        </div>
                    </div>

                    <div className="my-8 border-t border-slate-800" />

                    {/* Section 4 */}
                    <div className="mb-8">

                        <div className="mb-5 flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 font-bold text-emerald-400">
                                04
                            </span>

                            <div>
                                <h2 className="font-bold text-white">
                                    Additional Information
                                </h2>
                                <p className="text-sm text-slate-400">
                                    Share anything else that may be relevant.
                                </p>
                            </div>
                        </div>

                        <label className={labelClass}>
                            Additional Details
                        </label>

                        <textarea
                            placeholder="Describe any other relevant information..."
                            value={additionalDetails}
                            onChange={(e) => setAdditionalDetails(e.target.value)}
                            rows={5}
                            className={`${inputClass} resize-none`}
                        />

                        <p className="mt-2 text-right text-xs text-slate-500">
                            {additionalDetails.length} characters
                        </p>

                    </div>

                    {/* Error */}
                    {error && (
                        <div
                            role="alert"
                            className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
                        >
                            ⚠️ {error}
                        </div>
                    )}

                    {/* Medical Disclaimer */}
                    <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                        <p className="text-sm leading-6 text-amber-200">
                            <strong>Important:</strong> This tool provides
                            informational symptom matching, not a medical
                            diagnosis. Seek professional medical care for
                            concerning symptoms. If symptoms are severe or
                            rapidly worsening, seek urgent medical attention.
                        </p>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-500 py-4 font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? (
                            <>
                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                Submitting Symptoms...
                            </>
                        ) : (
                            <>
                                Analyze My Symptoms
                                <span>→</span>
                            </>
                        )}
                    </button>

                    <p className="mt-4 text-center text-xs text-slate-500">
                        Your information will be submitted securely to Medi-Sense.
                    </p>

                </form>

            </div>
        </div>
    );
};

export default SymptomForm;
