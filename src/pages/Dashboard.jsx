import { useEffect, useState } from "react";
import { BookOpen, CalendarDays, GraduationCap, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { getSession, request } from "../services/api";
import "../App.css";
import "../styles/dashboard.css";

const shortcuts = [["Inscripcion", "Registrar materias del semestre", BookOpen, "/inscripcion"], ["Mi horario", "Consultar clases y aulas", CalendarDays, "/horario"], ["Kardex", "Ver historial academico", GraduationCap, "/kardex"], ["Seguridad", "Actualizar tu contrasena", Lock, "/seguridad"]];
export default function Dashboard() {
  const navigate = useNavigate(); const session = getSession(); const [count, setCount] = useState(0);
  useEffect(() => { if (session?.studentId) request(`/students/${session.studentId}/enrollments`).then(data => setCount(data.filter(x => x.estado === "Activa").length)).catch(() => setCount(0)); }, [session?.studentId]);
  return <div className="app-layout"><Sidebar /><main className="page-content"><Navbar title={`Bienvenido${session?.name ? `, ${session.name}` : ""}`} /><section className="welcome-card"><div><p className="eyebrow">GESTION 2026</p><h2>Tu espacio academico</h2><p>Consulta tu informacion y realiza tus tramites de forma rapida.</p></div><div className="enrollment-count"><strong>{count}</strong><span>materias inscritas</span></div></section><section className="cards">{shortcuts.map(([title, text, Icon, to]) => <button className="card" key={to} onClick={() => navigate(to)}><Icon size={34}/><h2>{title}</h2><p>{text}</p><span>Ir a la seccion -&gt;</span></button>)}</section></main></div>;
}
