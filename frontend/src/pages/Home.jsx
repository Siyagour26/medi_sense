
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();
    const [showAuthModal, setShowAuthModal] = useState(false);

    const navigation = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Symptom Checker", path: "/symptom-checker" },
        { name: "Prediction Result", path: "/prediction-result" },
        { name: "Treatment", path: "/treatment" },
        { name: "Ayurveda Doctors", path: "/ayurveda-doctors" },
        { name: "Homeopathy Doctors", path: "/homeopathy-doctors" },
        { name: "Profile", path: "/profile" },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white">

            {/* Navbar */}
            <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-6 py-5 md:px-12">

                <Link to="/" className="text-2xl font-bold text-emerald-400">
                    Medi-Sense
                </Link>

                <button
                    onClick={() => setShowAuthModal(true)}
                    className=" px-5 py-2 font-semibold"
                >
                    Hi User!
                </button>
            </nav>

            {/* Hero Section */}
            <section className="px-6 py-24 text-center md:px-12">

                <p className="mb-4 font-semibold tracking-widest text-emerald-400">
                    YOUR PERSONAL HEALTH COMPANION
                </p>

                <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
                    Understand Your Health
                    <span className="text-emerald-400"> With Medi-Sense</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                    Explore AI-assisted symptom matching, Ayurvedic and
                    Homeopathic treatment information, and doctor listings
                    in one place.
                </p>

                <div className="mt-10">
                    <button
                        onClick={() => setShowAuthModal(true)}
                        className="rounded-lg bg-emerald-500 px-8 py-3 font-semibold hover:bg-emerald-600"
                    >
                        Get Started
                    </button>
                </div>
            </section>

            {/* Features */}
            <section className="px-6 py-16 md:px-12">

                <h2 className="mb-12 text-center text-3xl font-bold">
                    Explore Medi-Sense
                </h2>

                <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">

                    {[
                        {
                            title: "AI Symptom Checker",
                            description: "Enter your symptoms and explore possible health conditions.",
                            path: "/symptom-checker",
                            icon: "🩺",
                        },
                        {
                            title: "Treatment Information",
                            description: "Explore Ayurvedic and Homeopathic treatment information.",
                            path: "/treatment",
                            icon: "🌿",
                        },
                        {
                            title: "Ayurveda Doctors",
                            description: "Explore the Ayurveda doctor directory.",
                            path: "/ayurveda-doctors",
                            icon: "👨‍⚕️",
                        },
                        {
                            title: "Homeopathy Doctors",
                            description: "Explore the Homeopathy doctor directory.",
                            path: "/homeopathy-doctors",
                            icon: "⚕️",
                        },
                        {
                            title: "Prediction Results",
                            description: "View your symptom prediction results.",
                            path: "/prediction-result",
                            icon: "📋",
                        },
                        {
                            title: "Dashboard & Profile",
                            description: "Access your dashboard and personal profile.",
                            path: "/dashboard",
                            icon: "👤",
                        },
                    ].map((item) => (
                        <Link
                            to={item.path}
                            key={item.title}
                            className="rounded-2xl border border-slate-800 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-emerald-400"
                        >
                            <div className="mb-4 text-4xl">{item.icon}</div>

                            <h3 className="mb-3 text-xl font-semibold text-emerald-400">
                                {item.title}
                            </h3>

                            <p className="leading-7 text-slate-400">
                                {item.description}
                            </p>

                            <p className="mt-5 font-medium text-white">
                                Explore →
                            </p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Quick Navigation */}
            <section className="border-t border-slate-800 px-6 py-12 md:px-12">

                <h2 className="mb-8 text-center text-2xl font-bold">
                    Quick Navigation
                </h2>

                <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
                    {navigation.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className="rounded-lg bg-slate-800 px-5 py-3 text-slate-300 hover:bg-emerald-500 hover:text-white"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-800 px-6 py-8 text-center text-slate-500">
                © 2026 Medi-Sense. Your health, your priority.
            </footer>

            {/* Authentication Popup */}
            {showAuthModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
                    onClick={() => setShowAuthModal(false)}
                >
                    <div
                        className="relative w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setShowAuthModal(false)}
                            className="absolute right-5 top-4 text-2xl text-slate-400 hover:text-white"
                            aria-label="Close popup"
                        >
                            &times;
                        </button>

                        <div className="mb-5 text-center text-4xl">
                            🩺
                        </div>

                        <h2 className="text-center text-2xl font-bold text-white">
                            Welcome to Medi-Sense!
                        </h2>

                        <p className="mt-3 text-center leading-7 text-slate-400">
                            Please register or login to start exploring
                            your health with Medi-Sense.
                        </p>

                        <div className="mt-8 space-y-4">

                            <button
                                onClick={() => navigate("/register")}
                                className="w-full rounded-lg bg-emerald-500 py-3 font-semibold text-white hover:bg-emerald-600"
                            >
                                Create New Account
                            </button>

                            <button
                                onClick={() => navigate("/login")}
                                className="w-full rounded-lg border border-emerald-400 py-3 font-semibold text-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
                            >
                                Already have an account? Login
                            </button>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Home;
