import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BankPanel from "./Panel";
import "./App.css";

export default function Dashboard() {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        // ✅ Llamar al backend para obtener los datos reales del usuario
        const fetchUserData = async () => {
            try {
                const res = await fetch("http://127.0.0.1:8080/data", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!res.ok) {
                    // Token inválido o usuario no encontrado
                    localStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                const data = await res.json();
                setUserData(data);
            } catch (err) {
                console.error("Error obteniendo datos del usuario:", err);
                localStorage.removeItem("token");
                navigate("/login");
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, [navigate]);

    if (loading)
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <h2 className="loading-text">
                    Cargando<span className="dot">.</span>
                    <span className="dot">.</span>
                    <span className="dot">.</span>
                </h2>
            </div>
        );

    return (
        <div className="dashboard full-page">
            {userData && <BankPanel user={userData} />}
        </div>
    );
}
