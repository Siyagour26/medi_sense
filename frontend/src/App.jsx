
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
    return <h1>Welcome to Medi-Sense</h1>;
}

function Dashboard() {
    return <h1>Dashboard</h1>;
}

function SymptomChecker() {
    return <h1>Symptom Checker</h1>;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route
                    path="/symptom-checker"
                    element={<SymptomChecker />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
