import dotenv from "dotenv";
import pg from "pg";
/* global process */

dotenv.config({ override: true });
const pool = new pg.Pool({ host: process.env.DB_HOST, port: Number(process.env.DB_PORT), database: process.env.DB_NAME, user: process.env.DB_USER, password: process.env.DB_PASSWORD });
const client = await pool.connect();
const students = [
  ["20260001", "Ana", "Flores", "ana.flores@demo.edu.bo"], ["20260002", "Bruno", "Rojas", "bruno.rojas@demo.edu.bo"], ["20260003", "Carla", "Mendez", "carla.mendez@demo.edu.bo"], ["20260004", "Diego", "Quispe", "diego.quispe@demo.edu.bo"], ["20260005", "Elena", "Vargas", "elena.vargas@demo.edu.bo"], ["20260006", "Fabian", "Torrez", "fabian.torrez@demo.edu.bo"], ["20260007", "Gabriela", "Lima", "gabriela.lima@demo.edu.bo"], ["20260008", "Hugo", "Castro", "hugo.castro@demo.edu.bo"], ["20260009", "Ines", "Soria", "ines.soria@demo.edu.bo"], ["20260010", "Julio", "Paredes", "julio.paredes@demo.edu.bo"],
];
const teachers = [["DOC001", "Maria", "Aparicio", "Bases de datos"], ["DOC002", "Diego", "Fernandez", "Desarrollo web"], ["DOC003", "Willy", "Vargas", "Inteligencia artificial"], ["DOC004", "Samuel", "Rojas", "Ingenieria de software"], ["DOC005", "Laura", "Molina", "Matematica"], ["DOC006", "Carlos", "Nina", "Redes"], ["DOC007", "Patricia", "Lopez", "Sistemas operativos"], ["DOC008", "Rene", "Gomez", "Programacion"], ["DOC009", "Sofia", "Rivera", "Seguridad"], ["DOC010", "Marco", "Salazar", "Analisis de sistemas"]];
const subjects = [["SIS101", "Programacion I", 5], ["SIS102", "Base de Datos I", 5], ["SIS103", "Programacion Web", 4], ["SIS104", "Ingenieria de Software", 4], ["SIS105", "Inteligencia Artificial", 4], ["SIS106", "Sistemas Operativos", 5], ["SIS107", "Redes de Computadoras", 4], ["SIS108", "Matematica Discreta", 4], ["SIS109", "Seguridad Informatica", 4], ["SIS110", "Analisis de Sistemas", 4]];
try {
  await client.query("BEGIN");
  await client.query("INSERT INTO carrera (nombre, facultad, estado) SELECT 'Ingenieria de Sistemas', 'Facultad de Tecnologia', 'Activo' WHERE NOT EXISTS (SELECT 1 FROM carrera WHERE nombre = 'Ingenieria de Sistemas')");
  const careerId = (await client.query("SELECT id_carrera FROM carrera WHERE nombre = 'Ingenieria de Sistemas' LIMIT 1")).rows[0].id_carrera;
  await client.query("INSERT INTO periodo (nombre_periodo, fecha_inicio, fecha_fin, estado) SELECT '2/2026', '2026-07-01', '2026-12-15', 'Abierto' WHERE NOT EXISTS (SELECT 1 FROM periodo WHERE nombre_periodo = '2/2026')");
  const periodId = (await client.query("SELECT id_periodo FROM periodo WHERE nombre_periodo = '2/2026'")).rows[0].id_periodo;
  await client.query("INSERT INTO gestion (anio, periodo, fecha_inicio, fecha_fin, estado) SELECT 2026, '2', '2026-07-01', '2026-12-15', 'Activo' WHERE NOT EXISTS (SELECT 1 FROM gestion WHERE anio = 2026 AND periodo = '2')");
  const gestionId = (await client.query("SELECT id_gestion FROM gestion WHERE anio = 2026 AND periodo = '2' LIMIT 1")).rows[0].id_gestion;
  for (let i = 1; i <= 10; i++) await client.query("INSERT INTO aula (nombre, bloque, capacidad, estado) SELECT $1::varchar, 'A', 40, 'Disponible' WHERE NOT EXISTS (SELECT 1 FROM aula WHERE nombre = $1::varchar)", [`Aula ${100 + i}`]);
  for (const [code, first, last, specialty] of teachers) await client.query("INSERT INTO docente (codigo_docente, nombres, apellidos, email, especialidad, estado) SELECT $1::varchar, $2, $3, $4, $5, 'Activo' WHERE NOT EXISTS (SELECT 1 FROM docente WHERE codigo_docente = $1::varchar)", [code, first, last, `${code.toLowerCase()}@demo.edu.bo`, specialty]);
  for (const [code, name, credits] of subjects) await client.query("INSERT INTO materia (codigo_materia, nombre_materia, creditos, descripcion, estado, nivel, id_carrera) SELECT $1::varchar, $2, $3, 'Materia de demostracion', 'Activo', '1', $4 WHERE NOT EXISTS (SELECT 1 FROM materia WHERE codigo_materia = $1::varchar)", [code, name, credits, careerId]);
  for (const [sis, first, last, email] of students) {
    await client.query("INSERT INTO estudiante (codigo_sis, nombres, apellidos, email, telefono, estado, semestre_actual, id_carrera, ci) SELECT $1::varchar, $2, $3, $4, '70000000', 'Habilitado', 3, $5, $6 WHERE NOT EXISTS (SELECT 1 FROM estudiante WHERE codigo_sis = $1::varchar)", [sis, first, last, email, careerId, `CI${sis}`]);
    const id = (await client.query("SELECT id_estudiante FROM estudiante WHERE codigo_sis = $1", [sis])).rows[0].id_estudiante;
    await client.query("INSERT INTO usuario (usuario, contrasena, rol, estado, id_estudiante, fecha_cambio, intentos) SELECT $1::varchar, 'Demo2026!', 'Estudiante', 'Activo', $2, CURRENT_TIMESTAMP, 0 WHERE NOT EXISTS (SELECT 1 FROM usuario WHERE usuario = $1::varchar)", [`estudiante${sis.slice(-2)}`, id]);
  }
  for (let i = 0; i < 10; i++) {
    const materialId = (await client.query("SELECT id_materia FROM materia WHERE codigo_materia = $1", [subjects[i][0]])).rows[0].id_materia;
    const teacherId = (await client.query("SELECT id_docente FROM docente WHERE codigo_docente = $1", [teachers[i][0]])).rows[0].id_docente;
    const roomId = (await client.query("SELECT id_aula FROM aula WHERE nombre = $1", [`Aula ${101 + i}`])).rows[0].id_aula;
    const group = await client.query("SELECT id_grupo FROM grupo WHERE id_materia = $1 AND id_periodo = $2 LIMIT 1", [materialId, periodId]);
    let groupId = group.rows[0]?.id_grupo;
    if (!groupId) groupId = (await client.query("INSERT INTO grupo (id_materia, id_docente, id_periodo, numero_grupo, paralelo, turno, cupo_maximo, cupo_actual, estado, fecha_apertura, fecha_cierre, id_aula, id_gestion) VALUES ($1,$2,$3,$4,'A','Noche',40,0,'Abierto','2026-07-01','2026-12-15',$5,$6) RETURNING id_grupo", [materialId, teacherId, periodId, String(i + 1), roomId, gestionId])).rows[0].id_grupo;
    await client.query("INSERT INTO horario (id_grupo, dia, hora_inicio, hora_fin, aula, id_aula) SELECT $1, $2, '18:30', '20:00', $3, $4 WHERE NOT EXISTS (SELECT 1 FROM horario WHERE id_grupo = $1)", [groupId, ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"][i % 5], `Aula ${101 + i}`, roomId]);
    const enrolledStudent = (await client.query("SELECT id_estudiante FROM estudiante WHERE codigo_sis = $1", [students[i][0]])).rows[0].id_estudiante;
    const exists = await client.query("SELECT 1 FROM inscripcion WHERE id_estudiante = $1 AND id_grupo = $2", [enrolledStudent, groupId]);
    if (!exists.rowCount) { await client.query("INSERT INTO inscripcion (id_estudiante, id_grupo, estado, observacion) VALUES ($1, $2, 'Activa', 'Inscripcion de demostracion')", [enrolledStudent, groupId]); await client.query("UPDATE grupo SET cupo_actual = cupo_actual + 1 WHERE id_grupo = $1", [groupId]); }
  }
  await client.query("COMMIT");
  console.log(JSON.stringify({ ok: true, students: 10, teachers: 10, subjects: 10, groups: 10, login: "estudiante01" }));
} catch (error) { await client.query("ROLLBACK"); throw error; } finally { client.release(); await pool.end(); }
