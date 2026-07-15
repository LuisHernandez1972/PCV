// Catálogo geográfico real de Veracruz, extraído del catálogo ITER 2020 (INEGI)
// entregado por la Secretaría de Protección Civil. 21 regiones SPC, 212 municipios,
// y las localidades registradas dentro de cada municipio.

import regionesRaw from './regiones.json'
import municipiosRaw from './municipios.json'
import localidadesRaw from './localidades.json'

export const REGIONES = regionesRaw // [{ clave, nombre }]
export const MUNICIPIOS = municipiosRaw // [{ nombre, claveRegion, region }]

// Índice municipio -> localidades, construido una sola vez.
const localidadesPorMunicipio = new Map()
for (const loc of localidadesRaw) {
  if (!localidadesPorMunicipio.has(loc.mun)) localidadesPorMunicipio.set(loc.mun, [])
  localidadesPorMunicipio.get(loc.mun).push(loc)
}

const municipioPorNombre = new Map(MUNICIPIOS.map((m) => [normaliza(m.nombre), m]))

export function normaliza(txt) {
  return (txt || '')
    .toString()
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export function municipiosDeRegion(nombreRegion) {
  if (!nombreRegion) return MUNICIPIOS
  return MUNICIPIOS.filter((m) => m.region === nombreRegion)
}

export function localidadesDeMunicipio(nombreMunicipio) {
  if (!nombreMunicipio) return []
  return localidadesPorMunicipio.get(nombreMunicipio) || []
}

export function regionDeMunicipio(nombreMunicipio) {
  const m = municipioPorNombre.get(normaliza(nombreMunicipio))
  return m ? m.region : null
}

// Búsqueda de localidades por texto (para el combobox con autocompletado del wizard
// y de la página de consulta) — opcionalmente acotada a un municipio.
export function buscaLocalidades(texto, nombreMunicipio, limite = 30) {
  const q = normaliza(texto)
  const universo = nombreMunicipio ? localidadesDeMunicipio(nombreMunicipio) : localidadesRaw
  if (!q) return universo.slice(0, limite)
  const out = []
  for (const loc of universo) {
    if (normaliza(loc.loc).includes(q)) {
      out.push(loc)
      if (out.length >= limite) break
    }
  }
  return out
}

export function buscaMunicipios(texto, limite = 30) {
  const q = normaliza(texto)
  if (!q) return MUNICIPIOS.slice(0, limite)
  return MUNICIPIOS.filter((m) => normaliza(m.nombre).includes(q)).slice(0, limite)
}

export const TOTAL_LOCALIDADES = localidadesRaw.length
