import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) navigate("/dashboard");
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        try {
            const res = await fetch("http://127.0.0.1:8080/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            setMessage(data.message);

            if (res.ok) {
                localStorage.setItem("token", data.token);
                setTimeout(() => navigate("/dashboard"), 300);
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
                    <h2>Bienvenido de nuevo</h2>
                    <p className="subtitle">Inicia sesión en tu cuenta</p>

                    <form onSubmit={handleLogin}>
                        <input
                            type="email"
                            placeholder="Correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={loading}
                        />
                        <input
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={loading}
                        />

                        <button
                            type="submit"
                            className={`btn-primary full-btn ${loading ? "loading" : ""}`}
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="spinner"></div>
                            ) : (
                                "Entrar"
                            )}
                        </button>
                    </form>

                    {message && <p className="register-message">{message}</p>}

                    <p className="login-link">
                        ¿No tienes una cuenta? <a href="/register">Regístrate</a>
                    </p>
                    <p className="login-link" style={{ margin: "0px"}}>
                        Ir al <a href="/">Inicio</a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;
