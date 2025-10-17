import './App.css';
import {BrowserRouter as Router, Routes, Route, Link, useNavigate} from 'react-router-dom';
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import { motion } from 'framer-motion';
import { FaRegCreditCard, FaMobileAlt, FaLock, FaChartLine } from 'react-icons/fa';
import {useEffect} from "react";
import NotFound from "./NotFound";

function Home() {
    const navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) navigate("/dashboard");
    }, [navigate]);

    return (
        <div>
            {/* Navbar */}
            <header className="navbar">
                <div className="logo">BanCookie</div>
                <nav>
                    <Link to="/">Inicio</Link>
                    <a href="#features">Servicios</a>
                    <a href="#about">Nosotros</a>
                    <Link to="/login">
                        <button className="btn-primary">Iniciar sesión</button>
                    </Link>
                </nav>
            </header>

            {/* Hero */}
            <section className="hero">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>Tu banco confiable, moderno y seguro</h1>
                    <p>Maneja tus finanzas desde cualquier lugar con total confianza y control.</p>
                    <div className="hero-buttons">
                        <Link to="/register">
                            <button className="btn-primary">Abrir cuenta</button>
                        </Link>
                        <Link to="#about">
                            <button className="btn-secondary">Más información</button>
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Servicios */}
            <section id="features" className="features">
                <h2>Nuestros servicios</h2>
                <div className="cards">
                    <motion.div className="card" whileHover={{ scale: 1.05 }}>
                        <FaRegCreditCard className="icon" />
                        <h3>Tarjetas inteligentes</h3>
                        <p>Gestiona tus tarjetas y gastos en tiempo real con seguridad total.</p>
                    </motion.div>

                    <motion.div className="card" whileHover={{ scale: 1.05 }}>
                        <FaMobileAlt className="icon" />
                        <h3>App móvil</h3>
                        <p>Consulta tus movimientos y realiza transferencias al instante.</p>
                    </motion.div>

                    <motion.div className="card" whileHover={{ scale: 1.05 }}>
                        <FaLock className="icon" />
                        <h3>Seguridad avanzada</h3>
                        <p>Tus datos y tu dinero están protegidos con encriptación de nivel bancario.</p>
                    </motion.div>

                    <motion.div className="card" whileHover={{ scale: 1.05 }}>
                        <FaChartLine className="icon" />
                        <h3>Control financiero</h3>
                        <p>Visualiza tus gastos e ingresos con reportes inteligentes.</p>
                    </motion.div>
                </div>
            </section>

            {/* Sobre Nosotros */}
            <section id="about" className="features" style={{ backgroundColor: "#f5f6fa" }}>
                <h2>Sobre nosotros</h2>
                <motion.div
                    className="cards"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="card">
                        <h3>Nuestra misión</h3>
                        <p>Brindar soluciones financieras simples, seguras y modernas para todos nuestros clientes.</p>
                    </div>
                    <div className="card">
                        <h3>Visión</h3>
                        <p>Ser el banco digital más confiable de Latinoamérica, con innovación y cercanía al cliente.</p>
                    </div>
                    <div className="card">
                        <h3>Valores</h3>
                        <p>Confianza, transparencia, innovación y servicio excepcional.</p>
                    </div>
                </motion.div>
            </section>

            {/* Términos y Condiciones */}
            <section id="terms" className="features">
                <h2>Términos y condiciones</h2>
                <motion.div
                    className="cards"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="card" style={{ textAlign: "justify", padding: "20px" }}>
                        <p>
                            Al utilizar BanCookie, aceptas nuestros términos y condiciones, incluyendo el manejo responsable de tu cuenta, protección de datos personales, y cumplimiento de las políticas internas.
                            Nos reservamos el derecho de actualizar estos términos según sea necesario, notificando cualquier cambio importante.
                        </p>
                        <p>
                            Es responsabilidad del usuario revisar periódicamente los términos y condiciones. El uso continuado de nuestros servicios implica la aceptación de dichos términos.
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <p>© 2025 BanCookie. Todos los derechos reservados.</p>
            </footer>
        </div>
    );
}

function App() {
    return (
        <Router>


            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}

export default App;