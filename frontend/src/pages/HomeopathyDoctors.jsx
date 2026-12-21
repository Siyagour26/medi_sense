import { useEffect, useState } from "react";

function HomeopathyDoctors() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await fetch("/api/doctors/homeopathy");

                if (!response.ok) {
                    throw new Error("Failed to fetch Homeopathy doctors");
                }

                const data = await response.json();
                setDoctors(data.doctors);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    if (loading) {
        return <p>Loading Homeopathy doctors...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Homeopathy Doctors</h2>

            {doctors.length === 0 ? (
                <p>No Homeopathy doctors available.</p>
            ) : (
                <div className="row">
                    {doctors.map((doctor, index) => (
                        <div className="col-md-6 mb-4" key={doctor._id || index}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h5 className="card-title">
                                        {doctor.name}
                                    </h5>

                                    <p><strong>Qualification:</strong> {doctor.qualification}</p>
                                    <p><strong>Specialization:</strong> {doctor.specialization}</p>
                                    <p><strong>Experience:</strong> {doctor.experience} years</p>
                                    <p><strong>Clinic:</strong> {doctor.clinic}</p>
                                    <p><strong>Location:</strong> {doctor.location}</p>
                                    <p><strong>Contact:</strong> {doctor.contact}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default HomeopathyDoctors;
