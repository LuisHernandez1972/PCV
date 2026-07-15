import React, { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight, Check, Plus, Trash2 } from 'lucide-react'
import { Field, ComboboxBusqueda, ChecklistGrid } from './ui.jsx'
import { MUNICIPIOS, buscaLocalidades, regionDeMunicipio } from '../data/geoVeracruz.js'
import {
  CATEGORIAS_RIESGO, INFRAESTRUCTURA_DISPONIBLE, RECURSOS_HUMANOS_DISPONIBLES,
  EQUIPAMIENTO_DISPONIBLE, GRUPOS_DEMOGRAFICOS, TIPOS_BRIGADA,
} from '../data/catalogos.js'

const PASOS = [
  'Ubicación', 'Brigada', 'Integrantes', 'Riesgos', 'Recursos', 'Contacto', 'Revisión',
]

function estadoInicial() {
  const demografia = {}
  GRUPOS_DEMOGRAFICOS.forEach((g) => { demografia[g.clave] = { mujeres: '', hombres: '' } })
  const riesgos = {}
  CATEGORIAS_RIESGO.forEach((c) => { riesgos[c.clave] = {} })
  return {
    municipio: '', localidad: '', colonia: '', ambito: 'Rural', prioritario: 'No', lat: '', lon: '',
    tipoBrigada: 'Comunitaria', formaParteMulticomunitaria: false, fechaConformacion: '',
    forestales: false, activa: true, anioRegistro: new Date().getFullYear(),
    integrantesMujeres: '', integrantesHombres: '',
    demografia, incluyente: false,
    riesgos, infraestructura: {}, recursosHumanos: {}, equipamiento: {},
    coordinador: { nombre: '', telefono: '', email: '' },
    brigadistas: [{ nombre: '', telefono: '', email: '' }],
    vocales: [{ nombre: '', telefono: '' }],
    planEmergencia: false, fechaPlanEmergencia: '',
    planEvacuacion: false, fechaPlanEvacuacion: '',
    capacitacion: false, fechaCapacitacion: '',
    observaciones: '',
  }
}

export default function CapturaWizard({ onGuardar, onCancelar, registroInicial }) {
  const [paso, setPaso] = useState(0)
  const [datos, setDatos] = useState(() => registroInicial || estadoInicial())

  function actualiza(patch) {
    setDatos((d) => ({ ...d, ...patch }))
  }

  const puedeAvanzar = useMemo(() => {
    if (paso === 0) return !!datos.municipio && !!datos.localidad
    return true
  }, [paso, datos])

  function siguiente() {
    if (paso < PASOS.length - 1) setPaso(paso + 1)
  }
  function anterior() {
    if (paso > 0) setPaso(paso - 1)
  }
  function guardar() {
    onGuardar(datos)
  }

  return (
    <div>
      <div className="pc-wizard-steps">
        {PASOS.map((p, i) => (
          <button
            key={p}
            className={`pc-wizard-step${i === paso ? ' active' : ''}${i < paso ? ' done' : ''}`}
            onClick={() => setPaso(i)}
          >
            {i < paso ? <Check size={12} /> : i + 1}. {p}
          </button>
        ))}
      </div>

      <div className="pc-card">
        {paso === 0 && <PasoUbicacion datos={datos} actualiza={actualiza} />}
        {paso === 1 && <PasoBrigada datos={datos} actualiza={actualiza} />}
        {paso === 2 && <PasoIntegrantes datos={datos} actualiza={actualiza} />}
        {paso === 3 && <PasoRiesgos datos={datos} actualiza={actualiza} />}
        {paso === 4 && <PasoRecursos datos={datos} actualiza={actualiza} />}
        {paso === 5 && <PasoContacto datos={datos} actualiza={actualiza} />}
        {paso === 6 && <PasoRevision datos={datos} />}

        <div className="pc-wizard-nav">
          <div>
            {paso === 0 ? (
              <button className="pc-btn pc-btn-ghost" onClick={onCancelar}>Cancelar</button>
            ) : (
              <button className="pc-btn pc-btn-ghost" onClick={anterior}><ChevronLeft size={16} /> Anterior</button>
            )}
          </div>
          {paso < PASOS.length - 1 ? (
            <button className="pc-btn pc-btn-navy" disabled={!puedeAvanzar} onClick={siguiente}>
              Siguiente <ChevronRight size={16} />
            </button>
          ) : (
            <button className="pc-btn pc-btn-primary" onClick={guardar}>
              <Check size={16} /> Guardar brigada
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Paso 1: Ubicación ---------------- */
function PasoUbicacion({ datos, actualiza }) {
  const opcionesMunicipio = useMemo(
    () => MUNICIPIOS.map((m) => ({ value: m.nombre, label: m.nombre })),
    []
  )

  const opcionesLocalidad = useMemo(() => {
    if (!datos.municipio) return []
    // sin límite real: el combobox ya recorta a 50 resultados visibles tras filtrar por texto
    return buscaLocalidades('', datos.municipio, 5000).map((l) => ({ value: l.loc, label: l.loc }))
  }, [datos.municipio])

  const region = regionDeMunicipio(datos.municipio)

  return (
    <div>
      <div className="pc-wizard-section-title">Ubicación de la brigada</div>
      <div className="pc-wizard-section-sub">Municipio y localidad tomados del catálogo oficial INEGI / SPC.</div>

      <div className="pc-row">
        <Field label="Municipio *">
          <ComboboxBusqueda
            valor={datos.municipio}
            onChange={(v) => actualiza({ municipio: v, localidad: '' })}
            opciones={opcionesMunicipio}
            placeholder="Buscar municipio…"
          />
        </Field>
        <Field label="Región (automática)">
          <input className="pc-input" value={region || '—'} disabled />
        </Field>
      </div>

      <div className="pc-row">
        <Field label="Localidad *" hint={!datos.municipio ? 'Primero elige un municipio' : undefined}>
          <ComboboxBusqueda
            valor={datos.localidad}
            onChange={(v) => actualiza({ localidad: v })}
            opciones={opcionesLocalidad}
            placeholder="Buscar localidad…"
            disabled={!datos.municipio}
          />
        </Field>
        <Field label="Colonia (si aplica)">
          <input className="pc-input" value={datos.colonia} onChange={(e) => actualiza({ colonia: e.target.value })} placeholder="Colonia" />
        </Field>
      </div>

      <div className="pc-row">
        <Field label="Ámbito">
          <select className="pc-select" value={datos.ambito} onChange={(e) => actualiza({ ambito: e.target.value })}>
            <option>Rural</option>
            <option>Urbano</option>
          </select>
        </Field>
        <Field label="¿Localidad prioritaria?">
          <select className="pc-select" value={datos.prioritario} onChange={(e) => actualiza({ prioritario: e.target.value })}>
            <option>No</option>
            <option>Sí</option>
          </select>
        </Field>
      </div>

      <div className="pc-row">
        <Field label="Latitud (opcional)">
          <input className="pc-input" value={datos.lat} onChange={(e) => actualiza({ lat: e.target.value })} placeholder="19.5586" />
        </Field>
        <Field label="Longitud (opcional)">
          <input className="pc-input" value={datos.lon} onChange={(e) => actualiza({ lon: e.target.value })} placeholder="-97.0145" />
        </Field>
      </div>
    </div>
  )
}

/* ---------------- Paso 2: Datos de la brigada ---------------- */
function PasoBrigada({ datos, actualiza }) {
  return (
    <div>
      <div className="pc-wizard-section-title">Datos de la brigada</div>
      <div className="pc-wizard-section-sub">Tipo, estatus y fecha de conformación.</div>

      <div className="pc-row">
        <Field label="Tipo de brigada">
          <select className="pc-select" value={datos.tipoBrigada} onChange={(e) => actualiza({ tipoBrigada: e.target.value })}>
            {TIPOS_BRIGADA.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Año de registro">
          <input type="number" className="pc-input" value={datos.anioRegistro} onChange={(e) => actualiza({ anioRegistro: e.target.value })} />
        </Field>
      </div>

      <div className="pc-row">
        <Field label="Fecha de conformación">
          <input type="date" className="pc-input" value={datos.fechaConformacion} onChange={(e) => actualiza({ fechaConformacion: e.target.value })} />
        </Field>
      </div>

      <label className="pc-checkbox-row">
        <input type="checkbox" checked={datos.activa} onChange={(e) => actualiza({ activa: e.target.checked })} /> Brigada activa
      </label>
      <label className="pc-checkbox-row">
        <input type="checkbox" checked={datos.forestales} onChange={(e) => actualiza({ forestales: e.target.checked })} /> Brigada forestal
      </label>
      <label className="pc-checkbox-row">
        <input type="checkbox" checked={datos.formaParteMulticomunitaria} onChange={(e) => actualiza({ formaParteMulticomunitaria: e.target.checked })} />
        Forma parte de una brigada multicomunitaria
      </label>
    </div>
  )
}

/* ---------------- Paso 3: Integrantes ---------------- */
function PasoIntegrantes({ datos, actualiza }) {
  function actualizaDemografia(clave, campo, valor) {
    actualiza({ demografia: { ...datos.demografia, [clave]: { ...datos.demografia[clave], [campo]: valor } } })
  }

  const totalIntegrantes = (Number(datos.integrantesMujeres) || 0) + (Number(datos.integrantesHombres) || 0)

  return (
    <div>
      <div className="pc-wizard-section-title">Integrantes de la brigada</div>
      <div className="pc-wizard-section-sub">Total de integrantes y desglose por grupo poblacional.</div>

      <div className="pc-row">
        <Field label="Mujeres">
          <input type="number" min="0" className="pc-input" value={datos.integrantesMujeres} onChange={(e) => actualiza({ integrantesMujeres: e.target.value })} />
        </Field>
        <Field label="Hombres">
          <input type="number" min="0" className="pc-input" value={datos.integrantesHombres} onChange={(e) => actualiza({ integrantesHombres: e.target.value })} />
        </Field>
        <Field label="Total">
          <input className="pc-input" value={totalIntegrantes} disabled />
        </Field>
      </div>

      <div className="pc-card-title" style={{ marginTop: 10 }}>Desglose por grupo poblacional</div>
      <table className="pc-demo-table">
        <thead>
          <tr><th>Grupo</th><th>Mujeres</th><th>Hombres</th></tr>
        </thead>
        <tbody>
          {GRUPOS_DEMOGRAFICOS.map((g) => (
            <tr key={g.clave}>
              <td>{g.nombre}</td>
              <td><input type="number" min="0" className="pc-input" value={datos.demografia[g.clave]?.mujeres ?? ''} onChange={(e) => actualizaDemografia(g.clave, 'mujeres', e.target.value)} /></td>
              <td><input type="number" min="0" className="pc-input" value={datos.demografia[g.clave]?.hombres ?? ''} onChange={(e) => actualizaDemografia(g.clave, 'hombres', e.target.value)} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <label className="pc-checkbox-row" style={{ marginTop: 10 }}>
        <input type="checkbox" checked={datos.incluyente} onChange={(e) => actualiza({ incluyente: e.target.checked })} />
        Brigada incluyente (participación de personas con discapacidad, diversidad sexual, pueblos originarios u otro grupo prioritario)
      </label>
    </div>
  )
}

/* ---------------- Paso 4: Diagnóstico de riesgos ---------------- */
function PasoRiesgos({ datos, actualiza }) {
  const [abierta, setAbierta] = useState(CATEGORIAS_RIESGO[0].clave)

  function toggleFenomeno(catClave, fenomeno) {
    const catActual = datos.riesgos[catClave] || {}
    actualiza({
      riesgos: { ...datos.riesgos, [catClave]: { ...catActual, [fenomeno]: !catActual[fenomeno] } },
    })
  }

  return (
    <div>
      <div className="pc-wizard-section-title">Diagnóstico de riesgos</div>
      <div className="pc-wizard-section-sub">Marca los fenómenos identificados en la localidad, por categoría.</div>

      {CATEGORIAS_RIESGO.map((cat) => {
        const seleccionados = datos.riesgos[cat.clave] || {}
        const nMarcados = Object.values(seleccionados).filter(Boolean).length
        return (
          <div key={cat.clave} className="pc-risk-category">
            <div className="pc-risk-category-head" onClick={() => setAbierta(abierta === cat.clave ? null : cat.clave)} style={{ cursor: 'pointer' }}>
              <strong style={{ color: cat.color }}>{cat.nombre}</strong>
              <span style={{ fontSize: 12, color: 'var(--pc-text-muted)' }}>{nMarcados} de {cat.fenomenos.length} marcados</span>
            </div>
            {abierta === cat.clave && (
              <div className="pc-risk-phenomena-grid">
                {cat.fenomenos.map((f) => (
                  <label key={f} className="pc-checkbox-row">
                    <input type="checkbox" checked={!!seleccionados[f]} onChange={() => toggleFenomeno(cat.clave, f)} />
                    {f}
                  </label>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ---------------- Paso 5: Recursos e infraestructura ---------------- */
function PasoRecursos({ datos, actualiza }) {
  function toggle(campo, item) {
    actualiza({ [campo]: { ...datos[campo], [item]: !datos[campo][item] } })
  }

  return (
    <div>
      <div className="pc-wizard-section-title">Infraestructura y recursos disponibles</div>
      <div className="pc-wizard-section-sub">Marca lo que la localidad tiene disponible para atender una emergencia.</div>

      <div className="pc-card-title">Infraestructura comunitaria</div>
      <ChecklistGrid items={INFRAESTRUCTURA_DISPONIBLE} seleccionados={datos.infraestructura} onToggle={(i) => toggle('infraestructura', i)} />

      <div className="pc-card-title" style={{ marginTop: 18 }}>Recursos humanos</div>
      <ChecklistGrid items={RECURSOS_HUMANOS_DISPONIBLES} seleccionados={datos.recursosHumanos} onToggle={(i) => toggle('recursosHumanos', i)} />

      <div className="pc-card-title" style={{ marginTop: 18 }}>Equipamiento</div>
      <ChecklistGrid items={EQUIPAMIENTO_DISPONIBLE} seleccionados={datos.equipamiento} onToggle={(i) => toggle('equipamiento', i)} />
    </div>
  )
}

/* ---------------- Paso 6: Coordinación y contacto ---------------- */
function PasoContacto({ datos, actualiza }) {
  function actualizaCoordinador(campo, valor) {
    actualiza({ coordinador: { ...datos.coordinador, [campo]: valor } })
  }
  function actualizaLista(campo, idx, subcampo, valor) {
    const lista = [...datos[campo]]
    lista[idx] = { ...lista[idx], [subcampo]: valor }
    actualiza({ [campo]: lista })
  }
  function agregar(campo, max, plantilla) {
    if (datos[campo].length >= max) return
    actualiza({ [campo]: [...datos[campo], plantilla] })
  }
  function quitar(campo, idx) {
    const lista = datos[campo].filter((_, i) => i !== idx)
    actualiza({ [campo]: lista })
  }

  return (
    <div>
      <div className="pc-wizard-section-title">Coordinación y contacto</div>
      <div className="pc-wizard-section-sub">Estos datos son personales — solo captúralos con el consentimiento de cada persona.</div>

      <div className="pc-card-title">Coordinación de la brigada</div>
      <div className="pc-row">
        <Field label="Nombre"><input className="pc-input" value={datos.coordinador.nombre} onChange={(e) => actualizaCoordinador('nombre', e.target.value)} /></Field>
        <Field label="Teléfono"><input className="pc-input" value={datos.coordinador.telefono} onChange={(e) => actualizaCoordinador('telefono', e.target.value)} /></Field>
        <Field label="Correo (opcional)"><input className="pc-input" value={datos.coordinador.email} onChange={(e) => actualizaCoordinador('email', e.target.value)} /></Field>
      </div>

      <div className="pc-card-title" style={{ marginTop: 14 }}>Brigadistas comunitarios (hasta 4)</div>
      {datos.brigadistas.map((b, i) => (
        <div className="pc-row" key={i} style={{ alignItems: 'center' }}>
          <Field label={`Nombre ${i + 1}`}><input className="pc-input" value={b.nombre} onChange={(e) => actualizaLista('brigadistas', i, 'nombre', e.target.value)} /></Field>
          <Field label="Teléfono"><input className="pc-input" value={b.telefono} onChange={(e) => actualizaLista('brigadistas', i, 'telefono', e.target.value)} /></Field>
          <Field label="Correo"><input className="pc-input" value={b.email} onChange={(e) => actualizaLista('brigadistas', i, 'email', e.target.value)} /></Field>
          {datos.brigadistas.length > 1 && (
            <button className="pc-btn pc-btn-ghost pc-btn-sm" style={{ marginBottom: 14 }} onClick={() => quitar('brigadistas', i)}><Trash2 size={14} /></button>
          )}
        </div>
      ))}
      {datos.brigadistas.length < 4 && (
        <button className="pc-btn pc-btn-ghost pc-btn-sm" onClick={() => agregar('brigadistas', 4, { nombre: '', telefono: '', email: '' })}>
          <Plus size={14} /> Agregar brigadista
        </button>
      )}

      <div className="pc-card-title" style={{ marginTop: 18 }}>Vocales de la brigada (hasta 2)</div>
      {datos.vocales.map((v, i) => (
        <div className="pc-row" key={i} style={{ alignItems: 'center' }}>
          <Field label={`Nombre ${i + 1}`}><input className="pc-input" value={v.nombre} onChange={(e) => actualizaLista('vocales', i, 'nombre', e.target.value)} /></Field>
          <Field label="Teléfono"><input className="pc-input" value={v.telefono} onChange={(e) => actualizaLista('vocales', i, 'telefono', e.target.value)} /></Field>
          {datos.vocales.length > 1 && (
            <button className="pc-btn pc-btn-ghost pc-btn-sm" style={{ marginBottom: 14 }} onClick={() => quitar('vocales', i)}><Trash2 size={14} /></button>
          )}
        </div>
      ))}
      {datos.vocales.length < 2 && (
        <button className="pc-btn pc-btn-ghost pc-btn-sm" onClick={() => agregar('vocales', 2, { nombre: '', telefono: '' })}>
          <Plus size={14} /> Agregar vocal
        </button>
      )}

      <div className="pc-card-title" style={{ marginTop: 18 }}>Plan comunitario</div>
      <div className="pc-row">
        <div>
          <label className="pc-checkbox-row"><input type="checkbox" checked={datos.planEmergencia} onChange={(e) => actualiza({ planEmergencia: e.target.checked })} /> Cuenta con plan de emergencia</label>
          {datos.planEmergencia && <input type="date" className="pc-input" value={datos.fechaPlanEmergencia} onChange={(e) => actualiza({ fechaPlanEmergencia: e.target.value })} />}
        </div>
        <div>
          <label className="pc-checkbox-row"><input type="checkbox" checked={datos.planEvacuacion} onChange={(e) => actualiza({ planEvacuacion: e.target.checked })} /> Cuenta con plan de evacuación</label>
          {datos.planEvacuacion && <input type="date" className="pc-input" value={datos.fechaPlanEvacuacion} onChange={(e) => actualiza({ fechaPlanEvacuacion: e.target.value })} />}
        </div>
        <div>
          <label className="pc-checkbox-row"><input type="checkbox" checked={datos.capacitacion} onChange={(e) => actualiza({ capacitacion: e.target.checked })} /> Recibió capacitación</label>
          {datos.capacitacion && <input type="date" className="pc-input" value={datos.fechaCapacitacion} onChange={(e) => actualiza({ fechaCapacitacion: e.target.value })} />}
        </div>
      </div>

      <Field label="Observaciones">
        <textarea className="pc-textarea" value={datos.observaciones} onChange={(e) => actualiza({ observaciones: e.target.value })} placeholder="Notas adicionales sobre la brigada…" />
      </Field>
    </div>
  )
}

/* ---------------- Paso 7: Revisión ---------------- */
function PasoRevision({ datos }) {
  const totalIntegrantes = (Number(datos.integrantesMujeres) || 0) + (Number(datos.integrantesHombres) || 0)
  const riesgosActivos = CATEGORIAS_RIESGO.filter((c) => Object.values(datos.riesgos[c.clave] || {}).some(Boolean))

  return (
    <div>
      <div className="pc-wizard-section-title">Revisión final</div>
      <div className="pc-wizard-section-sub">Confirma los datos antes de guardar la brigada.</div>

      <div className="pc-report-section">
        <h3>Ubicación</h3>
        <div className="pc-report-row"><span>Municipio</span><strong>{datos.municipio || '—'}</strong></div>
        <div className="pc-report-row"><span>Localidad</span><strong>{datos.localidad || '—'}</strong>{datos.colonia && <strong>{', ' + datos.colonia}</strong>}</div>
        <div className="pc-report-row"><span>Ámbito</span><strong>{datos.ambito}</strong></div>
      </div>
      <div className="pc-report-section">
        <h3>Brigada</h3>
        <div className="pc-report-row"><span>Tipo</span><strong>{datos.tipoBrigada}</strong></div>
        <div className="pc-report-row"><span>Estatus</span><strong>{datos.activa ? 'Activa' : 'Inactiva'}</strong></div>
        <div className="pc-report-row"><span>Integrantes</span><strong>{totalIntegrantes} ({datos.integrantesMujeres || 0} mujeres, {datos.integrantesHombres || 0} hombres)</strong></div>
      </div>
      <div className="pc-report-section">
        <h3>Riesgos identificados</h3>
        {riesgosActivos.length === 0 && <p style={{ fontSize: 13, color: 'var(--pc-text-muted)' }}>Ninguno marcado todavía.</p>}
        {riesgosActivos.map((c) => <div key={c.clave} className="pc-report-row"><span>{c.nombre}</span><strong>Sí</strong></div>)}
      </div>
      <div className="pc-report-section">
        <h3>Coordinación</h3>
        <div className="pc-report-row"><span>Nombre</span><strong>{datos.coordinador.nombre || '—'}</strong></div>
        <div className="pc-report-row"><span>Teléfono</span><strong>{datos.coordinador.telefono || '—'}</strong></div>
      </div>
    </div>
  )
}

export { estadoInicial, PASOS }
