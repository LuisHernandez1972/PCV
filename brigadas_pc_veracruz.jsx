import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldCheck, LogIn, LogOut, Home, FilePlus, ClipboardList, BarChart3, UserCog,
  Users, Mountain, CloudRain, FlaskConical, HeartPulse, MapPin, Eye, EyeOff,
  Pencil, ArrowLeft, ChevronRight, ChevronLeft, Save, Printer, Search,
  Loader2, CheckCircle2, AlertTriangle, Info, UserPlus, UserX, UserCheck, X, FileText
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

/* =========================================================================
   DATOS DE REFERENCIA
   Municipios y regiones reales del estado de Veracruz (fuente: catálogo
   INEGI incluido en la base de datos proporcionada). Datos públicos,
   no sensibles.
   ========================================================================= */

const MUNICIPIO_REGION = {"Acajete":"Perote","Acatlán":"Xalapa","Acayucan":"Minatitlán","Actopan":"Xalapa","Acula":"Cosamaloapan","Acultzingo":"Orizaba","Agua Dulce":"Coatzacoalcos","Álamo Temapache":"Tuxpan","Alpatláhuac":"Huatusco","Alto Lucero de Gutiérrez Barrios":"Xalapa","Altotonga":"Perote","Alvarado":"Veracruz-Boca Del Río","Amatitlán":"Cosamaloapan","Amatlán de los Reyes":"Córdoba","Angel R. Cabada":"Los Tuxtlas","Apazapan":"Coatepec","Aquila":"Orizaba","Astacinga":"Zongolica","Atlahuilco":"Zongolica","Atoyac":"Córdoba","Atzacan":"Orizaba","Atzalan":"Perote","Ayahualulco":"Coatepec","Banderilla":"Xalapa","Benito Juárez":"Huayacocotla","Boca del Río":"Veracruz-Boca Del Río","Calcahualco":"Huatusco","Camarón de Tejeda":"Huatusco","Camerino Z. Mendoza":"Orizaba","Carlos A. Carrillo":"Cosamaloapan","Carrillo Puerto":"Córdoba","Castillo de Teayo":"Poza Rica","Catemaco":"Los Tuxtlas","Cazones de Herrera":"Poza Rica","Cerro Azul":"Tuxpan","Chacaltianguis":"Cosamaloapan","Chalma":"Pánuco","Chiconamel":"Pánuco","Chiconquiaco":"Xalapa","Chicontepec":"Huayacocotla","Chinameca":"Minatitlán","Chinampa de Gorostiza":"Sierra De Otontepec","Chocamán":"Huatusco","Chontla":"Sierra De Otontepec","Chumatlán":"Papantla","Citlaltépetl":"Sierra De Otontepec","Coacoatzintla":"Xalapa","Coahuitlán":"Papantla","Coatepec":"Coatepec","Coatzacoalcos":"Coatzacoalcos","Coatzintla":"Poza Rica","Coetzala":"Córdoba","Colipa":"Martínez De La Torre","Comapa":"Huatusco","Córdoba":"Córdoba","Cosamaloapan de Carpio":"Cosamaloapan","Cosautlán de Carvajal":"Coatepec","Coscomatepec":"Huatusco","Cosoleacaque":"Minatitlán","Cotaxtla":"Veracruz-Boca Del Río","Coxquihui":"Papantla","Coyutla":"Papantla","Cuichapa":"Córdoba","Cuitláhuac":"Córdoba","El Higo":"Pánuco","Emiliano Zapata":"Xalapa","Espinal":"Papantla","Filomeno Mata":"Papantla","Fortín":"Córdoba","Gutiérrez Zamora":"Papantla","Hidalgotitlán":"Minatitlán","Huatusco":"Huatusco","Huayacocotla":"Huayacocotla","Hueyapan de Ocampo":"Los Tuxtlas","Huiloapan de Cuauhtémoc":"Orizaba","Ignacio de la Llave":"Veracruz-Boca Del Río","Ilamatlán":"Huayacocotla","Isla":"Tres Valles","Ixcatepec":"Sierra De Otontepec","Ixhuacán de los Reyes":"Coatepec","Ixhuatlán de Madero":"Huayacocotla","Ixhuatlán del Café":"Huatusco","Ixhuatlán del Sureste":"Coatzacoalcos","Ixhuatlancillo":"Orizaba","Ixmatlahuacan":"Cosamaloapan","Ixtaczoquitlán":"Orizaba","Jalacingo":"Perote","Jalcomulco":"Coatepec","Jáltipan":"Minatitlán","Jamapa":"Veracruz-Boca Del Río","Jesús Carranza":"Minatitlán","Jilotepec":"Xalapa","José Azueta":"Tres Valles","Juan Rodríguez Clara":"Tres Valles","Juchique de Ferrer":"Martínez De La Torre","La Antigua":"Veracruz-La Antigua","La Perla":"Orizaba","Landero y Coss":"Xalapa","Las Choapas":"Coatzacoalcos","Las Minas":"Perote","Las Vigas de Ramírez":"Perote","Lerdo de Tejada":"Los Tuxtlas","Los Reyes":"Zongolica","Magdalena":"Orizaba","Maltrata":"Orizaba","Manlio Fabio Altamirano":"Veracruz-La Antigua","Mariano Escobedo":"Orizaba","Martínez de la Torre":"Martínez De La Torre","Mecatlán":"Papantla","Mecayapan":"Coatzacoalcos","Medellín de Bravo":"Veracruz-Boca Del Río","Miahuatlán":"Xalapa","Minatitlán":"Minatitlán","Misantla":"Martínez De La Torre","Mixtla de Altamirano":"Zongolica","Moloacán":"Coatzacoalcos","Nanchital de Lázaro Cárdenas del Río":"Coatzacoalcos","Naolinco":"Xalapa","Naranjal":"Córdoba","Naranjos Amatlán":"Tuxpan","Nautla":"Martínez De La Torre","Nogales":"Orizaba","Oluta":"Minatitlán","Omealca":"Córdoba","Orizaba":"Orizaba","Otatitlán":"Cosamaloapan","Oteapan":"Minatitlán","Ozuluama de Mascareñas":"Pánuco","Pajapan":"Coatzacoalcos","Pánuco":"Pánuco","Papantla":"Papantla","Paso de Ovejas":"Veracruz-La Antigua","Paso del Macho":"Huatusco","Perote":"Perote","Platón Sánchez":"Pánuco","Playa Vicente":"Tres Valles","Poza Rica de Hidalgo":"Poza Rica","Pueblo Viejo":"Pánuco","Puente Nacional":"Veracruz-La Antigua","Rafael Delgado":"Orizaba","Rafael Lucio":"Perote","Río Blanco":"Orizaba","Saltabarranca":"Los Tuxtlas","San Andrés Tenejapan":"Zongolica","San Andrés Tuxtla":"Los Tuxtlas","San Juan Evangelista":"Tres Valles","San Rafael":"Martínez De La Torre","Santiago Sochiapan":"Tres Valles","Santiago Tuxtla":"Los Tuxtlas","Sayula de Alemán":"Minatitlán","Sochiapa":"Huatusco","Soconusco":"Minatitlán","Soledad Atzompa":"Zongolica","Soledad de Doblado":"Veracruz-La Antigua","Soteapan":"Coatzacoalcos","Tamalín":"Sierra De Otontepec","Tamiahua":"Tuxpan","Tampico Alto":"Pánuco","Tancoco":"Sierra De Otontepec","Tantima":"Sierra De Otontepec","Tantoyuca":"Pánuco","Tatahuicapan de Juárez":"Coatzacoalcos","Tatatila":"Perote","Tecolutla":"Martínez De La Torre","Tehuipango":"Zongolica","Tempoal":"Pánuco","Tenampa":"Coatepec","Tenochtitlán":"Martínez De La Torre","Teocelo":"Coatepec","Tepatlaxco":"Huatusco","Tepetlán":"Xalapa","Tepetzintla":"Tuxpan","Tequila":"Zongolica","Texcatepec":"Huayacocotla","Texhuacán":"Zongolica","Texistepec":"Minatitlán","Tezonapa":"Córdoba","Tierra Blanca":"Tres Valles","Tihuatlán":"Poza Rica","Tlachichilco":"Huayacocotla","Tlacojalpan":"Cosamaloapan","Tlacolulan":"Perote","Tlacotalpan":"Cosamaloapan","Tlacotepec de Mejía":"Huatusco","Tlalixcoyan":"Veracruz-Boca Del Río","Tlalnelhuayocan":"Xalapa","Tlaltetela":"Coatepec","Tlapacoyan":"Martínez De La Torre","Tlaquilpa":"Zongolica","Tlilapan":"Orizaba","Tomatlán":"Huatusco","Tonayán":"Xalapa","Totutla":"Coatepec","Tres Valles":"Tres Valles","Tuxpan":"Tuxpan","Tuxtilla":"Cosamaloapan","Ursulo Galván":"Veracruz-La Antigua","Uxpanapa":"Minatitlán","Vega de Alatorre":"Martínez De La Torre","Veracruz":"Veracruz-Boca Del Río","Villa Aldama":"Perote","Xalapa":"Xalapa","Xico":"Coatepec","Xoxocotla":"Zongolica","Yanga":"Córdoba","Yecuatla":"Martínez De La Torre","Zacualpan":"Huayacocotla","Zaragoza":"Minatitlán","Zentla":"Huatusco","Zongolica":"Zongolica","Zontecomatlán de López y Fuentes":"Huayacocotla","Zozocolco de Hidalgo":"Papantla"};

const MUNICIPIOS = Object.keys(MUNICIPIO_REGION).sort((a, b) => a.localeCompare(b, 'es'));

const TIPOS_BRIGADA = ['Comunitaria', 'Vecinal', 'Estratégica', 'Forestal'];

/* Estatus de brigada — basado en los criterios reales de la dependencia
   (renovación / reactivación / reactivación por renovación / baja). */
const STATUS_META = {
  activa: { label: 'Activa', tone: 'green' },
  renovada: { label: 'Renovada', tone: 'amber' },
  reactivada: { label: 'Reactivada', tone: 'amber' },
  reactivada_renovacion: { label: 'Reactivada por Renovación', tone: 'amber' },
  inactiva: { label: 'Inactiva / Baja', tone: 'red' },
};
const ESTATUS_OPTS = Object.entries(STATUS_META).map(([value, meta]) => ({ value, label: meta.label }));

const GRUPOS_VULNERABLES_BRIGADA = [
  'Jóvenes (18-29 años)', 'Personas Adultas Mayores', 'Personas con Discapacidad',
  'Pueblos Originarios', 'Comunidad Afromexicana',
];

const HAZARD_CATEGORIES = [
  { key: 'geologico', label: 'Geológico', icon: Mountain, items: [
    'Erupción Volcánica', 'Sismo', 'Deslaves', 'Caída de Rocas', 'Flujos de Lodo',
    'Hundimientos', 'Grietas o Fracturas', 'Erosión (Pérdida de Suelo)', 'Socavamiento',
  ]},
  { key: 'hidro', label: 'Hidrometeorológico', icon: CloudRain, items: [
    'Ciclones Tropicales (Huracanes)', 'Heladas', 'Marejadas', 'Granizada', 'Vientos Fuertes',
    'Lluvias Extremas', 'Tormentas Eléctricas', 'Sequía', 'Inundación',
  ]},
  { key: 'quimico', label: 'Químico-Tecnológico', icon: FlaskConical, items: [
    'Incendios', 'Incendios Forestales', 'Fugas de Gas', 'Radiaciones Nucleares',
    'Derrames de Petróleo', 'Fugas de Sustancias Tóxicas', 'Derrame de Sustancias Químicas',
    'Explosiones', 'Venta de Gasolina o Pirotecnia',
  ]},
  { key: 'sanitario', label: 'Sanitario-Ecológico', icon: HeartPulse, items: [
    'Contaminación de Agua, Aire y Suelo', 'Plagas (Roedores, Cucarachas, etc.)',
    'Epidemias (Dengue, Hepatitis, Cólera, etc.)', 'Perros Callejeros Enfermos',
    'Desagüe sin Canalizar', 'Tuberías o Drenajes Expuestos', 'Tiraderos de Basura', 'Rastro',
  ]},
  { key: 'socio', label: 'Socio-Organizativo', icon: Users, items: [
    'Accidentes (Aéreos, Terrestres o Marítimos)', 'Concentración Masiva (Fiestas, Eventos)',
    'Poste Inclinado o en Mal Estado', 'Elementos que Pueden Caer (Espectaculares, Cables)',
    'Caminos en Mal Estado', 'Desperfectos en Servicios Públicos', 'Actos de Terrorismo',
    'Escombros Acumulados',
  ]},
];

const INFRA_ITEMS = ['Iglesia', 'Escuela', 'Campo Deportivo', 'Casa de la Cultura', 'Salón de Usos Múltiples', 'Plaza Cívica', 'Centro de Salud', 'Auditorio', 'Puentes', 'Parques', 'Casa del Adulto Mayor', 'Tiendas Comunales'];
const RH_ITEMS = ['Personal Bilingüe', 'Doctores/as', 'Enfermeros/as', 'Primeros Auxilios', 'Parteras y Curanderos/as', 'Seguridad Pública', 'Bomberos', 'Electricistas', 'Plomeros/Fontaneros', 'Ingenieros/as', 'Voluntariado de Salud', 'Otros Oficios Técnicos'];
const EQUIP_ITEMS = ['Radios Portátiles', 'Megáfonos', 'Vehículo de Carga Pesada', 'Ambulancia', 'Lanchas', 'Camillas', 'Botiquín con Medicamento', 'Plantas de Luz', 'Escaleras', 'Herramientas (Palas, Machetes)', 'Cuerdas o Lazos', 'Transporte Público Disponible'];

const ROLE_META = {
  capturista: { label: 'Capturista', desc: 'Captura información en campo y genera reportes de validación.' },
  administrador: { label: 'Administrador', desc: 'Consulta la información capturada y genera reportes.' },
  administrador_senior: { label: 'Administrador Senior', desc: 'Administra usuarios y supervisa la operación del sistema.' },
};

const NAV_ITEMS = {
  capturista: [
    { key: 'inicio', label: 'Inicio', icon: Home },
    { key: 'nueva_captura', label: 'Capturar', icon: FilePlus },
    { key: 'registros', label: 'Mis Registros', icon: ClipboardList },
  ],
  administrador: [
    { key: 'inicio', label: 'Inicio', icon: Home },
    { key: 'registros', label: 'Registros', icon: ClipboardList },
    { key: 'panel', label: 'Panel', icon: BarChart3 },
  ],
  administrador_senior: [
    { key: 'inicio', label: 'Inicio', icon: Home },
    { key: 'registros', label: 'Registros', icon: ClipboardList },
    { key: 'panel', label: 'Panel', icon: BarChart3 },
    { key: 'usuarios', label: 'Usuarios', icon: UserCog },
  ],
};

const STEP_LABELS = ['Ubicación', 'Integrantes', 'Contacto', 'Riesgos', 'Recursos', 'Observaciones', 'Revisión'];

/* Cuentas de demostración — SOLO para probar el prototipo. En producción
   esto debe sustituirse por autenticación real en un servidor seguro. */
const DEMO_USERS = [
  { id: 'u-cap', username: 'capturista1', password: 'Captura#2026', nombre: 'Capturista de Prueba', rol: 'capturista', activo: true },
  { id: 'u-adm', username: 'admin1', password: 'Admin#2026', nombre: 'Administrador de Prueba', rol: 'administrador', activo: true },
  { id: 'u-sen', username: 'senior1', password: 'Senior#2026', nombre: 'Admin. Senior de Prueba', rol: 'administrador_senior', activo: true },
];

/* =========================================================================
   FUNCIONES AUXILIARES
   ========================================================================= */

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

function formatFecha(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
}

function buildEmptyRiesgos() {
  const r = {};
  HAZARD_CATEGORIES.forEach(cat => {
    cat.items.forEach(item => { r[item] = { frecuente: false, impacto: false }; });
  });
  return r;
}

function sampleRecord(over) {
  const now = new Date().toISOString();
  const base = {
    id: uid('rec'), folio: null,
    municipio: '', localidad: '', colonia: '', region: '',
    tipoBrigada: 'Comunitaria', fechaConformacion: '', estatus: 'activa',
    coordinadorNombre: '', coordinadorTelefono: '', coordinadorCorreo: '', puntoReunion: '',
    integrantesMujeres: 0, integrantesHombres: 0,
    gruposVulnerables: [], riesgos: buildEmptyRiesgos(),
    infraestructura: [], recursosHumanos: [], equipamiento: [],
    observaciones: '',
    createdBy: '', createdByNombre: '', createdAt: now, updatedAt: now,
  };
  return { ...base, ...over };
}

function emptyRecord() { return sampleRecord({}); }

function makeSampleRiesgos(pairs) {
  const r = buildEmptyRiesgos();
  pairs.forEach(([item, impacto]) => { if (r[item]) r[item] = { frecuente: true, impacto: !!impacto }; });
  return r;
}

const SAMPLE_RECORDS = [
  sampleRecord({
    folio: 'BCPC-2026-0001', municipio: 'Xalapa', localidad: 'Centro', region: MUNICIPIO_REGION['Xalapa'],
    tipoBrigada: 'Comunitaria', fechaConformacion: '2022-06-01', estatus: 'activa',
    coordinadorNombre: 'Coordinador(a) de Ejemplo', coordinadorTelefono: '228-000-0001', puntoReunion: 'Plaza principal',
    integrantesMujeres: 6, integrantesHombres: 5, gruposVulnerables: ['Personas Adultas Mayores'],
    riesgos: makeSampleRiesgos([['Lluvias Extremas', false], ['Inundación', true]]),
    infraestructura: ['Escuela', 'Centro de Salud'], recursosHumanos: ['Doctores/as'], equipamiento: ['Radios Portátiles'],
    observaciones: 'Registro de ejemplo generado para la demostración.',
    createdBy: 'admin1', createdByNombre: 'Administrador de Prueba',
  }),
  sampleRecord({
    folio: 'BCPC-2026-0002', municipio: 'Coatzacoalcos', localidad: 'Allende', region: MUNICIPIO_REGION['Coatzacoalcos'],
    tipoBrigada: 'Vecinal', fechaConformacion: '2021-03-15', estatus: 'renovada',
    coordinadorNombre: 'Coordinador(a) de Ejemplo', coordinadorTelefono: '921-000-0002', puntoReunion: 'Cancha comunitaria',
    integrantesMujeres: 4, integrantesHombres: 7, gruposVulnerables: [],
    riesgos: makeSampleRiesgos([['Fugas de Gas', true], ['Derrames de Petróleo', true], ['Explosiones', false]]),
    infraestructura: ['Centro de Salud', 'Auditorio'], recursosHumanos: ['Bomberos', 'Seguridad Pública'], equipamiento: ['Ambulancia', 'Botiquín con Medicamento'],
    observaciones: 'Zona cercana a instalaciones petroquímicas.',
    createdBy: 'capturista1', createdByNombre: 'Capturista de Prueba',
  }),
  sampleRecord({
    folio: 'BCPC-2026-0003', municipio: 'Catemaco', localidad: 'La Palma', region: MUNICIPIO_REGION['Catemaco'],
    tipoBrigada: 'Comunitaria', fechaConformacion: '2019-09-10', estatus: 'inactiva',
    coordinadorNombre: 'Coordinador(a) de Ejemplo', coordinadorTelefono: '294-000-0003', puntoReunion: 'Explanada municipal',
    integrantesMujeres: 2, integrantesHombres: 3, gruposVulnerables: ['Pueblos Originarios'],
    riesgos: makeSampleRiesgos([['Sismo', false], ['Deslaves', true], ['Ciclones Tropicales (Huracanes)', true]]),
    infraestructura: ['Iglesia'], recursosHumanos: [], equipamiento: [],
    observaciones: 'Brigada sin contacto reciente; pendiente de reactivación.',
    createdBy: 'capturista1', createdByNombre: 'Capturista de Prueba',
  }),
];

function emptyUserForm() { return { username: '', nombre: '', rol: 'capturista', password: '' }; }

async function persistUsersOnly(list) {
  try { await window.storage.set('bcpc_users', JSON.stringify(list), false); }
  catch (e) { console.error('No se pudo guardar usuarios', e); }
}
async function persistRecordsOnly(list) {
  try { await window.storage.set('bcpc_records', JSON.stringify(list), false); }
  catch (e) { console.error('No se pudo guardar registros', e); }
}

/* =========================================================================
   ESTILOS GLOBALES
   ========================================================================= */

function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

      :root{
        --pc-navy-950:#0E1B27; --pc-navy-900:#122A3E; --pc-navy-800:#16324F;
        --pc-navy-700:#1D4166; --pc-navy-600:#28577F;
        --pc-orange-700:#C1560C; --pc-orange-600:#E8590C; --pc-orange-500:#F17A2E; --pc-orange-100:#FCE4D3;
        --pc-paper:#F0F3F4; --pc-surface:#FFFFFF; --pc-ink:#152430; --pc-ink-soft:#54636D; --pc-ink-faint:#85939C;
        --pc-line:#DCE3E6; --pc-line-soft:#EAEEF0;
        --pc-green:#1F7A4D; --pc-green-bg:#E3F3EA; --pc-amber:#AD7A0C; --pc-amber-bg:#FAEED0;
        --pc-red:#B3261E; --pc-red-bg:#FBE4E2;
        --font-display:'Archivo',sans-serif; --font-body:'IBM Plex Sans',sans-serif; --font-mono:'IBM Plex Mono',monospace;
        --radius:12px; --shadow-md:0 6px 20px rgba(14,27,39,0.10);
      }
      .pc-root *{ box-sizing:border-box; }
      .pc-root{ font-family:var(--font-body); color:var(--pc-ink); }
      .pc-root button{ font-family:inherit; cursor:pointer; }
      .pc-root input, .pc-root select, .pc-root textarea{ font-family:inherit; }
      .pc-root h1,.pc-root h2,.pc-root h3{ margin:0; }
      .pc-root :focus-visible{ outline:2px solid var(--pc-orange-500); outline-offset:2px; }

      /* ---------- LOGIN ---------- */
      .pc-login-screen{ position:relative; min-height:100vh; background:linear-gradient(160deg, var(--pc-navy-950), var(--pc-navy-800) 65%, var(--pc-navy-700)); display:flex; align-items:center; justify-content:center; padding:32px 16px; overflow:hidden; }
      .pc-topo{ position:absolute; inset:0; width:100%; height:100%; }
      .pc-login-card{ position:relative; z-index:1; width:100%; max-width:420px; background:var(--pc-surface); border-radius:18px; padding:32px 28px 28px; box-shadow:var(--shadow-md); }
      .pc-login-logos{ display:flex; gap:12px; margin-bottom:20px; }
      .pc-logo-slot{ flex:1; border:1.5px dashed var(--pc-line); border-radius:10px; min-height:56px; display:flex; align-items:center; justify-content:center; text-align:center; font-size:10px; letter-spacing:.03em; color:var(--pc-ink-faint); font-weight:600; line-height:1.3; padding:6px; }
      .pc-logo-slot.small{ min-height:40px; font-size:8px; }
      .pc-login-heading{ text-align:center; margin-bottom:24px; }
      .pc-login-heading-icon{ color:var(--pc-orange-600); margin-bottom:8px; }
      .pc-login-heading h1{ font-family:var(--font-display); font-size:20px; font-weight:800; line-height:1.25; color:var(--pc-navy-900); margin:0 0 4px; }
      .pc-login-heading p{ margin:0; color:var(--pc-ink-soft); font-size:13px; text-transform:uppercase; letter-spacing:.08em; font-weight:600; }
      .pc-login-form{ display:flex; flex-direction:column; gap:14px; }
      .pc-demo-toggle{ margin-top:16px; width:100%; text-align:center; background:none; border:none; color:var(--pc-navy-600); font-size:12.5px; font-weight:600; text-decoration:underline; padding:6px; }
      .pc-demo-box{ margin-top:8px; background:var(--pc-paper); border-radius:10px; padding:12px 14px; font-size:12.5px; color:var(--pc-ink-soft); }
      .pc-demo-box p{ margin:0 0 8px; }
      .pc-demo-box ul{ margin:0; padding-left:16px; display:flex; flex-direction:column; gap:4px; }
      .pc-demo-box code{ font-family:var(--font-mono); background:#fff; padding:1px 5px; border-radius:4px; border:1px solid var(--pc-line); }

      /* ---------- SHELL / NAV ---------- */
      .pc-shell{ min-height:100vh; background:var(--pc-paper); }
      .pc-nav{ position:fixed; bottom:0; left:0; right:0; height:64px; background:var(--pc-navy-900); display:flex; z-index:40; box-shadow:0 -2px 10px rgba(0,0,0,0.12); }
      .pc-nav-brand{ display:none; }
      .pc-nav-items{ display:flex; flex:1; }
      .pc-nav-item{ flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; background:none; border:none; color:rgba(255,255,255,0.55); font-size:10.5px; font-weight:600; padding:6px 2px; }
      .pc-nav-item.is-active{ color:#fff; }
      .pc-main-col{ min-height:100vh; display:flex; flex-direction:column; }
      .pc-topbar{ position:sticky; top:0; z-index:30; background:var(--pc-surface); border-bottom:1px solid var(--pc-line); display:flex; align-items:center; justify-content:space-between; padding:12px 16px; gap:10px; }
      .pc-pill{ font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; background:var(--pc-orange-100); color:var(--pc-orange-700); padding:4px 9px; border-radius:999px; white-space:nowrap; }
      .pc-topbar-right{ display:flex; align-items:center; gap:10px; }
      .pc-topbar-user{ display:flex; align-items:center; gap:8px; }
      .pc-avatar{ width:32px; height:32px; border-radius:50%; background:var(--pc-navy-800); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:13px; font-family:var(--font-display); flex-shrink:0; }
      .pc-topbar-user-text{ display:flex; flex-direction:column; line-height:1.25; }
      .pc-topbar-user-text strong{ font-size:12.5px; color:var(--pc-ink); }
      .pc-topbar-user-text span{ font-size:11px; color:var(--pc-ink-soft); }
      .pc-icon-btn{ width:34px; height:34px; border-radius:9px; border:1px solid var(--pc-line); background:var(--pc-surface); display:flex; align-items:center; justify-content:center; color:var(--pc-ink-soft); flex-shrink:0; }
      .pc-icon-btn:hover{ background:var(--pc-paper); }
      .pc-icon-btn:disabled{ opacity:.4; }
      .pc-main{ flex:1; padding:16px 16px 90px; max-width:1180px; width:100%; margin:0 auto; }

      @media (min-width:860px){
        .pc-shell{ display:flex; }
        .pc-nav{ position:sticky; top:0; bottom:auto; left:auto; right:auto; height:100vh; width:224px; flex-direction:column; align-items:stretch; padding:20px 14px; box-shadow:none; border-right:1px solid rgba(255,255,255,0.08); }
        .pc-nav-brand{ display:flex; align-items:center; gap:9px; color:#fff; font-family:var(--font-display); font-weight:800; font-size:15px; padding:0 8px 20px; }
        .pc-nav-items{ flex-direction:column; gap:2px; }
        .pc-nav-item{ flex-direction:row; justify-content:flex-start; gap:11px; font-size:13.5px; padding:10px 12px; border-radius:9px; }
        .pc-nav-item.is-active{ background:rgba(255,255,255,0.1); }
        .pc-main-col{ flex:1; min-width:0; }
        .pc-main{ padding:28px 36px; }
      }

      /* ---------- SECCIONES / TARJETAS ---------- */
      .pc-list-header{ display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:16px; }
      .pc-section-heading h2{ font-family:var(--font-display); font-size:21px; font-weight:800; color:var(--pc-navy-900); margin:0 0 3px; }
      .pc-section-heading p{ margin:0; color:var(--pc-ink-soft); font-size:13px; }

      .pc-stat-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:12px; margin-bottom:18px; }
      .pc-stat-card{ background:var(--pc-surface); border:1px solid var(--pc-line-soft); border-radius:var(--radius); padding:14px 16px; display:flex; align-items:center; gap:12px; }
      .pc-stat-card-icon{ width:38px; height:38px; border-radius:10px; background:var(--pc-navy-800); color:#fff; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
      .pc-stat-card-text{ display:flex; flex-direction:column; }
      .pc-stat-card-text strong{ font-family:var(--font-display); font-size:20px; color:var(--pc-navy-900); line-height:1.1; }
      .pc-stat-card-text span{ font-size:11.5px; color:var(--pc-ink-soft); }

      .pc-cta-card{ width:100%; display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:14px; background:var(--pc-navy-800); color:#fff; border:none; border-radius:var(--radius); padding:16px 18px; margin-bottom:18px; text-align:left; }
      .pc-cta-card-icon{ width:44px; height:44px; border-radius:11px; background:var(--pc-orange-600); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
      .pc-cta-card-text strong{ display:block; font-size:15px; margin-bottom:2px; }
      .pc-cta-card-text p{ margin:0; font-size:12.5px; color:rgba(255,255,255,0.72); }

      .pc-card{ background:var(--pc-surface); border:1px solid var(--pc-line-soft); border-radius:var(--radius); padding:18px; margin-bottom:16px; }
      .pc-card-title{ font-family:var(--font-display); font-size:14.5px; font-weight:700; color:var(--pc-navy-900); margin:0 0 12px; }
      .pc-card-title-row{ display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; }
      .pc-card-title-row .pc-card-title{ margin:0; }
      .pc-link-btn{ background:none; border:none; color:var(--pc-navy-600); font-weight:600; font-size:12.5px; text-decoration:underline; }

      .pc-record-list{ display:flex; flex-direction:column; gap:10px; }
      .pc-record-card{ border:1px solid var(--pc-line-soft); border-radius:11px; padding:13px 14px; }
      .pc-record-card-top{ display:flex; align-items:center; justify-content:space-between; margin-bottom:6px; gap:8px; }
      .pc-record-folio{ font-family:var(--font-mono); font-size:11.5px; color:var(--pc-ink-faint); }
      .pc-record-card-title{ font-weight:700; font-size:14.5px; color:var(--pc-ink); margin-bottom:2px; }
      .pc-record-card-sub{ font-size:12px; color:var(--pc-ink-soft); }
      .pc-record-card-actions{ display:flex; gap:8px; margin-top:10px; }

      .pc-badge{ display:inline-flex; align-items:center; padding:3px 9px; border-radius:999px; font-size:11px; font-weight:700; white-space:nowrap; }

      /* ---------- BOTONES ---------- */
      .pc-btn{ display:inline-flex; align-items:center; justify-content:center; gap:7px; font-weight:600; font-size:13.5px; padding:10px 16px; border-radius:9px; border:1px solid transparent; white-space:nowrap; }
      .pc-btn-primary{ background:var(--pc-orange-600); color:#fff; }
      .pc-btn-primary:hover{ background:var(--pc-orange-700); }
      .pc-btn-ghost{ background:var(--pc-surface); color:var(--pc-navy-800); border-color:var(--pc-line); }
      .pc-btn-ghost:hover{ background:var(--pc-paper); }
      .pc-btn-block{ width:100%; }
      .pc-btn-sm{ padding:7px 11px; font-size:12px; }
      .pc-btn:disabled{ opacity:.45; }

      /* ---------- FORMULARIOS ---------- */
      .pc-field{ display:flex; flex-direction:column; gap:6px; }
      .pc-field-label{ font-size:12.5px; font-weight:600; color:var(--pc-ink); }
      .pc-required{ color:var(--pc-red); margin-left:2px; }
      .pc-field-error{ font-size:11.5px; color:var(--pc-red); font-weight:600; }
      .pc-input, .pc-select, .pc-textarea{ font-size:14px; padding:10px 12px; border:1.5px solid var(--pc-line); border-radius:9px; background:var(--pc-surface); color:var(--pc-ink); width:100%; }
      .pc-input:focus, .pc-select:focus, .pc-textarea:focus{ outline:2px solid var(--pc-orange-500); outline-offset:1px; border-color:var(--pc-orange-500); }
      .pc-input[readonly]{ background:var(--pc-paper); color:var(--pc-ink-soft); }
      .pc-input:disabled{ background:var(--pc-paper); color:var(--pc-ink-faint); }
      .pc-textarea{ resize:vertical; min-height:100px; }
      .pc-input-with-icon{ position:relative; }
      .pc-input-with-icon .pc-input{ padding-right:40px; }
      .pc-input-icon-btn{ position:absolute; right:6px; top:50%; transform:translateY(-50%); background:none; border:none; color:var(--pc-ink-faint); padding:6px; }
      .pc-form-error{ display:flex; align-items:center; gap:7px; background:var(--pc-red-bg); color:var(--pc-red); font-size:12.5px; font-weight:600; padding:9px 11px; border-radius:8px; }
      .pc-form-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:16px; }

      .pc-chip{ display:inline-flex; align-items:center; gap:6px; padding:8px 13px; border-radius:999px; border:1.5px solid var(--pc-line); background:var(--pc-surface); color:var(--pc-ink-soft); font-size:12.5px; font-weight:600; }
      .pc-chip.is-selected{ background:var(--pc-navy-800); border-color:var(--pc-navy-800); color:#fff; }
      .pc-chip-grid{ display:flex; flex-wrap:wrap; gap:8px; }

      .pc-note{ display:flex; gap:9px; align-items:flex-start; background:var(--pc-paper); border-radius:9px; padding:10px 12px; font-size:12px; color:var(--pc-ink-soft); margin-top:14px; }
      .pc-note svg{ flex-shrink:0; margin-top:1px; color:var(--pc-navy-600); }
      .pc-note-warning{ background:var(--pc-amber-bg); color:var(--pc-amber); margin-top:0; margin-bottom:16px; }
      .pc-note-warning svg{ color:var(--pc-amber); }

      /* ---------- ASISTENTE DE CAPTURA ---------- */
      .pc-wizard-head{ display:flex; align-items:center; gap:14px; margin-bottom:18px; }
      .pc-wizard-head h2{ font-family:var(--font-display); font-size:18px; font-weight:800; color:var(--pc-navy-900); }
      .pc-steps{ display:flex; overflow-x:auto; gap:4px; margin-bottom:16px; padding-bottom:4px; }
      .pc-step-dot{ display:flex; align-items:center; gap:7px; flex-shrink:0; padding:7px 12px 7px 7px; border-radius:999px; background:var(--pc-surface); border:1px solid var(--pc-line-soft); }
      .pc-step-num{ width:22px; height:22px; border-radius:50%; background:var(--pc-line); color:var(--pc-ink-soft); display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; flex-shrink:0; }
      .pc-step-label{ font-size:11.5px; font-weight:600; color:var(--pc-ink-soft); white-space:nowrap; }
      .pc-step-dot.is-active{ background:var(--pc-navy-800); border-color:var(--pc-navy-800); }
      .pc-step-dot.is-active .pc-step-num{ background:var(--pc-orange-600); color:#fff; }
      .pc-step-dot.is-active .pc-step-label{ color:#fff; }
      .pc-step-dot.is-done .pc-step-num{ background:var(--pc-green); color:#fff; }
      .pc-wizard-body{ margin-bottom:16px; }
      .pc-step-intro{ font-size:12.5px; color:var(--pc-ink-soft); margin:0 0 14px; }
      .pc-wizard-nav{ display:flex; justify-content:space-between; gap:10px; }

      .pc-accordion-item{ border:1px solid var(--pc-line-soft); border-radius:10px; margin-bottom:10px; overflow:hidden; }
      .pc-accordion-header{ width:100%; display:flex; align-items:center; justify-content:space-between; padding:12px 14px; background:var(--pc-surface); border:none; font-weight:700; font-size:13.5px; color:var(--pc-ink); }
      .pc-accordion-head-left{ display:flex; align-items:center; gap:10px; }
      .pc-hazard-icon{ width:30px; height:30px; border-radius:8px; background:var(--pc-paper); color:var(--pc-navy-800); display:flex; align-items:center; justify-content:center; }
      .pc-accordion-head-right{ display:flex; align-items:center; gap:8px; }
      .pc-count-badge{ background:var(--pc-orange-100); color:var(--pc-orange-700); font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; }
      .pc-chevron{ transition:transform .15s; color:var(--pc-ink-faint); }
      .pc-chevron.is-open{ transform:rotate(90deg); }
      .pc-accordion-body{ padding:6px 14px 12px; background:var(--pc-paper); }
      .pc-hazard-table-head{ display:grid; grid-template-columns:1fr 62px 62px; font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.03em; color:var(--pc-ink-faint); padding:8px 2px 4px; }
      .pc-hazard-row{ display:grid; grid-template-columns:1fr 62px 62px; align-items:center; padding:7px 2px; border-top:1px solid var(--pc-line-soft); gap:4px; }
      .pc-hazard-row-label{ font-size:12.5px; color:var(--pc-ink); padding-right:6px; }
      .pc-check{ justify-self:center; width:24px; height:24px; border-radius:7px; border:1.5px solid var(--pc-line); background:var(--pc-surface); }
      .pc-check.is-on{ background:var(--pc-orange-600); border-color:var(--pc-orange-600); }
      .pc-resource-group{ margin-bottom:18px; }
      .pc-resource-group:last-child{ margin-bottom:0; }
      .pc-review-grid{ border-radius:10px; overflow:hidden; border:1px solid var(--pc-line-soft); }

      .pc-confirmation{ text-align:center; padding:36px 20px; }
      .pc-confirmation-icon{ width:60px; height:60px; border-radius:50%; background:var(--pc-green-bg); color:var(--pc-green); display:flex; align-items:center; justify-content:center; margin:0 auto 14px; }
      .pc-confirmation h2{ font-family:var(--font-display); font-size:19px; margin:0 0 6px; color:var(--pc-navy-900); }
      .pc-confirmation p{ color:var(--pc-ink-soft); font-size:13.5px; margin:0 0 20px; }
      .pc-confirmation-actions{ display:flex; flex-direction:column; gap:8px; max-width:280px; margin:0 auto; }

      /* ---------- REPORTE / IMPRESIÓN ---------- */
      .pc-report-toolbar{ display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; flex-wrap:wrap; gap:10px; }
      .pc-report-toolbar-actions{ display:flex; gap:8px; }
      .pc-report{ background:var(--pc-surface); border:1px solid var(--pc-line-soft); border-radius:var(--radius); padding:26px 24px; max-width:760px; margin:0 auto; }
      .pc-report-head{ display:flex; align-items:center; gap:14px; padding-bottom:16px; border-bottom:2px solid var(--pc-navy-800); margin-bottom:18px; }
      .pc-report-head-text{ flex:1; text-align:center; }
      .pc-report-eyebrow{ font-size:11px; text-transform:uppercase; letter-spacing:.05em; color:var(--pc-ink-soft); font-weight:700; }
      .pc-report-title{ font-family:var(--font-display); font-size:17px; font-weight:800; color:var(--pc-navy-900); }
      .pc-report-meta{ display:flex; justify-content:space-between; gap:10px; margin-bottom:20px; flex-wrap:wrap; }
      .pc-report-meta div{ display:flex; flex-direction:column; gap:2px; }
      .pc-report-meta span{ font-size:10px; text-transform:uppercase; letter-spacing:.04em; color:var(--pc-ink-faint); }
      .pc-report-meta strong{ font-size:13px; color:var(--pc-ink); font-family:var(--font-mono); }
      .pc-report-section{ margin-bottom:18px; }
      .pc-report-section h3{ font-family:var(--font-display); font-size:12.5px; text-transform:uppercase; letter-spacing:.04em; color:var(--pc-orange-700); margin:0 0 8px; padding-bottom:6px; border-bottom:1px solid var(--pc-line-soft); }
      .pc-report-row{ display:flex; justify-content:space-between; gap:12px; padding:6px 10px; font-size:13px; border-bottom:1px dashed var(--pc-line-soft); }
      .pc-report-row span{ color:var(--pc-ink-soft); }
      .pc-report-row strong{ color:var(--pc-ink); text-align:right; font-weight:600; }
      .pc-report-list{ margin:0; padding-left:18px; font-size:13px; color:var(--pc-ink); display:flex; flex-direction:column; gap:4px; }
      .pc-report-muted{ font-size:12.5px; color:var(--pc-ink-faint); margin:0; }
      .pc-report-text{ font-size:13px; color:var(--pc-ink); white-space:pre-wrap; margin:0; }
      .pc-report-footer{ display:flex; gap:24px; margin-top:36px; }
      .pc-sign-line{ flex:1; border-top:1px solid var(--pc-ink-faint); padding-top:6px; text-align:center; font-size:11px; color:var(--pc-ink-soft); }
      .pc-report-fineprint{ margin-top:22px; font-size:10px; color:var(--pc-ink-faint); text-align:center; }

      /* ---------- PANEL / TABLAS ---------- */
      .pc-panel-grid{ display:grid; grid-template-columns:1fr; gap:16px; }
      @media (min-width:760px){ .pc-panel-grid{ grid-template-columns:1fr 1fr; } }
      .pc-filter-bar{ display:flex; flex-wrap:wrap; gap:10px; margin-bottom:16px; }
      .pc-search-wrap{ flex:1; min-width:200px; display:flex; align-items:center; gap:8px; border:1.5px solid var(--pc-line); border-radius:9px; padding:0 12px; background:var(--pc-surface); }
      .pc-search-wrap svg{ color:var(--pc-ink-faint); flex-shrink:0; }
      .pc-search-input{ border:none; outline:none; padding:10px 0; font-size:14px; width:100%; background:transparent; }
      .pc-filter-select{ width:auto; min-width:150px; }
      .pc-table-wrap{ overflow-x:auto; border:1px solid var(--pc-line-soft); border-radius:var(--radius); }
      .pc-table{ width:100%; border-collapse:collapse; font-size:13px; }
      .pc-table th{ text-align:left; font-size:11px; text-transform:uppercase; letter-spacing:.03em; color:var(--pc-ink-faint); padding:11px 14px; border-bottom:1px solid var(--pc-line-soft); background:var(--pc-paper); }
      .pc-table td{ padding:11px 14px; border-bottom:1px solid var(--pc-line-soft); color:var(--pc-ink); }
      .pc-table tr:last-child td{ border-bottom:none; }
      .pc-mono{ font-family:var(--font-mono); font-size:12.5px; }
      .pc-table-actions{ display:flex; gap:6px; }

      /* ---------- MODAL ---------- */
      .pc-modal-backdrop{ position:fixed; inset:0; background:rgba(14,27,39,0.55); display:flex; align-items:center; justify-content:center; padding:16px; z-index:100; }
      .pc-modal{ background:var(--pc-surface); border-radius:14px; width:100%; max-width:400px; max-height:90vh; overflow-y:auto; }
      .pc-modal-head{ display:flex; align-items:center; justify-content:space-between; padding:16px 18px; border-bottom:1px solid var(--pc-line-soft); }
      .pc-modal-head h3{ font-family:var(--font-display); font-size:15px; }
      .pc-modal-body{ padding:18px; display:flex; flex-direction:column; gap:14px; }
      .pc-modal-actions{ display:flex; justify-content:flex-end; gap:8px; margin-top:6px; }

      /* ---------- VARIOS ---------- */
      .pc-empty-state{ display:flex; flex-direction:column; align-items:center; text-align:center; gap:6px; padding:34px 16px; color:var(--pc-ink-faint); }
      .pc-empty-state strong{ color:var(--pc-ink-soft); font-size:13.5px; }
      .pc-empty-state p{ margin:0; font-size:12px; max-width:280px; }
      .pc-loading-screen{ min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; color:var(--pc-navy-800); font-size:13px; font-weight:600; }
      .pc-spin{ animation:pc-spin 0.9s linear infinite; }
      @keyframes pc-spin{ to{ transform:rotate(360deg); } }

      @media print{
        .no-print{ display:none !important; }
        .pc-main{ padding:0 !important; max-width:none !important; }
        .pc-report{ border:none !important; box-shadow:none !important; padding:0 !important; max-width:none !important; }
        body{ background:#fff !important; }
      }
    `}</style>
  );
}

function TopoBackdrop() {
  return (
    <svg className="pc-topo" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0,410 C110,370 190,450 300,420 C420,388 480,460 600,432 C680,414 740,444 800,424 L800,600 L0,600 Z" fill="rgba(255,255,255,0.045)"/>
      <path d="M0,460 C140,420 220,492 340,462 C460,432 520,500 640,472 C700,458 760,480 800,466 L800,600 L0,600 Z" fill="rgba(255,255,255,0.07)"/>
      <path d="M0,505 C160,474 260,522 380,498 C500,474 560,520 680,502 C720,494 760,506 800,500 L800,600 L0,600 Z" fill="rgba(232,89,12,0.14)"/>
    </svg>
  );
}

/* =========================================================================
   PRIMITIVOS DE INTERFAZ
   ========================================================================= */

const TONE_COLORS = {
  green: { bg: 'var(--pc-green-bg)', fg: 'var(--pc-green)' },
  amber: { bg: 'var(--pc-amber-bg)', fg: 'var(--pc-amber)' },
  red: { bg: 'var(--pc-red-bg)', fg: 'var(--pc-red)' },
  navy: { bg: 'rgba(22,50,79,0.08)', fg: 'var(--pc-navy-800)' },
};

function Badge({ tone = 'navy', children }) {
  const c = TONE_COLORS[tone] || TONE_COLORS.navy;
  return <span className="pc-badge" style={{ background: c.bg, color: c.fg }}>{children}</span>;
}

function Field({ label, required, error, children }) {
  return (
    <label className="pc-field">
      <span className="pc-field-label">{label}{required && <span className="pc-required">*</span>}</span>
      {children}
      {error && <span className="pc-field-error">{error}</span>}
    </label>
  );
}

function Chip({ label, selected, onClick }) {
  return (
    <button type="button" className={`pc-chip${selected ? ' is-selected' : ''}`} onClick={onClick}>
      {selected ? <CheckCircle2 size={14} /> : null}
      <span>{label}</span>
    </button>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="pc-stat-card">
      <div className="pc-stat-card-icon"><Icon size={18} /></div>
      <div className="pc-stat-card-text">
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="pc-section-heading">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function EmptyState({ icon: Icon = ClipboardList, title, text }) {
  return (
    <div className="pc-empty-state">
      <Icon size={26} />
      <strong>{title}</strong>
      {text && <p>{text}</p>}
    </div>
  );
}

function RecordCard({ record, onView, onEdit, canEdit, showCapturista }) {
  const tone = STATUS_META[record.estatus]?.tone || 'amber';
  const total = (Number(record.integrantesMujeres) || 0) + (Number(record.integrantesHombres) || 0);
  return (
    <div className="pc-record-card">
      <div className="pc-record-card-top">
        <span className="pc-record-folio">{record.folio}</span>
        <Badge tone={tone}>{STATUS_META[record.estatus]?.label}</Badge>
      </div>
      <div className="pc-record-card-title">{record.localidad}{record.colonia ? `, ${record.colonia}` : ''}</div>
      <div className="pc-record-card-sub">{record.municipio} · {record.tipoBrigada} · {total} integrantes</div>
      {showCapturista && <div className="pc-record-card-sub">Capturó: {record.createdByNombre}</div>}
      <div className="pc-record-card-actions">
        <button type="button" className="pc-btn pc-btn-ghost pc-btn-sm" onClick={onView}><Eye size={14} /> Ver</button>
        {canEdit && onEdit && <button type="button" className="pc-btn pc-btn-ghost pc-btn-sm" onClick={onEdit}><Pencil size={14} /> Editar</button>}
      </div>
    </div>
  );
}

const ReportSection = ({ title, children }) => (
  <div className="pc-report-section">
    <h3>{title}</h3>
    {children}
  </div>
);
const ReportRow = ({ label, value }) => (
  <div className="pc-report-row"><span>{label}</span><strong>{value}</strong></div>
);

/* =========================================================================
   LOGIN
   ========================================================================= */

function LoginScreen({ onLogin, error }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  function submit(e) {
    e.preventDefault();
    onLogin(username, password);
  }

  return (
    <div className="pc-login-screen">
      <TopoBackdrop />
      <div className="pc-login-card">
        <div className="pc-login-logos">
          <div className="pc-logo-slot">LOGO<br />PROTECCIÓN CIVIL</div>
          <div className="pc-logo-slot">LOGO<br />GOBIERNO DE VERACRUZ</div>
        </div>
        <div className="pc-login-heading">
          <ShieldCheck size={26} className="pc-login-heading-icon" />
          <h1>Brigadas Comunitarias de Protección Civil</h1>
          <p>Estado de Veracruz</p>
        </div>

        <form onSubmit={submit} className="pc-login-form">
          <Field label="Usuario">
            <input className="pc-input" value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" placeholder="Tu nombre de usuario" />
          </Field>
          <Field label="Contraseña">
            <div className="pc-input-with-icon">
              <input type={showPw ? 'text' : 'password'} className="pc-input" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" placeholder="Tu contraseña" />
              <button type="button" className="pc-input-icon-btn" onClick={() => setShowPw(s => !s)} aria-label="Mostrar contraseña">
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </Field>
          {error && <div className="pc-form-error"><AlertTriangle size={15} /> {error}</div>}
          <button type="submit" className="pc-btn pc-btn-primary pc-btn-block"><LogIn size={17} /> Iniciar Sesión</button>
        </form>

        <button type="button" className="pc-demo-toggle" onClick={() => setShowDemo(s => !s)}>
          {showDemo ? 'Ocultar' : 'Ver'} credenciales de demostración
        </button>
        {showDemo && (
          <div className="pc-demo-box">
            <p>Solo para pruebas. En producción se reemplaza por autenticación real.</p>
            <ul>
              <li><strong>Capturista</strong> — usuario <code>capturista1</code> · clave <code>Captura#2026</code></li>
              <li><strong>Administrador</strong> — usuario <code>admin1</code> · clave <code>Admin#2026</code></li>
              <li><strong>Admin. Senior</strong> — usuario <code>senior1</code> · clave <code>Senior#2026</code></li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   ESTRUCTURA PRINCIPAL (NAV + TOPBAR)
   ========================================================================= */

function AppShell({ user, view, setView, onLogout, children }) {
  const navItems = NAV_ITEMS[user.rol] || [];
  return (
    <div className="pc-shell">
      <nav className="pc-nav no-print">
        <div className="pc-nav-brand"><ShieldCheck size={22} /><span>BCPC Veracruz</span></div>
        <div className="pc-nav-items">
          {navItems.map(item => {
            const Icon = item.icon;
            const active = view === item.key || (view === 'detalle' && item.key === 'registros');
            return (
              <button key={item.key} className={`pc-nav-item${active ? ' is-active' : ''}`} onClick={() => setView(item.key)}>
                <Icon size={19} /><span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      <div className="pc-main-col">
        <header className="pc-topbar no-print">
          <span className="pc-pill">Versión Demostrativa</span>
          <div className="pc-topbar-right">
            <div className="pc-topbar-user">
              <div className="pc-avatar">{(user.nombre || '?').slice(0, 1)}</div>
              <div className="pc-topbar-user-text">
                <strong>{user.nombre}</strong>
                <span>{ROLE_META[user.rol]?.label}</span>
              </div>
            </div>
            <button className="pc-icon-btn" onClick={onLogout} title="Cerrar sesión"><LogOut size={18} /></button>
          </div>
        </header>
        <main className="pc-main">{children}</main>
      </div>
    </div>
  );
}

/* =========================================================================
   INICIO
   ========================================================================= */

function InicioView({ user, records, onView, onNewRecord, onSeeAll }) {
  const misRegistros = user.rol === 'capturista' ? records.filter(r => r.createdBy === user.username) : records;
  const total = misRegistros.length;
  const activas = misRegistros.filter(r => r.estatus === 'activa').length;
  const integrantes = misRegistros.reduce((s, r) => s + (Number(r.integrantesMujeres) || 0) + (Number(r.integrantesHombres) || 0), 0);
  const recientes = [...misRegistros].sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')).slice(0, 4);

  return (
    <div>
      <SectionHeading title={`Hola, ${(user.nombre || '').split(' ')[0]}`} subtitle={ROLE_META[user.rol]?.desc} />

      <div className="pc-stat-grid">
        <StatCard icon={ClipboardList} label={user.rol === 'capturista' ? 'Mis Registros' : 'Brigadas Registradas'} value={total} />
        <StatCard icon={CheckCircle2} label="Activas" value={activas} />
        <StatCard icon={Users} label="Integrantes" value={integrantes} />
      </div>

      {user.rol === 'capturista' && (
        <button type="button" className="pc-cta-card" onClick={onNewRecord}>
          <div className="pc-cta-card-icon"><FilePlus size={22} /></div>
          <div className="pc-cta-card-text">
            <strong>Nueva Captura</strong>
            <p>Registra una brigada comunitaria y genera su reporte de validación.</p>
          </div>
          <ChevronRight size={20} />
        </button>
      )}

      <div className="pc-card">
        <div className="pc-card-title-row">
          <h3 className="pc-card-title">{user.rol === 'capturista' ? 'Mis últimos registros' : 'Últimos registros capturados'}</h3>
          {total > 0 && <button className="pc-link-btn" onClick={onSeeAll}>Ver todos</button>}
        </div>
        {recientes.length === 0 ? (
          <EmptyState title="Aún no hay registros" text={user.rol === 'capturista' ? 'Tu primera captura aparecerá aquí.' : 'Cuando se registren brigadas, aparecerán aquí.'} />
        ) : (
          <div className="pc-record-list">
            {recientes.map(r => (
              <RecordCard key={r.id} record={r} onView={() => onView(r)} canEdit={false} showCapturista={user.rol !== 'capturista'} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   ASISTENTE DE CAPTURA — PASOS
   ========================================================================= */

function StepUbicacion({ form, update, handleMunicipioChange, errors }) {
  return (
    <div className="pc-form-grid">
      <Field label="Municipio" required error={errors.municipio}>
        <select className="pc-select" value={form.municipio} onChange={e => handleMunicipioChange(e.target.value)}>
          <option value="">Selecciona un municipio…</option>
          {MUNICIPIOS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </Field>
      <Field label="Región SPC">
        <input className="pc-input" value={form.region} readOnly placeholder="Se completa automáticamente" />
      </Field>
      <Field label="Localidad" required error={errors.localidad}>
        <input className="pc-input" value={form.localidad} onChange={e => update('localidad', e.target.value)} placeholder="Nombre de la localidad" />
      </Field>
      <Field label="Colonia">
        <input className="pc-input" value={form.colonia} onChange={e => update('colonia', e.target.value)} placeholder="Opcional" />
      </Field>
      <Field label="Tipo de Brigada" required error={errors.tipoBrigada}>
        <select className="pc-select" value={form.tipoBrigada} onChange={e => update('tipoBrigada', e.target.value)}>
          <option value="">Selecciona…</option>
          {TIPOS_BRIGADA.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </Field>
      <Field label="Fecha de Conformación">
        <input type="date" className="pc-input" value={form.fechaConformacion} onChange={e => update('fechaConformacion', e.target.value)} />
      </Field>
      <Field label="Estatus" required error={errors.estatus}>
        <select className="pc-select" value={form.estatus} onChange={e => update('estatus', e.target.value)}>
          {ESTATUS_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </Field>
    </div>
  );
}

function StepIntegrantes({ form, update, toggleArrayField }) {
  const total = (Number(form.integrantesMujeres) || 0) + (Number(form.integrantesHombres) || 0);
  return (
    <div>
      <div className="pc-form-grid">
        <Field label="Mujeres"><input type="number" min="0" className="pc-input" value={form.integrantesMujeres} onChange={e => update('integrantesMujeres', e.target.value)} /></Field>
        <Field label="Hombres"><input type="number" min="0" className="pc-input" value={form.integrantesHombres} onChange={e => update('integrantesHombres', e.target.value)} /></Field>
        <Field label="Total"><input className="pc-input" value={total} readOnly /></Field>
      </div>
      <p className="pc-field-label" style={{ marginTop: 20, marginBottom: 8 }}>Grupos representados en la brigada</p>
      <div className="pc-chip-grid">
        {GRUPOS_VULNERABLES_BRIGADA.map(g => (
          <Chip key={g} label={g} selected={form.gruposVulnerables.includes(g)} onClick={() => toggleArrayField('gruposVulnerables', g)} />
        ))}
      </div>
    </div>
  );
}

function StepContacto({ form, update }) {
  return (
    <div>
      <div className="pc-form-grid">
        <Field label="Nombre del/de la Coordinador(a)"><input className="pc-input" value={form.coordinadorNombre} onChange={e => update('coordinadorNombre', e.target.value)} /></Field>
        <Field label="Teléfono"><input className="pc-input" value={form.coordinadorTelefono} onChange={e => update('coordinadorTelefono', e.target.value)} placeholder="228-000-0000" /></Field>
        <Field label="Correo"><input type="email" className="pc-input" value={form.coordinadorCorreo} onChange={e => update('coordinadorCorreo', e.target.value)} /></Field>
        <Field label="Punto de Reunión Comunitario"><input className="pc-input" value={form.puntoReunion} onChange={e => update('puntoReunion', e.target.value)} /></Field>
      </div>
      <div className="pc-note">
        <Info size={15} />
        <span>Estos son datos personales. Compártelos solo con quien tenga autorización para consultarlos.</span>
      </div>
    </div>
  );
}

function HazardCategoryPanel({ cat, riesgos, isOpen, onToggleOpen, onToggle }) {
  const Icon = cat.icon;
  const count = cat.items.filter(i => riesgos[i]?.frecuente).length;
  return (
    <div className="pc-accordion-item">
      <button type="button" className="pc-accordion-header" onClick={onToggleOpen}>
        <span className="pc-accordion-head-left">
          <span className="pc-hazard-icon"><Icon size={18} /></span>
          <span>{cat.label}</span>
        </span>
        <span className="pc-accordion-head-right">
          {count > 0 && <span className="pc-count-badge">{count}</span>}
          <ChevronRight size={18} className={`pc-chevron${isOpen ? ' is-open' : ''}`} />
        </span>
      </button>
      {isOpen && (
        <div className="pc-accordion-body">
          <div className="pc-hazard-table-head">
            <span>Fenómeno</span><span>Frecuente</span><span>Impacto</span>
          </div>
          {cat.items.map(item => {
            const v = riesgos[item] || { frecuente: false, impacto: false };
            return (
              <div className="pc-hazard-row" key={item}>
                <span className="pc-hazard-row-label">{item}</span>
                <button type="button" className={`pc-check${v.frecuente ? ' is-on' : ''}`} onClick={() => onToggle(item, 'frecuente')} aria-label={`${item} frecuente`} />
                <button type="button" className={`pc-check${v.impacto ? ' is-on' : ''}`} onClick={() => onToggle(item, 'impacto')} aria-label={`${item} impacto alto`} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StepRiesgos({ form, openCat, setOpenCat, toggleRiesgo }) {
  return (
    <div>
      <p className="pc-step-intro">Marca los fenómenos identificados en la comunidad y si representan un impacto alto.</p>
      {HAZARD_CATEGORIES.map(cat => (
        <HazardCategoryPanel
          key={cat.key}
          cat={cat}
          riesgos={form.riesgos}
          isOpen={openCat === cat.key}
          onToggleOpen={() => setOpenCat(openCat === cat.key ? null : cat.key)}
          onToggle={(item, k) => toggleRiesgo(item, k)}
        />
      ))}
    </div>
  );
}

function ResourceGroup({ title, items, selected, onToggle }) {
  return (
    <div className="pc-resource-group">
      <p className="pc-field-label" style={{ marginBottom: 8 }}>{title}</p>
      <div className="pc-chip-grid">
        {items.map(item => <Chip key={item} label={item} selected={selected.includes(item)} onClick={() => onToggle(item)} />)}
      </div>
    </div>
  );
}

function StepRecursos({ form, toggleArrayField }) {
  return (
    <div>
      <ResourceGroup title="Infraestructura Disponible" items={INFRA_ITEMS} selected={form.infraestructura} onToggle={v => toggleArrayField('infraestructura', v)} />
      <ResourceGroup title="Recursos Humanos Disponibles" items={RH_ITEMS} selected={form.recursosHumanos} onToggle={v => toggleArrayField('recursosHumanos', v)} />
      <ResourceGroup title="Equipamiento Disponible" items={EQUIP_ITEMS} selected={form.equipamiento} onToggle={v => toggleArrayField('equipamiento', v)} />
    </div>
  );
}

function StepObservaciones({ form, update }) {
  return (
    <div>
      <Field label="Observaciones generales">
        <textarea className="pc-textarea" rows={6} value={form.observaciones} onChange={e => update('observaciones', e.target.value)} placeholder="Notas adicionales sobre la brigada, la comunidad o la visita de campo…" />
      </Field>
      <div className="pc-note"><Info size={15} /><span>La carga de evidencia fotográfica se agregará en una siguiente versión.</span></div>
    </div>
  );
}

function StepRevision({ form }) {
  const total = (Number(form.integrantesMujeres) || 0) + (Number(form.integrantesHombres) || 0);
  const riesgosCount = Object.values(form.riesgos || {}).filter(v => v.frecuente).length;
  const recursosCount = (form.infraestructura?.length || 0) + (form.recursosHumanos?.length || 0) + (form.equipamiento?.length || 0);
  return (
    <div>
      <p className="pc-step-intro">Revisa la información antes de guardar.</p>
      <div className="pc-review-grid">
        <ReportRow label="Municipio" value={form.municipio || '—'} />
        <ReportRow label="Localidad" value={form.localidad || '—'} />
        <ReportRow label="Tipo de Brigada" value={form.tipoBrigada || '—'} />
        <ReportRow label="Estatus" value={STATUS_META[form.estatus]?.label || '—'} />
        <ReportRow label="Integrantes" value={String(total)} />
        <ReportRow label="Riesgos identificados" value={String(riesgosCount)} />
        <ReportRow label="Recursos marcados" value={String(recursosCount)} />
      </div>
    </div>
  );
}

function ConfirmationPanel({ mode, record, onView, onList, onNew }) {
  return (
    <div className="pc-card pc-confirmation">
      <div className="pc-confirmation-icon"><CheckCircle2 size={32} /></div>
      <h2>{mode === 'edit' ? 'Registro actualizado' : 'Registro guardado'}</h2>
      <p>Folio <strong>{record.folio}</strong> — {record.municipio}, {record.localidad}</p>
      <div className="pc-confirmation-actions">
        <button className="pc-btn pc-btn-primary" onClick={onView}><FileText size={16} /> Ver Reporte</button>
        {mode !== 'edit' && <button className="pc-btn pc-btn-ghost" onClick={onNew}><FilePlus size={16} /> Capturar Otra Brigada</button>}
        <button className="pc-btn pc-btn-ghost" onClick={onList}><ClipboardList size={16} /> {mode === 'edit' ? 'Volver a Registros' : 'Ir a Mis Registros'}</button>
      </div>
    </div>
  );
}

function CapturaWizard({ mode, initial, currentUser, existingCount, onCancel, onSaved, onDone }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(() => (initial ? { ...initial } : emptyRecord()));
  const [openCat, setOpenCat] = useState(HAZARD_CATEGORIES[0].key);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(null);

  function update(field, value) { setForm(f => ({ ...f, [field]: value })); }
  function toggleArrayField(field, value) {
    setForm(f => {
      const arr = f[field] || [];
      return { ...f, [field]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value] };
    });
  }
  function toggleRiesgo(item, key) {
    setForm(f => ({
      ...f,
      riesgos: {
        ...f.riesgos,
        [item]: { ...(f.riesgos[item] || { frecuente: false, impacto: false }), [key]: !((f.riesgos[item] || {})[key]) },
      },
    }));
  }
  function handleMunicipioChange(m) {
    setForm(f => ({ ...f, municipio: m, region: MUNICIPIO_REGION[m] || '' }));
  }
  function validateStep0() {
    const e = {};
    if (!form.municipio) e.municipio = 'Selecciona un municipio.';
    if (!form.localidad.trim()) e.localidad = 'Escribe la localidad.';
    if (!form.tipoBrigada) e.tipoBrigada = 'Selecciona el tipo de brigada.';
    if (!form.estatus) e.estatus = 'Selecciona un estatus.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  function goNext() {
    if (step === 0 && !validateStep0()) return;
    setStep(s => Math.min(s + 1, STEP_LABELS.length - 1));
  }
  function goBack() { setStep(s => Math.max(s - 1, 0)); }

  function handleSave() {
    if (!validateStep0()) { setStep(0); return; }
    const now = new Date().toISOString();
    const folio = form.folio || `BCPC-${new Date().getFullYear()}-${String(existingCount + 1).padStart(4, '0')}`;
    const finalRecord = {
      ...form,
      id: form.id || uid('rec'),
      folio,
      createdBy: form.createdBy || currentUser.username,
      createdByNombre: form.createdByNombre || currentUser.nombre,
      createdAt: form.createdAt || now,
      updatedAt: now,
    };
    onSaved(finalRecord);
    setConfirmed(finalRecord);
  }
  function resetForNew() {
    setForm(emptyRecord());
    setStep(0);
    setConfirmed(null);
    setErrors({});
  }

  if (confirmed) {
    return (
      <ConfirmationPanel
        mode={mode}
        record={confirmed}
        onView={() => onDone('view', confirmed.id)}
        onList={() => onDone('list', confirmed.id)}
        onNew={resetForNew}
      />
    );
  }

  return (
    <div>
      <div className="pc-wizard-head">
        <button className="pc-btn pc-btn-ghost pc-btn-sm" onClick={onCancel}><ArrowLeft size={15} /> Cancelar</button>
        <h2>{mode === 'edit' ? 'Editar Registro de Brigada' : 'Nueva Captura de Brigada'}</h2>
      </div>

      <div className="pc-steps">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className={`pc-step-dot${i === step ? ' is-active' : ''}${i < step ? ' is-done' : ''}`}>
            <span className="pc-step-num">{i + 1}</span>
            <span className="pc-step-label">{label}</span>
          </div>
        ))}
      </div>

      <div className="pc-card pc-wizard-body">
        {step === 0 && <StepUbicacion form={form} update={update} handleMunicipioChange={handleMunicipioChange} errors={errors} />}
        {step === 1 && <StepIntegrantes form={form} update={update} toggleArrayField={toggleArrayField} />}
        {step === 2 && <StepContacto form={form} update={update} />}
        {step === 3 && <StepRiesgos form={form} openCat={openCat} setOpenCat={setOpenCat} toggleRiesgo={toggleRiesgo} />}
        {step === 4 && <StepRecursos form={form} toggleArrayField={toggleArrayField} />}
        {step === 5 && <StepObservaciones form={form} update={update} />}
        {step === 6 && <StepRevision form={form} />}
      </div>

      <div className="pc-wizard-nav">
        <button className="pc-btn pc-btn-ghost" onClick={goBack} disabled={step === 0}><ChevronLeft size={16} /> Anterior</button>
        {step < STEP_LABELS.length - 1 ? (
          <button className="pc-btn pc-btn-primary" onClick={goNext}>Siguiente <ChevronRight size={16} /></button>
        ) : (
          <button className="pc-btn pc-btn-primary" onClick={handleSave}><Save size={16} /> Guardar Registro</button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   REGISTROS
   ========================================================================= */

function RegistrosList({ records, currentUser, canEdit, onView, onEdit, onNew }) {
  const [fMunicipio, setFMunicipio] = useState('');
  const [fEstatus, setFEstatus] = useState('');
  const [q, setQ] = useState('');

  const base = currentUser.rol === 'capturista' ? records.filter(r => r.createdBy === currentUser.username) : records;
  const municipiosPresentes = useMemo(() => Array.from(new Set(base.map(r => r.municipio).filter(Boolean))).sort(), [base]);

  const visible = useMemo(() => {
    let list = base;
    if (fMunicipio) list = list.filter(r => r.municipio === fMunicipio);
    if (fEstatus) list = list.filter(r => r.estatus === fEstatus);
    if (q.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter(r =>
        (r.localidad || '').toLowerCase().includes(needle) ||
        (r.colonia || '').toLowerCase().includes(needle) ||
        (r.folio || '').toLowerCase().includes(needle)
      );
    }
    return [...list].sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  }, [base, fMunicipio, fEstatus, q]);

  return (
    <div>
      <div className="pc-list-header">
        <SectionHeading title={currentUser.rol === 'capturista' ? 'Mis Registros' : 'Registros de Brigadas'} subtitle={`${visible.length} de ${base.length} registro(s)`} />
        {canEdit && <button className="pc-btn pc-btn-primary" onClick={onNew}><FilePlus size={16} /> Nueva Captura</button>}
      </div>

      <div className="pc-filter-bar">
        <div className="pc-search-wrap">
          <Search size={16} />
          <input className="pc-search-input" placeholder="Buscar por localidad, colonia o folio…" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <select className="pc-select pc-filter-select" value={fMunicipio} onChange={e => setFMunicipio(e.target.value)}>
          <option value="">Todos los municipios</option>
          {municipiosPresentes.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select className="pc-select pc-filter-select" value={fEstatus} onChange={e => setFEstatus(e.target.value)}>
          <option value="">Todos los estatus</option>
          {ESTATUS_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {visible.length === 0 ? (
        <EmptyState title="No se encontraron registros" text="Ajusta los filtros o crea una nueva captura." />
      ) : (
        <div className="pc-record-list">
          {visible.map(r => (
            <RecordCard
              key={r.id}
              record={r}
              onView={() => onView(r)}
              onEdit={() => onEdit(r)}
              canEdit={canEdit && r.createdBy === currentUser.username}
              showCapturista={currentUser.rol !== 'capturista'}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   REPORTE / IMPRESIÓN
   ========================================================================= */

function ReporteView({ record, onBack, onPrint, canEdit, onEdit }) {
  const totalIntegrantes = (Number(record.integrantesMujeres) || 0) + (Number(record.integrantesHombres) || 0);
  const riesgosActivos = Object.entries(record.riesgos || {}).filter(([, v]) => v.frecuente).map(([k]) => k);

  return (
    <div>
      <div className="no-print pc-report-toolbar">
        <button className="pc-btn pc-btn-ghost" onClick={onBack}><ArrowLeft size={16} /> Volver</button>
        <div className="pc-report-toolbar-actions">
          {canEdit && <button className="pc-btn pc-btn-ghost" onClick={onEdit}><Pencil size={16} /> Editar</button>}
          <button className="pc-btn pc-btn-primary" onClick={onPrint}><Printer size={16} /> Imprimir / Guardar PDF</button>
        </div>
      </div>

      <div className="pc-report print-area">
        <div className="pc-report-head">
          <div className="pc-logo-slot small">LOGO PC</div>
          <div className="pc-report-head-text">
            <div className="pc-report-eyebrow">Sistema de Brigadas Comunitarias de Protección Civil</div>
            <div className="pc-report-title">Estado de Veracruz</div>
          </div>
          <div className="pc-logo-slot small">LOGO GOB. VER.</div>
        </div>

        <div className="pc-report-meta">
          <div><span>Folio</span><strong>{record.folio}</strong></div>
          <div><span>Estatus</span><strong>{STATUS_META[record.estatus]?.label}</strong></div>
          <div><span>Generado</span><strong>{formatFecha(new Date().toISOString())}</strong></div>
        </div>

        <ReportSection title="Ubicación">
          <ReportRow label="Municipio" value={record.municipio} />
          <ReportRow label="Región SPC" value={record.region} />
          <ReportRow label="Localidad" value={record.localidad} />
          <ReportRow label="Colonia" value={record.colonia || '—'} />
        </ReportSection>

        <ReportSection title="Datos de la Brigada">
          <ReportRow label="Tipo de Brigada" value={record.tipoBrigada} />
          <ReportRow label="Fecha de Conformación" value={formatFecha(record.fechaConformacion)} />
          <ReportRow label="Integrantes" value={`${totalIntegrantes} (${record.integrantesMujeres || 0} mujeres · ${record.integrantesHombres || 0} hombres)`} />
          <ReportRow label="Grupos representados" value={(record.gruposVulnerables || []).join(', ') || '—'} />
        </ReportSection>

        <ReportSection title="Contacto de la Brigada">
          <ReportRow label="Coordinador(a)" value={record.coordinadorNombre || '—'} />
          <ReportRow label="Teléfono" value={record.coordinadorTelefono || '—'} />
          <ReportRow label="Punto de Reunión" value={record.puntoReunion || '—'} />
        </ReportSection>

        <ReportSection title="Diagnóstico de Riesgos Identificados">
          {riesgosActivos.length === 0 ? (
            <p className="pc-report-muted">No se identificaron riesgos frecuentes.</p>
          ) : (
            <ul className="pc-report-list">
              {riesgosActivos.map(r => <li key={r}>{r}{record.riesgos[r].impacto ? ' — impacto alto' : ''}</li>)}
            </ul>
          )}
        </ReportSection>

        <ReportSection title="Recursos y Capacidades Disponibles">
          <ReportRow label="Infraestructura" value={(record.infraestructura || []).join(', ') || '—'} />
          <ReportRow label="Recursos Humanos" value={(record.recursosHumanos || []).join(', ') || '—'} />
          <ReportRow label="Equipamiento" value={(record.equipamiento || []).join(', ') || '—'} />
        </ReportSection>

        {record.observaciones && (
          <ReportSection title="Observaciones">
            <p className="pc-report-text">{record.observaciones}</p>
          </ReportSection>
        )}

        <div className="pc-report-footer">
          <div className="pc-sign-line"><span>Firma de quien captura</span></div>
          <div className="pc-sign-line"><span>Firma de validación (Administrador/a)</span></div>
        </div>
        <div className="pc-report-fineprint">Documento generado por el Sistema de Brigadas Comunitarias de Protección Civil · Capturado por {record.createdByNombre} · Este documento es un prototipo de demostración.</div>
      </div>
    </div>
  );
}

/* =========================================================================
   PANEL DE ADMINISTRADOR
   ========================================================================= */

function PanelAdmin({ records }) {
  const stats = useMemo(() => {
    const total = records.length;
    const integrantes = records.reduce((s, r) => s + (Number(r.integrantesMujeres) || 0) + (Number(r.integrantesHombres) || 0), 0);
    const municipios = new Set(records.map(r => r.municipio).filter(Boolean)).size;

    const estatusCount = {};
    ESTATUS_OPTS.forEach(o => { estatusCount[o.value] = 0; });
    records.forEach(r => { if (estatusCount[r.estatus] !== undefined) estatusCount[r.estatus]++; });
    const estatusData = ESTATUS_OPTS.map(o => ({
      name: o.label,
      value: estatusCount[o.value],
      fill: STATUS_META[o.value].tone === 'green' ? 'var(--pc-green)' : STATUS_META[o.value].tone === 'red' ? 'var(--pc-red)' : 'var(--pc-amber)',
    }));

    const hazardCount = {};
    HAZARD_CATEGORIES.forEach(cat => cat.items.forEach(item => { hazardCount[item] = 0; }));
    records.forEach(r => {
      Object.entries(r.riesgos || {}).forEach(([item, v]) => { if (v.frecuente) hazardCount[item] = (hazardCount[item] || 0) + 1; });
    });
    const hazardData = Object.entries(hazardCount)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .filter(d => d.value > 0)
      .slice(0, 7);

    return { total, integrantes, municipios, estatusData, hazardData };
  }, [records]);

  return (
    <div>
      <SectionHeading title="Panel de Reportes" subtitle="Resumen de la información capturada por las y los capturistas." />
      <div className="pc-stat-grid">
        <StatCard icon={ClipboardList} label="Brigadas Registradas" value={stats.total} />
        <StatCard icon={Users} label="Integrantes Totales" value={stats.integrantes} />
        <StatCard icon={MapPin} label="Municipios con Brigada" value={stats.municipios} />
      </div>

      <div className="pc-panel-grid">
        <div className="pc-card">
          <h3 className="pc-card-title">Brigadas por Estatus</h3>
          {stats.total === 0 ? <EmptyState title="Sin datos aún" text="Los reportes aparecerán cuando existan registros." /> : (
            <div style={{ height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.estatusData} margin={{ left: 0, right: 12, top: 8, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--pc-line)" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--pc-ink-soft)' }} interval={0} angle={-25} textAnchor="end" height={70} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: 'var(--pc-ink-soft)' }} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {stats.estatusData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="pc-card">
          <h3 className="pc-card-title">Riesgos Más Reportados</h3>
          {stats.hazardData.length === 0 ? <EmptyState title="Sin riesgos identificados" text="Aparecerán conforme se capturen diagnósticos." /> : (
            <div style={{ height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.hazardData} layout="vertical" margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--pc-line)" />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: 'var(--pc-ink-soft)' }} />
                  <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 11, fill: 'var(--pc-ink-soft)' }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="var(--pc-orange-600)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   USUARIOS (ADMINISTRADOR SENIOR)
   ========================================================================= */

function UsuariosAdmin({ users, currentUser, onSave, onToggleActive }) {
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState(emptyUserForm());
  const [error, setError] = useState('');

  function openNew() { setEditingUser(null); setForm(emptyUserForm()); setError(''); setShowForm(true); }
  function openEdit(u) { setEditingUser(u); setForm({ username: u.username, nombre: u.nombre, rol: u.rol, password: '' }); setError(''); setShowForm(true); }
  function close() { setShowForm(false); setError(''); }

  function submit(e) {
    e.preventDefault();
    if (!form.username.trim() || !form.nombre.trim()) { setError('Completa usuario y nombre.'); return; }
    const dupe = users.find(u => u.username.toLowerCase() === form.username.trim().toLowerCase() && u.id !== (editingUser && editingUser.id));
    if (dupe) { setError('Ese nombre de usuario ya existe.'); return; }
    if (!editingUser && !form.password.trim()) { setError('Define una contraseña temporal.'); return; }
    const record = editingUser
      ? { ...editingUser, nombre: form.nombre.trim(), rol: form.rol, ...(form.password.trim() ? { password: form.password.trim() } : {}) }
      : { id: uid('u'), username: form.username.trim(), nombre: form.nombre.trim(), rol: form.rol, password: form.password.trim(), activo: true };
    onSave(record);
    close();
  }

  return (
    <div>
      <div className="pc-list-header">
        <SectionHeading title="Usuarios del Sistema" subtitle={`${users.length} cuenta(s) registrada(s)`} />
        <button type="button" className="pc-btn pc-btn-primary" onClick={openNew}><UserPlus size={16} /> Nuevo Usuario</button>
      </div>

      <div className="pc-note pc-note-warning">
        <Info size={15} />
        <span>Esta es una demostración: las contraseñas se guardan sin cifrar. Un sistema en producción necesita autenticación real en un servidor seguro.</span>
      </div>

      <div className="pc-table-wrap">
        <table className="pc-table">
          <thead>
            <tr><th>Usuario</th><th>Nombre</th><th>Rol</th><th>Estado</th><th></th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td className="pc-mono">{u.username}</td>
                <td>{u.nombre}</td>
                <td>{ROLE_META[u.rol]?.label || u.rol}</td>
                <td><Badge tone={u.activo ? 'green' : 'red'}>{u.activo ? 'Activo' : 'Inactivo'}</Badge></td>
                <td className="pc-table-actions">
                  <button type="button" className="pc-icon-btn" onClick={() => openEdit(u)} title="Editar"><Pencil size={15} /></button>
                  <button
                    type="button"
                    className="pc-icon-btn"
                    onClick={() => onToggleActive(u.id)}
                    disabled={u.id === currentUser.id}
                    title={u.id === currentUser.id ? 'No puedes desactivar tu propia cuenta' : (u.activo ? 'Desactivar' : 'Activar')}
                  >
                    {u.activo ? <UserX size={15} /> : <UserCheck size={15} />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="pc-modal-backdrop" onClick={close}>
          <div className="pc-modal" onClick={e => e.stopPropagation()}>
            <div className="pc-modal-head">
              <h3>{editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}</h3>
              <button type="button" className="pc-icon-btn" onClick={close}><X size={18} /></button>
            </div>
            <form onSubmit={submit} className="pc-modal-body">
              <Field label="Usuario">
                <input className="pc-input" value={form.username} disabled={!!editingUser} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} />
              </Field>
              <Field label="Nombre completo">
                <input className="pc-input" value={form.nombre} onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))} />
              </Field>
              <Field label="Rol">
                <select className="pc-select" value={form.rol} onChange={e => setForm(f => ({ ...f, rol: e.target.value }))}>
                  {Object.entries(ROLE_META).map(([value, meta]) => <option key={value} value={value}>{meta.label}</option>)}
                </select>
              </Field>
              <Field label={editingUser ? 'Nueva contraseña (opcional)' : 'Contraseña temporal'}>
                <input className="pc-input" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder={editingUser ? 'Dejar en blanco para no cambiar' : ''} />
              </Field>
              {error && <div className="pc-form-error"><AlertTriangle size={15} /> {error}</div>}
              <div className="pc-modal-actions">
                <button type="button" className="pc-btn pc-btn-ghost" onClick={close}>Cancelar</button>
                <button type="submit" className="pc-btn pc-btn-primary"><Save size={16} /> Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   APP PRINCIPAL
   ========================================================================= */

export default function App() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [records, setRecords] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('inicio');
  const [selectedRecordId, setSelectedRecordId] = useState(null);
  const [editingRecord, setEditingRecord] = useState(null);
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    let mounted = true;
    (async () => {
      let u = null, r = null;
      try {
        const res = await window.storage.get('bcpc_users', false);
        u = res && res.value ? JSON.parse(res.value) : null;
      } catch (e) { u = null; }
      if (!Array.isArray(u) || u.length === 0) {
        u = DEMO_USERS;
        await persistUsersOnly(u);
      }
      try {
        const res2 = await window.storage.get('bcpc_records', false);
        r = res2 && res2.value ? JSON.parse(res2.value) : null;
      } catch (e) { r = null; }
      if (!Array.isArray(r)) {
        r = SAMPLE_RECORDS;
        await persistRecordsOnly(r);
      }
      if (mounted) { setUsers(u); setRecords(r); setLoading(false); }
    })();
    return () => { mounted = false; };
  }, []);

  function navigate(v) { setEditingRecord(null); setView(v); }
  function viewRecord(r) { setSelectedRecordId(r.id); setView('detalle'); }
  function startEdit(r) { setEditingRecord(r); setView('nueva_captura'); }
  function startNew() { setEditingRecord(null); setView('nueva_captura'); }

  function handleLogin(username, password) {
    const found = users.find(u => u.username.toLowerCase() === username.trim().toLowerCase());
    if (!found || found.password !== password) { setLoginError('Usuario o contraseña incorrectos.'); return; }
    if (!found.activo) { setLoginError('Este usuario está desactivado. Contacta a un administrador senior.'); return; }
    setLoginError('');
    const { password: _pw, ...safeUser } = found;
    setCurrentUser(safeUser);
    setView('inicio');
  }
  function handleLogout() {
    setCurrentUser(null); setView('inicio'); setEditingRecord(null); setSelectedRecordId(null);
  }
  function handleSaveRecord(record) {
    setRecords(prev => {
      const exists = prev.some(r => r.id === record.id);
      const next = exists ? prev.map(r => (r.id === record.id ? record : r)) : [...prev, record];
      persistRecordsOnly(next);
      return next;
    });
  }
  function handleUserSave(u) {
    setUsers(prev => {
      const exists = prev.some(x => x.id === u.id);
      const next = exists ? prev.map(x => (x.id === u.id ? u : x)) : [...prev, u];
      persistUsersOnly(next);
      return next;
    });
  }
  function handleToggleActive(id) {
    setUsers(prev => {
      const next = prev.map(u => (u.id === id ? { ...u, activo: !u.activo } : u));
      persistUsersOnly(next);
      return next;
    });
  }

  const selectedRecord = records.find(r => r.id === selectedRecordId) || null;
  const canEditRecords = !!(currentUser && currentUser.rol === 'capturista');

  if (loading) {
    return (
      <div className="pc-root">
        <GlobalStyle />
        <div className="pc-loading-screen">
          <Loader2 className="pc-spin" size={30} />
          <span>Cargando información…</span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="pc-root">
        <GlobalStyle />
        <LoginScreen onLogin={handleLogin} error={loginError} />
      </div>
    );
  }

  return (
    <div className="pc-root">
      <GlobalStyle />
      <AppShell user={currentUser} view={view} setView={navigate} onLogout={handleLogout}>
        {view === 'inicio' && (
          <InicioView user={currentUser} records={records} onView={viewRecord} onNewRecord={startNew} onSeeAll={() => setView('registros')} />
        )}
        {view === 'nueva_captura' && (
          <CapturaWizard
            mode={editingRecord ? 'edit' : 'new'}
            initial={editingRecord}
            currentUser={currentUser}
            existingCount={records.length}
            onCancel={() => navigate(editingRecord ? 'registros' : 'inicio')}
            onSaved={handleSaveRecord}
            onDone={(action, id) => {
              setEditingRecord(null);
              if (action === 'view') { setSelectedRecordId(id); setView('detalle'); }
              else if (action === 'list') { setView('registros'); }
            }}
          />
        )}
        {view === 'registros' && (
          <RegistrosList records={records} currentUser={currentUser} canEdit={canEditRecords} onView={viewRecord} onEdit={startEdit} onNew={startNew} />
        )}
        {view === 'detalle' && selectedRecord && (
          <ReporteView
            record={selectedRecord}
            onBack={() => setView('registros')}
            onPrint={() => window.print()}
            canEdit={canEditRecords && selectedRecord.createdBy === currentUser.username}
            onEdit={() => startEdit(selectedRecord)}
          />
        )}
        {view === 'detalle' && !selectedRecord && (
          <EmptyState title="Registro no encontrado" text="Vuelve a la lista de registros." />
        )}
        {view === 'panel' && currentUser.rol !== 'capturista' && (
          <PanelAdmin records={records} />
        )}
        {view === 'usuarios' && currentUser.rol === 'administrador_senior' && (
          <UsuariosAdmin users={users} currentUser={currentUser} onSave={handleUserSave} onToggleActive={handleToggleActive} />
        )}
      </AppShell>
    </div>
  );
}
