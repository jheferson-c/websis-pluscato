import { Bell, LogOut, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { clearSession, getSession } from "../services/api";
import "../styles/navbar.css";

export default function Navbar({ title = "Dashboard" }) {
  const navigate = useNavigate();
  const session = getSession();
  const fecha = new Date().toLocaleDateString("es-BO", { day: "2-digit", month: "long", year: "numeric" });
  return <header className="navbar">
    <div><h1>{title}</h1><span>Gestión Académica 2026</span></div>
    <div className="navbar-right"><Bell className="icon" aria-label="Notificaciones" /><div className="usuario"><UserCircle size={38} /><div><strong>{session?.name || session?.username || "Usuario"}</strong><p>{fecha}</p></div></div><button className="exit-button" onClick={() => { clearSession(); navigate("/"); }}><LogOut size={17} />Salir</button></div>
  </header>;
}
