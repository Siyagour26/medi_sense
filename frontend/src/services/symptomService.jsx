
import axios from "axios";

const API_URL =
    import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const submitSymptoms = async (symptomData, token) => {
    if (!token) {
        throw new Error("Please log in first.");
    }

    try {
        const response = await axios.post(
            `${API_URL}/symptoms/`,
            symptomData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data;

    } catch (error) {
        const message =
            error.response?.data?.detail ||
            "Failed to submit symptoms. Please try again.";

        throw new Error(message, { cause: error });
    }
};
