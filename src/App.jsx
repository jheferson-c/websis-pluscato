import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inscripcion from "./pages/Inscripcion";
import Horario from "./pages/Horario";
import Kardex from "./pages/Kardex";
import Perfil from "./pages/Perfil";
import Seguridad from "./pages/Seguridad";
export default function App() { return <BrowserRouter><Routes><Route path="/" element={<Login />} /><Route path="/dashboard" element={<Dashboard />} /><Route path="/inscripcion" element={<Inscripcion />} /><Route path="/horario" element={<Horario />} /><Route path="/kardex" element={<Kardex />} /><Route path="/perfil" element={<Perfil />} /><Route path="/seguridad" element={<Seguridad />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></BrowserRouter>; }
