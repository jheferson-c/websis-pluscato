import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Lock, User } from "lucide-react";
import { request } from "../services/api";
import "../styles/Login.css";
export default function Login() {
 const navigate = useNavigate(); const [codigo, setCodigo] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
 async function ingresar(e) { e.preventDefault(); if (!codigo.trim() || !password) return setError("Ingresa tu usuario y contraseña."); setError(""); try { const data = await request("/auth/login", { method: "POST", body: JSON.stringify({ usuario: codigo, password }) }); localStorage.setItem("websisSession", JSON.stringify(data.user)); navigate("/dashboard"); } catch (err) { setError(err.message); } }
 return <main className="login-container"><form className="login-card" onSubmit={ingresar}><div className="logo"><GraduationCap size={54}/></div><h1>WebSIS Plus</h1><p>Sistema de Inscripciones Académicas</p><label className="input-box"><User size={19}/><input autoFocus value={codigo} onChange={e => setCodigo(e.target.value)} placeholder="Usuario" /></label><label className="input-box"><Lock size={19}/><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Contraseña" /></label>{error && <p className="form-error">{error}</p>}<button type="submit">Ingresar</button><button type="button" className="link-button">¿Olvidaste tu contraseña?</button></form></main>;
}
