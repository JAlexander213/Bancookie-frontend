import React, { useEffect, useState } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";

function Register() {
    const [usuario, setUsuario] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [tipoCuenta, setTipoCuenta] = useState("ahorros");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) navigate("/dashboard");
    }, [navigate]);

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await fetch("http://127.0.0.1:8080/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    usuario,
                    email,
                    password,
                    tipo_cuenta: tipoCuenta,
                }),
            });
            const data = await res.json();
            setMessage(data.message);

            if (res.ok) {
                setTimeout(() => navigate("/login"), 1000);
            }
        } catch (error) {
            setMessage("Error al conectar con el servidor");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-container fade-in">
                <div className="login-illustration">
                    <h1>BanCookie</h1>
                    <p>Tu banco digital con sabor a confianza 🍪</p>
                </div>

                <div className="login-card">
                    <h2>Crear una cuenta</h2>
                    <p className="subtitle">Únete a BanCookie y gestiona tus finanzas fácilmente</p>

                    <form onSubmit={handleRegister}>
                        <input
                            type="text"
                            placeholder="Nombre de usuario"
                            value={usuario}
                            onChange={(e) => setUsuario(e.target.value)}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <select
                            value={tipoCuenta}
                            onChange={(e) => setTipoCuenta(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "12px 14px",
                                border: "2px solid #e0e0e0",
                                borderRadius: "12px",
                                backgroundColor: "#fff",
                                fontSize: "15px",
                                color: "#333",
                                outline: "none",
                                marginBottom: "16px",
                                transition: "all 0.25s ease",
                                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                                cursor: "pointer",
                                appearance: "none",
                                backgroundImage:
                                    "linear-gradient(45deg, transparent 50%, #4a90e2 50%), linear-gradient(135deg, #4a90e2 50%, transparent 50%)",
                                backgroundPosition: "calc(100% - 20px) calc(1em + 2px), calc(100% - 15px) calc(1em + 2px)",
                                backgroundSize: "5px 5px, 5px 5px",
                                backgroundRepeat: "no-repeat",
                            }}
                            onFocus={(e) => (e.target.style.borderColor = "#4a90e2")}
                            onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                        >
                            <option value="ahorros">Cuenta de ahorros</option>
                            <option value="corriente">Cuenta corriente</option>
                        </select>


                        <button type="submit" className="btn-primary full-btn" disabled={loading}>
                            {loading ? (
                                <div className="spinner"></div>
                            ) : (
                                "Registrarse"
                            )}
                        </button>
                    </form>

                    {message && <p className="register-message">{message}</p>}

                    <p className="login-link">
                        ¿Ya tienes cuenta? <a href="/login">Inicia sesión</a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;
