import { NavLink } from "react-router-dom";
import { BookOpen, CalendarDays, GraduationCap, House, Lock, LogOut, User } from "lucide-react";
import "../styles/sidebar.css";
import { clearSession } from "../services/api";

const items = [
  ["/dashboard", "Dashboard", House],
  ["/inscripcion", "Inscripción", BookOpen],
  ["/horario", "Horario", CalendarDays],
  ["/kardex", "Kardex", GraduationCap],
  ["/perfil", "Mi perfil", User],
  ["/seguridad", "Seguridad", Lock],
];

export default function Sidebar() {
  return <aside className="sidebar">
    <div className="sidebar-brand"><GraduationCap size={28} /><span>WebSIS Plus</span></div>
    <nav>{items.map(([to, label, Icon]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? "active" : ""}><Icon size={19} />{label}</NavLink>)}</nav>
    <NavLink className="logout-link" to="/" onClick={clearSession}><LogOut size={19} />Cerrar sesión</NavLink>
  </aside>;
}
