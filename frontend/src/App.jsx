
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PredictionResult from "./pages/PredictionResult";
import Treatment from "./pages/Treatment";
import AyurvedaDoctors from "./pages/AyurvedaDoctors";
import HomeopathyDoctors from "./pages/HomeopathyDoctors";
import Profile from "./pages/Profile";
import SymptomChecker from "./pages/SymptomChecker";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/symptom-checker" element={<SymptomChecker />} />
                <Route path="/prediction-result" element={<PredictionResult />} />
                <Route path="/treatment" element={<Treatment />} />
                <Route path="/ayurveda-doctors" element={<AyurvedaDoctors />} />
                <Route path="/homeopathy-doctors" element={<HomeopathyDoctors />} />
                <Route path="/profile" element={<Profile />} />

                <Route path="*" element={<Home />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
