import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css"; // ✅ Importa Bootstrap Icons
import "./App.css";

export default function Panel({ user }) {
    const [activeSection, setActiveSection] = useState("inicio");
    const [message, setMessage] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);
    const [loading, setLoading] = useState(false);
    const [movimientos, setMovimientos] = useState([]);
    const [loadingMovs, setLoadingMovs] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const sections = [
        { id: "inicio", label: "Inicio", icon: "bi-house" },
        { id: "deposito", label: "Depósito", icon: "bi-wallet2" },
        { id: "transferencias", label: "Transferencias", icon: "bi-currency-exchange" },
        { id: "movimientos", label: "Movimientos", icon: "bi-graph-up" },
        { id: "pagos", label: "Pagos", icon: "bi-credit-card" },
        { id: "configuracion", label: "Configuración", icon: "bi-gear" },
        { id: "logout", label: "Cerrar sesión", icon: "bi-box-arrow-right" },
    ];

    const handleThemeToggle = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    };

    const handleAction = (action) => {
        setMessage(`✅ ${action} realizada`);
        setTimeout(() => setMessage(""), 2500);
    };

    const handleLogout = () => {
        setLoggingOut(true);
        setMessage("👋 Cerrando sesión...");
        setTimeout(() => {
            localStorage.removeItem("token");
            navigate("/login");
        }, 1500);
    };

    const fetchMovimientos = async () => {
        setLoadingMovs(true);
        const token = localStorage.getItem("token");
        try {
            const res = await fetch("http://127.0.0.1:8080/movimientos", {
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            });

            if (!res.ok) throw new Error("Error al obtener movimientos");

            const data = await res.json();
            console.log(data)
            setMovimientos(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);
            setMessage("⚠️ No se pudieron cargar los movimientos.");
        } finally {
            setLoadingMovs(false);
        }
    };


    const renderSection = () => {
        if (loggingOut) {
            return (
                <div className="logout-screen fade-out">
                    <h2>👋 Cerrando sesión...</h2>
                    <p>Gracias por usar BanCookie.</p>
                </div>
            );
        }

        const cardClass = "section-card animate-card";

        switch (activeSection) {
            case "inicio":
                return (
                    <div className="section-content fade-in">
                        <div className="account-card animate-card"  style={{ border: "3px solid #c9b1fb"}}>
                            <h3>Cuenta bancaria</h3>
                            <p><b>Número de cuenta:</b> {user.num_cuenta}</p>
                            <p><b>Tipo de cuenta:</b> {user.tipo_cuenta}</p>
                            <p><b>Saldo:</b> ${user.saldo ?? "0.00"} MXN</p>
                            <p>Estado: <span className="status">Activo</span></p>
                        </div>

                        <div className="summary-grid">
                            <div className={cardClass}  style={{ border: "2px solid #fff"}}>
                                <h4>Saldo general</h4>
                                <p className="money">${user.saldo ?? "0.00"} MXN</p>
                            </div>
                            <div className={cardClass}  style={{ border: "2px solid #fff"}}>
                                <h4>Cuenta de ahorro</h4>
                                <p className="money">$3,500 MXN</p>
                            </div>
                            <div className={cardClass}  style={{ border: "2px solid #fff"}}>
                                <h4>Cuenta corriente</h4>
                                <p className="money">$6,500 MXN</p>
                            </div>
                        </div>
                    </div>
                );
            case "deposito":
                return (
                    <div className="section-content fade-in">
                        <h2>💰 Realizar Depósito</h2>

                        <form
                            className="deposit-form animate-card"
                            onSubmit={async (e) => {
                                e.preventDefault();
                                const monto = e.target.monto.value;
                                const password = e.target.password.value;
                                const token = localStorage.getItem("token");

                                setMessage("");
                                setLoading(true);

                                try {
                                    const res = await fetch("http://127.0.0.1:8080/deposit", {
                                        method: "POST",
                                        headers: {
                                            "Content-Type": "application/json",
                                            "Authorization": `Bearer ${token}`,
                                        },
                                        body: JSON.stringify({ monto: parseFloat(monto), password }),
                                    });

                                    const data = await res.json();
                                    if (res.ok) {
                                        setMessage(`✅ ${data.message}`);
                                    } else {
                                        setMessage(`⚠️ ${data.message}`);
                                    }
                                } catch (error) {
                                    setMessage("❌ Error al conectar con el servidor.");
                                }

                                setTimeout(() => setMessage(""), 3000);
                                setLoading(false);
                                e.target.reset();
                            }}
                        >
                            <div className="form-group">
                                <label htmlFor="monto">Monto a depositar</label>
                                <div className="input-icon" style={{ border: "2px solid #c9b1fb", borderRadius: "20px"}}>
                                    <i className="bi bi-cash-stack"></i>
                                    <input
                                        type="number"
                                        id="monto"
                                        name="monto"
                                        min="1"
                                        step="0.01"
                                        placeholder="Ejemplo: 500.00"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Contraseña</label>
                                <div className="input-icon" style={{ border: "2px solid #c9b1fb", borderRadius: "20px"}}>
                                    <i className="bi bi-lock-fill"></i>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="Confirma tu contraseña"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className={`btn-primary large-btn ${loading ? "loading" : ""}`}
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="spinner"></div>
                                ) : (
                                    <>
                                        <i className="bi bi-arrow-down-circle-fill"></i> Depositar
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                );



            case "transferencias":
                return (
                    <div className="section-content fade-in">
                        <h2>💸 Transferencia Bancaria</h2>
                        <form
                            className="transfer-form animate-card"
                            onSubmit={async (e) => {
                                e.preventDefault();
                                const token = localStorage.getItem("token");
                                const origen = user.num_cuenta;
                                const destino = e.target.destino.value;
                                const monto = parseFloat(e.target.monto.value);
                                const password = e.target.password.value;

                                setMessage("");
                                setLoading(true);

                                try {
                                    const res = await fetch("http://127.0.0.1:8080/transfer", {
                                        method: "POST",
                                        headers: {
                                            "Content-Type": "application/json",
                                            "Authorization": `Bearer ${token}`,
                                        },
                                            body: JSON.stringify({ origen, cuenta_destino: destino, monto, password })
                                    });

                                    let data;
                                    try {
                                        data = await res.json(); // intentamos parsear JSON
                                    } catch {
                                        const text = await res.text(); // si no es JSON, guardamos como string
                                        data = { message: text };
                                    }

                                    if (res.ok) {
                                        setMessage(`✅ ${data.message || "Transferencia realizada correctamente"}`);
                                    } else {
                                        setMessage(`⚠️ ${data.message || "No se pudo completar la transferencia"}`);
                                    }
                                } catch (error) {
                                    console.log(error);
                                    setMessage("❌ Error al conectar con el servidor.");
                                }


                                setLoading(false);
                                e.target.reset();
                                setTimeout(() => setMessage(""), 4000);
                            }}
                        >
                            {/* Cuenta destino */}
                            <div className="form-group">
                                <label htmlFor="destino">Número de cuenta destino</label>
                                <div className="input-icon" style={{ border: "2px solid #c9b1fb", borderRadius: "20px" }}>
                                    <i className="bi bi-bank"></i>
                                    <input
                                        type="text"
                                        id="destino"
                                        name="destino"
                                        placeholder="Ejemplo: 0123456789"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Monto */}
                            <div className="form-group">
                                <label htmlFor="monto">Monto a transferir</label>
                                <div className="input-icon" style={{ border: "2px solid #c9b1fb", borderRadius: "20px" }}>
                                    <i className="bi bi-cash"></i>
                                    <input
                                        type="number"
                                        id="monto"
                                        name="monto"
                                        min="1"
                                        step="0.01"
                                        placeholder="Ejemplo: 1500.00"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Contraseña */}
                            <div className="form-group">
                                <label htmlFor="password">Contraseña</label>
                                <div className="input-icon" style={{ border: "2px solid #c9b1fb", borderRadius: "20px" }}>
                                    <i className="bi bi-lock-fill"></i>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="Confirma tu contraseña"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className={`btn-primary large-btn ${loading ? "loading" : ""}`}
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="spinner"></div>
                                ) : (
                                    <>
                                        <i className="bi bi-arrow-left-right"></i> Transferir
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Info adicional elegante */}
                        <div className="info-card glass-card mt-4">
                            <h4><i className="bi bi-info-circle"></i> Recomendaciones</h4>
                            <ul style={{ marginLeft: "15px" }}>
                                <li>Verifica el número de cuenta destino antes de enviar.</li>
                                <li>Las transferencias mayores a $10,000 pueden requerir confirmación adicional.</li>
                                <li>Recibirás una notificación por correo cuando se procese la operación.</li>
                            </ul>
                        </div>
                    </div>
                );

            case "movimientos":
                return (
                    <div className="section-content fade-in">
                        <h2><i className="bi bi-graph-up"></i> Movimientos recientes</h2>

                        <button
                            onClick={fetchMovimientos}
                            className="btn-primary mt-3"
                            disabled={loadingMovs}
                            style={{ borderRadius: "15px" }}
                        >
                            {loadingMovs ? (
                                <>
                                    <div className="spinner small"></div> Cargando...
                                </>
                            ) : (
                                <>
                                    <i className="bi bi-arrow-repeat"></i> Actualizar
                                </>
                            )}
                        </button>

                        <div className="movements-container animate-card" style={{ marginTop: "15px" }}>
                            {loadingMovs ? (
                                <p>Cargando movimientos...</p>
                            ) : movimientos.length === 0 ? (
                                <p>No hay movimientos recientes.</p>
                            ) : (
                                <ul className="movements-list">
                                    {movimientos.map((mov, idx) => (
                                        <li key={idx} className={`movement-item ${mov.tipo.toLowerCase()}`}>
                                            <div className="movement-icon">
                                                {mov.tipo === "ingreso" ? (
                                                    <i className="bi bi-arrow-down-circle-fill text-success"></i>
                                                ) : mov.tipo === "transferencia" ? (
                                                    <i className="bi bi-arrow-left-right text-warning"></i>
                                                ) : (
                                                    <i className="bi bi-cash-coin text-info"></i>
                                                )}
                                            </div>
                                            <div className="movement-details">
                                                <p className="movement-type"><b>{mov.tipo}</b></p>
                                                <p className="movement-desc">{mov.descripcion}</p>
                                                <p className="movement-date">{mov.fecha}</p>
                                            </div>
                                            <div
                                                className={`movement-amount ${
                                                    mov.tipo === "ingreso" ? "text-success" : "text-danger"
                                                }`}
                                            >
                                                {mov.tipo === "ingreso" ? "+" : "-"}${mov.monto} MXN
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                );


            case "pagos":
                return (
                    <div className="section-content fade-in">
                        <h2>Pagos</h2>
                        <div className="payment-grid">
                            <button onClick={() => handleAction("Pago de servicios")} className="btn-primary">
                                <i className="bi bi-lightning-charge-fill"></i> Pagar servicios
                            </button>
                            <button onClick={() => handleAction("Pago de tarjeta")} className="btn-secondary">
                                <i className="bi bi-credit-card-2-front-fill"></i> Pagar tarjeta
                            </button>
                        </div>
                    </div>
                );

            case "configuracion":
                return (
                    <div className="section-content fade-in">
                        <h2 className="config-title">⚙️ Configuración de cuenta</h2>

                        <div className="profile-section glass-card animate-card">
                            <img src={user.avatar_url} alt="Avatar" className="profile-avatar-large" />
                            <div className="profile-info">
                                <h3>{user.usuario}</h3>
                                <p style={{ color: "#2b72dc", marginTop: "-10px"}}>{user.email}</p>
                                <button
                                    className="btn-primary"
                                    onClick={() => handleAction("Editar perfil")}
                                >
                                    <i className="bi bi-pencil-fill"></i> Editar perfil
                                </button>
                            </div>
                        </div>

                        <div className="config-options-grid">
                            {/* Seguridad */}
                            <div className="config-card animate-card">
                                <h4><i className="bi bi-shield-lock"></i> Seguridad</h4>
                                <button onClick={() => handleAction("Cambio de contraseña")} className="btn-secondary">
                                    <i className="bi bi-lock-fill"></i> Cambiar contraseña
                                </button>
                                <button onClick={() => handleAction("Activar 2FA")} className="btn-secondary">
                                    <i className="bi bi-shield-check"></i> Activar autenticación 2FA
                                </button>
                            </div>

                            <div className="config-card animate-card">
                                <h4><i className="bi bi-palette"></i> Apariencia</h4>
                                <button onClick={handleThemeToggle} className="btn-secondary">
                                    <i className="bi bi-moon-stars"></i> {theme === "light" ? "Modo oscuro" : "Modo claro"}
                                </button>
                                <button onClick={() => handleAction("Cambiar color principal")} className="btn-secondary">
                                    <i className="bi bi-droplet-half"></i> Color del sistema
                                </button>
                            </div>

                            {/* Cuenta */}
                            <div className="config-card animate-card danger-zone">
                                <h4><i className="bi bi-exclamation-triangle-fill"></i> Zona de riesgo</h4>
                                <button onClick={() => handleAction("Eliminar cuenta")} className="btn-danger">
                                    <i className="bi bi-trash-fill"></i> Eliminar cuenta
                                </button>
                            </div>
                        </div>
                    </div>
                );


            case "logout":
                handleLogout();
                return null;

            default:
                return null;
        }
    };

    return (
        <div className={`bank-panel ${theme}`}>
            <button
                className={`hamburger ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)}></div>}

            <div className={`panel-sidebar ${menuOpen ? "show" : ""}`}>
                <h2 className="sidebar-title">BanCookie</h2>
                {sections.map((sec) => (
                    <button
                        key={sec.id}
                        onClick={() => {
                            setActiveSection(sec.id);
                            setMenuOpen(false);
                            if (sec.id === "logout") handleLogout();
                        }}
                        className={`sidebar-btn ${activeSection === sec.id ? "active" : ""}`}
                    >
                        <i className={`bi ${sec.icon}`}></i> {sec.label}
                    </button>
                ))}
            </div>

            <div className="panel-main">
                <div className="panel-header">
                    <p style={{ fontSize: "1.5rem" }}>
                        Sesión de <b>{user.usuario}</b>
                    </p>
                    <p style={{color: "#27d5ea"}}>{user.email}</p>
                </div>

                <div className="panel-content">
                    {renderSection()}
                    {message && <p className="action-message">{message}</p>}
                </div>
            </div>
        </div>
    );
}