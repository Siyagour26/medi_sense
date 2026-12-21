
import axios from "axios";

const API_URL = "";

export const getTreatmentRecommendations = async (diseaseName, token) => {
    if (!token) {
        throw new Error("Please log in first.");
    }

    try {
        const response = await axios.get(
            `${API_URL}/treatments/${encodeURIComponent(diseaseName)}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return response.data;

    } catch (error) {
        const message =
            error.response?.data?.detail ||
            "Failed to analyze symptoms. Please try again.";

        throw new Error(message, { cause: error });
    }
};
