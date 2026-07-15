// Usuarios de demostración. En producción esto debe vivir en un backend con
// autenticación real (ver README.md) — aquí solo sirve para probar los 3 roles.
export const USUARIOS_DEMO = [
  { username: 'capturista1', password: 'Captura#2026', rol: 'capturista', nombre: 'Capturista de campo' },
  { username: 'admin1', password: 'Admin#2026', rol: 'administrador', nombre: 'Administrador regional' },
  { username: 'senior1', password: 'Senior#2026', rol: 'senior', nombre: 'Administrador senior' },
]

export const ROLES = {
  capturista: { nombre: 'Capturista', paginas: ['captura', 'consulta', 'multicomunitarias'] },
  administrador: { nombre: 'Administrador', paginas: ['consulta', 'multicomunitarias', 'reportes'] },
  senior: { nombre: 'Administrador Senior', paginas: ['captura', 'consulta', 'multicomunitarias', 'reportes', 'usuarios'] },
}
