// Catálogos reales tomados de la estructura de campos del formato BCPC
// (hoja "Base 2018-2025", columnas de diagnóstico de riesgo, infraestructura,
// recursos humanos y equipamiento). Se usan tanto en el wizard de captura
// como en la página de reportes para mostrar etiquetas consistentes.

export const CATEGORIAS_RIESGO = [
  {
    clave: 'geologico',
    nombre: 'Geológico',
    color: '#8a5a3c',
    fenomenos: [
      'Erupción volcánica', 'Sismo', 'Deslaves', 'Caída de rocas', 'Flujos de lodo',
      'Hundimientos', 'Grietas o fracturas', 'Erosión (pérdida de suelo)', 'Socavamiento', 'Otro',
    ],
  },
  {
    clave: 'hidrometeorologico',
    nombre: 'Hidrometeorológico',
    color: '#1d6ea8',
    fenomenos: [
      'Ciclones tropicales (huracanes)', 'Heladas', 'Marejadas', 'Granizada', 'Vientos fuertes',
      'Lluvias extremas', 'Tormentas eléctricas', 'Sequía', 'Inundación', 'Otro',
    ],
  },
  {
    clave: 'quimicoTecnologico',
    nombre: 'Químico-Tecnológico',
    color: '#b5461f',
    fenomenos: [
      'Incendios', 'Incendios forestales', 'Fugas de gas', 'Radiaciones nucleares',
      'Derrames de petróleo', 'Fugas de sustancias tóxicas (gases)', 'Derrame de sustancias químicas',
      'Explosiones', 'Venta de gasolina, pirotecnia', 'Otro',
    ],
  },
  {
    clave: 'sanitarioEcologico',
    nombre: 'Sanitario-Ecológico',
    color: '#3b7d4f',
    fenomenos: [
      'Contaminación de agua, aire y suelo', 'Plagas (roedores, cucarachas, etc.)',
      'Epidemias (dengue, hepatitis, cólera, etc.)', 'Perros callejeros (enfermos, sarna, rabia, etc.)',
      'Desagüe sin canalizar', 'Tuberías o drenajes expuestas', 'Tiraderos de basura', 'Rastro', 'Otro',
    ],
  },
  {
    clave: 'socioOrganizativo',
    nombre: 'Socio-Organizativo',
    color: '#6a4c93',
    fenomenos: [
      'Accidentes aéreos, terrestres o marítimos',
      'Concentración masiva (fiestas patronales, eventos escolares, religiosos, rodeos, etc.)',
      'Poste inclinado o en mal estado',
      'Elementos que puedan caer en la calle (espectaculares, propagandas, cables, etc.)',
      'Caminos o calles en mal estado',
      'Desperfectos en el suministro y operación de servicios públicos (agua, luz, gas, drenaje)',
      'Actos de terrorismo', 'Escombros acumulados', 'Otro',
    ],
  },
]

export const INFRAESTRUCTURA_DISPONIBLE = [
  'Iglesia', 'Escuela', 'Campo deportivo', 'Casa de la cultura', 'Salón social (galera)',
  'Salón de usos múltiples', 'Casa del campesino', 'Plaza cívica', 'Panteón', 'Tiendas (comunales)',
  'Centro de salud o casa de salud', 'Auditorio', 'Puentes', 'Parques', 'Casa del adulto mayor', 'Otros',
]

export const RECURSOS_HUMANOS_DISPONIBLES = [
  'Bilingües', 'Doctores y doctoras', 'Enfermeros y enfermeras', 'Conocimiento en primeros auxilios',
  'Curanderos, curanderas, parteras y parteros', 'Voluntariado de la salud', 'Seguridad pública',
  'Personal del H. Cuerpo de Bomberos', 'Fontaneras y fontaneros', 'Ebanistas', 'Soldadores y soldadoras',
  'Electricistas', 'Trabajadores y trabajadoras de construcción', 'Artesanos y artesanas',
  'Líderes religiosos', 'Ingenieros e ingenieras', 'Abogados y abogadas',
  'Profesionistas, técnicos y técnicas', 'Otros',
]

export const EQUIPAMIENTO_DISPONIBLE = [
  'Señal de internet', 'Señal telefonía celular', 'Casetas telefónicas', 'Radios portátiles',
  'Megáfonos o campanas', 'Silbatos', 'Vehículos de carga pesada', 'Motos', 'Tractores', 'Bicicletas',
  'Taxi', 'Coche privado', 'Transporte público', 'Botiquines con medicamento', 'Muletas',
  'Sillas de ruedas', 'Carretillas', 'Palas', 'Machetes', 'Lazos o cuerdas', 'Escaleras', 'Lámparas',
  'Lanchas o chalupas', 'Ambulancias', 'Camillas', 'Plantas de luz', 'Energía eléctrica',
]

export const GRUPOS_DEMOGRAFICOS = [
  { clave: 'jovenes', nombre: 'Jóvenes (18-29)' },
  { clave: 'adultosMayores', nombre: 'Adultos mayores' },
  { clave: 'discapacidad', nombre: 'Personas con discapacidad' },
  { clave: 'diversidadSexual', nombre: 'Diversidad sexual' },
  { clave: 'pueblosOriginarios', nombre: 'Pueblos originarios' },
  { clave: 'afromexicano', nombre: 'Afro-mexicano' },
]

export const TIPOS_BRIGADA = ['Comunitaria', 'Vecinal', 'Estrategica']
