import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import pg from "pg";
import path from "node:path";
import { fileURLToPath } from "node:url";
/* global process */

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(serverDirectory, "../.env"), override: true });

const { Pool } = pg;
const pool = new Pool({ host: process.env.DB_HOST, port: Number(process.env.DB_PORT || 5432), database: process.env.DB_NAME, user: process.env.DB_USER, password: process.env.DB_PASSWORD });
const app = express();
app.use(cors());
app.use(express.json());
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
const studentId = (value) => { const id = Number(value); if (!Number.isInteger(id) || id < 1) throw Object.assign(new Error("Estudiante inválido."), { status: 400 }); return id; };

app.get("/api/health", asyncRoute(async (_req, res) => { await pool.query("SELECT 1"); res.json({ ok: true }); }));

app.post("/api/auth/login", asyncRoute(async (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password) return res.status(400).json({ message: "Ingresa usuario y contraseña." });
  const result = await pool.query(`SELECT u.id_usuario, u.usuario, u.rol, u.id_estudiante, e.codigo_sis, e.nombres, e.apellidos, e.estado AS estado_estudiante FROM usuario u LEFT JOIN estudiante e ON e.id_estudiante = u.id_estudiante WHERE u.usuario = $1 AND u.contrasena = $2 AND u.estado = 'Activo'`, [usuario.trim(), password]);
  const account = result.rows[0];
  if (!account || account.estado_estudiante === "Bloqueado") return res.status(401).json({ message: "Credenciales inválidas o usuario no habilitado." });
  await pool.query("UPDATE usuario SET ultimo_inicio = CURRENT_TIMESTAMP, intentos = 0 WHERE id_usuario = $1", [account.id_usuario]);
  res.json({ user: { id: account.id_usuario, username: account.usuario, role: account.rol, studentId: account.id_estudiante, name: [account.nombres, account.apellidos].filter(Boolean).join(" "), sisCode: account.codigo_sis } });
}));

app.get("/api/students/:id", asyncRoute(async (req, res) => {
  const result = await pool.query("SELECT id_estudiante, codigo_sis, nombres, apellidos, email, telefono, semestre_actual, ci, fecha_nacimiento, genero, direccion, id_carrera FROM estudiante WHERE id_estudiante = $1", [studentId(req.params.id)]);
  if (!result.rowCount) return res.status(404).json({ message: "Estudiante no encontrado." }); res.json(result.rows[0]);
}));
app.put("/api/students/:id", asyncRoute(async (req, res) => {
  const { email, telefono, direccion } = req.body;
  const result = await pool.query("UPDATE estudiante SET email = $1, telefono = $2, direccion = $3 WHERE id_estudiante = $4 RETURNING id_estudiante, email, telefono, direccion", [email || null, telefono || null, direccion || null, studentId(req.params.id)]);
  if (!result.rowCount) return res.status(404).json({ message: "Estudiante no encontrado." }); res.json(result.rows[0]);
}));

app.get("/api/offerings", asyncRoute(async (_req, res) => {
  const result = await pool.query(`SELECT g.id_grupo, g.id_docente, m.codigo_materia, m.nombre_materia, m.creditos, g.numero_grupo, g.paralelo, g.turno, g.cupo_maximo, g.cupo_actual, p.nombre_periodo, ge.anio, ge.periodo AS gestion_periodo FROM grupo g JOIN materia m ON m.id_materia = g.id_materia LEFT JOIN periodo p ON p.id_periodo = g.id_periodo LEFT JOIN gestion ge ON ge.id_gestion = g.id_gestion WHERE g.estado = 'Abierto' AND m.estado = 'Activo' ORDER BY m.nombre_materia, g.numero_grupo`);
  res.json(result.rows);
}));

app.get("/api/students/:id/enrollments", asyncRoute(async (req, res) => {
  const result = await pool.query("SELECT i.id_inscripcion, i.estado, i.fecha_inscripcion, i.nota_final, i.observacion, g.id_grupo, g.numero_grupo, g.paralelo, m.codigo_materia, m.nombre_materia, m.creditos FROM inscripcion i JOIN grupo g ON g.id_grupo = i.id_grupo JOIN materia m ON m.id_materia = g.id_materia WHERE i.id_estudiante = $1 ORDER BY i.fecha_inscripcion DESC", [studentId(req.params.id)]);
  res.json(result.rows);
}));
app.post("/api/students/:id/enrollments", asyncRoute(async (req, res) => {
  const id = studentId(req.params.id); const groupId = Number(req.body.groupId); if (!Number.isInteger(groupId)) return res.status(400).json({ message: "Grupo inválido." });
  const client = await pool.connect();
  try { await client.query("BEGIN"); const group = await client.query("SELECT cupo_maximo, cupo_actual, estado FROM grupo WHERE id_grupo = $1 FOR UPDATE", [groupId]);
    if (!group.rowCount || group.rows[0].estado !== "Abierto") throw Object.assign(new Error("El grupo no está disponible."), { status: 409 });
    if (group.rows[0].cupo_actual >= group.rows[0].cupo_maximo) throw Object.assign(new Error("No quedan cupos disponibles."), { status: 409 });
    if ((await client.query("SELECT 1 FROM inscripcion WHERE id_estudiante = $1 AND id_grupo = $2 AND estado = 'Activa'", [id, groupId])).rowCount) throw Object.assign(new Error("Ya estás inscrito en este grupo."), { status: 409 });
    const enrollment = await client.query("INSERT INTO inscripcion (id_estudiante, id_grupo, estado) VALUES ($1, $2, 'Activa') RETURNING *", [id, groupId]); await client.query("UPDATE grupo SET cupo_actual = cupo_actual + 1 WHERE id_grupo = $1", [groupId]); await client.query("COMMIT"); res.status(201).json(enrollment.rows[0]);
  } catch (error) { await client.query("ROLLBACK"); throw error; } finally { client.release(); }
}));

app.get("/api/students/:id/schedule", asyncRoute(async (req, res) => { const result = await pool.query("SELECT h.dia, h.hora_inicio, h.hora_fin, COALESCE(h.aula, 'Sin aula') AS aula, m.nombre_materia, g.numero_grupo, g.paralelo FROM inscripcion i JOIN grupo g ON g.id_grupo = i.id_grupo JOIN materia m ON m.id_materia = g.id_materia JOIN horario h ON h.id_grupo = g.id_grupo WHERE i.id_estudiante = $1 AND i.estado = 'Activa' ORDER BY h.hora_inicio", [studentId(req.params.id)]); res.json(result.rows); }));
app.put("/api/auth/password", asyncRoute(async (req, res) => { const { userId, currentPassword, newPassword } = req.body; if (!userId || !currentPassword || !newPassword || newPassword.length < 8) return res.status(400).json({ message: "Completa los campos; la nueva contraseña debe tener al menos 8 caracteres." }); const result = await pool.query("UPDATE usuario SET contrasena = $1, fecha_cambio = CURRENT_TIMESTAMP WHERE id_usuario = $2 AND contrasena = $3", [newPassword, userId, currentPassword]); if (!result.rowCount) return res.status(401).json({ message: "La contraseña actual no es correcta." }); res.json({ message: "Contraseña actualizada correctamente." }); }));
app.use((error, _req, res) => { console.error(error); res.status(error.status || 500).json({ message: error.message || "Ocurrió un error inesperado." }); });
app.listen(Number(process.env.API_PORT || 3001), () => console.log(`API disponible en http://localhost:${process.env.API_PORT || 3001}`));
