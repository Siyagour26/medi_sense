
import axios from "axios";

const API_URL = "";

// Register User
export const registerUser = async (userData) => {
    try {
        const response = await axios.post(
            `${API_URL}/api/auth/register`,
            userData
        );

        return response.data;

    } catch (error) {
        const message =
            error.response?.data?.detail ||
            "Registration failed. Please try again.";

        throw new Error(message, { cause: error });
    }
};

// Login User
export const loginUser = async (loginData) => {
    try {
        const response = await axios.post(
            `${API_URL}/api/auth/login`,
            loginData
        );

        const token = response.data.access_token;

        if (!token) {
            throw new Error("Access token not received.");
        }

        // Store JWT token
        localStorage.setItem("token", token);

        return response.data;

    } catch (error) {
        const message =
            error.response?.data?.detail ||
            error.message ||
            "Login failed. Please try again.";

        throw new Error(message, { cause: error });
    }
};

// Logout User
export const logoutUser = () => {
    localStorage.removeItem("token");
};

// Get Stored Token
export const getToken = () => {
    return localStorage.getItem("token");
};
