// Registros reales de brigadas (Base 2018-2025) usados para poblar el sistema.
//
// AVISO DE PROTECCIÓN DE DATOS: este archivo NO incluye nombres, teléfonos ni
// correos de coordinadores, brigadistas o vocales. Esas columnas existían en la
// base original pero se excluyeron deliberadamente antes de generar este
// prototipo, porque el proyecto se publica en un repositorio de GitHub y,
// potencialmente, en un sitio web público — publicar ahí los datos de contacto
// de más de 2,000 personas violaría la Ley General de Protección de Datos
// Personales en Posesión de Sujetos Obligados. El formulario de captura sí
// incluye esos campos para brigadas nuevas que tú mismo captures.

import brigadasSeed from './brigadas_seed.json'

export const BRIGADAS_INICIALES = brigadasSeed

export const TOTAL_BRIGADAS_REALES = brigadasSeed.length
