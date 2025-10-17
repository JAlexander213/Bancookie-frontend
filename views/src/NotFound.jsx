import React from "react";
import { Link } from "react-router-dom";
import "./App.css"; // por si quieres mantener estilos globales

export default function NotFound() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                backgroundColor: "#f9f9f9",
                color: "#333",
                padding: "20px",
            }}
        >
            <img
                src="https://cdn-icons-png.flaticon.com/512/7486/7486764.png"
                alt="404 Not Found"
                style={{
                    width: "180px",
                    marginBottom: "20px",
                    opacity: "0.8",
                }}
            />
            <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>Página no encontrada</h1>
            <p style={{ marginBottom: "20px", fontSize: "1.1rem" }}>
                Parece que te perdiste... 🍪
            </p>
            <Link to="/" style={{
                backgroundColor: "#4a90e2",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: "8px",
                textDecoration: "none",
                transition: "background 0.3s",
            }}
                  onMouseOver={(e) => e.target.style.backgroundColor = "#357ac8"}
                  onMouseOut={(e) => e.target.style.backgroundColor = "#4a90e2"}>
                Volver al inicio
            </Link>
        </div>
    );
}
