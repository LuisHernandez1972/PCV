import { regionDeMunicipio } from './geoVeracruz.js'
import { GRUPOS_DEMOGRAFICOS, CATEGORIAS_RIESGO } from './catalogos.js'

// Convierte lo que arma el wizard de captura al mismo formato que usan los
// registros reales importados (BRIGADAS_INICIALES), para que Consulta y
// Reportes puedan tratar ambas fuentes de forma idéntica.
export function normalizaCaptura(datos, idExistente) {
  const demografia = {}
  GRUPOS_DEMOGRAFICOS.forEach((g) => {
    const m = Number(datos.demografia?.[g.clave]?.mujeres) || 0
    const h = Number(datos.demografia?.[g.clave]?.hombres) || 0
    demografia[g.clave] = { total: m + h, mujeres: m, hombres: h }
  })

  const riesgos = {}
  CATEGORIAS_RIESGO.forEach((c) => {
    riesgos[c.clave] = Object.values(datos.riesgos?.[c.clave] || {}).some(Boolean)
  })

  return {
    id: idExistente || `CAP-${Date.now()}`,
    origen: 'captura',
    municipio: datos.municipio,
    localidad: datos.localidad,
    colonia: datos.colonia || null,
    ambito: datos.ambito,
    prioritario: datos.prioritario,
    lat: datos.lat ? Number(datos.lat) : null,
    lon: datos.lon ? Number(datos.lon) : null,
    region: regionDeMunicipio(datos.municipio),
    anioRegistro: Number(datos.anioRegistro) || new Date().getFullYear(),
    tipoBrigada: datos.tipoBrigada,
    formaParteMulticomunitaria: !!datos.formaParteMulticomunitaria,
    fechaConformacion: datos.fechaConformacion || null,
    forestales: !!datos.forestales,
    activa: !!datos.activa,
    planEmergencia: !!datos.planEmergencia,
    planEvacuacion: !!datos.planEvacuacion,
    capacitacion: !!datos.capacitacion,
    integrantesMujeres: Number(datos.integrantesMujeres) || 0,
    integrantesHombres: Number(datos.integrantesHombres) || 0,
    integrantesTotal: (Number(datos.integrantesMujeres) || 0) + (Number(datos.integrantesHombres) || 0),
    demografia,
    riesgos,
    riesgosDetalle: datos.riesgos,
    infraestructura: datos.infraestructura,
    recursosHumanos: datos.recursosHumanos,
    equipamiento: datos.equipamiento,
    coordinador: datos.coordinador,
    brigadistas: datos.brigadistas,
    vocales: datos.vocales,
    observaciones: datos.observaciones || null,
  }
}
