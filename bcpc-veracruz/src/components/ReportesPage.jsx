import React, { useState, useMemo } from 'react'
import { Printer } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { Field, ComboboxBusqueda } from './ui.jsx'
import { MUNICIPIOS, buscaLocalidades } from '../data/geoVeracruz.js'
import { CATEGORIAS_RIESGO } from '../data/catalogos.js'

const COLORES_TIPO = ['#0b2a4a', '#d9600d', '#3b7d4f']
const COLORES_ESTATUS = ['#2f9e58', '#c62839']

export default function ReportesPage({ brigadas }) {
  const [alcance, setAlcance] = useState('estatal') // estatal | municipio | localidad
  const [municipio, setMunicipio] = useState('')
  const [localidad, setLocalidad] = useState('')

  const opcionesMunicipio = useMemo(() => MUNICIPIOS.map((m) => ({ value: m.nombre, label: m.nombre })), [])
  const opcionesLocalidad = useMemo(
    () => (municipio ? buscaLocalidades('', municipio, 5000).map((l) => ({ value: l.loc, label: l.loc })) : []),
    [municipio]
  )

  const filtradas = useMemo(() => {
    if (alcance === 'municipio' && municipio) return brigadas.filter((b) => b.municipio === municipio)
    if (alcance === 'localidad' && municipio && localidad) {
      return brigadas.filter((b) => b.municipio === municipio && b.localidad === localidad)
    }
    if (alcance === 'localidad' || alcance === 'municipio') return [] // esperando selección
    return brigadas
  }, [brigadas, alcance, municipio, localidad])

  const stats = useMemo(() => {
    const total = filtradas.length
    const activas = filtradas.filter((b) => b.activa).length
    const mujeres = filtradas.reduce((s, b) => s + (b.integrantesMujeres || 0), 0)
    const hombres = filtradas.reduce((s, b) => s + (b.integrantesHombres || 0), 0)
    const municipiosDistintos = new Set(filtradas.map((b) => b.municipio)).size

    const porTipo = ['Comunitaria', 'Vecinal', 'Estrategica'].map((t) => ({
      nombre: t, valor: filtradas.filter((b) => b.tipoBrigada === t).length,
    })).filter((x) => x.valor > 0)

    const porRiesgo = CATEGORIAS_RIESGO.map((c) => ({
      nombre: c.nombre, valor: filtradas.filter((b) => b.riesgos?.[c.clave]).length,
    }))

    return { total, activas, inactivas: total - activas, mujeres, hombres, municipiosDistintos, porTipo, porRiesgo }
  }, [filtradas])

  const tituloAlcance =
    alcance === 'estatal' ? 'Total estatal' :
    alcance === 'municipio' ? (municipio || 'Selecciona un municipio') :
    (localidad ? `${localidad}, ${municipio}` : (municipio ? 'Selecciona una localidad' : 'Selecciona un municipio'))

  return (
    <div>
      <div className="no-print" style={{ marginBottom: 16 }}>
        <div className="pc-scope-tabs" style={{ display: 'inline-flex', marginBottom: 14 }}>
          <button className={`pc-scope-tab${alcance === 'estatal' ? ' active' : ''}`} onClick={() => setAlcance('estatal')}>Total estatal</button>
          <button className={`pc-scope-tab${alcance === 'municipio' ? ' active' : ''}`} onClick={() => setAlcance('municipio')}>Por municipio</button>
          <button className={`pc-scope-tab${alcance === 'localidad' ? ' active' : ''}`} onClick={() => setAlcance('localidad')}>Por localidad</button>
        </div>

        {(alcance === 'municipio' || alcance === 'localidad') && (
          <div className="pc-filter-bar" style={{ marginBottom: 0 }}>
            <Field label="Municipio">
              <ComboboxBusqueda valor={municipio} onChange={(v) => { setMunicipio(v); setLocalidad('') }} opciones={opcionesMunicipio} placeholder="Buscar municipio…" />
            </Field>
            {alcance === 'localidad' && (
              <Field label="Localidad">
                <ComboboxBusqueda valor={localidad} onChange={setLocalidad} opciones={opcionesLocalidad} placeholder="Buscar localidad…" disabled={!municipio} />
              </Field>
            )}
          </div>
        )}
      </div>

      <div className="pc-report print-area" style={{ maxWidth: 'none' }}>
        <div className="pc-report-head">
          <div className="pc-report-head-text">
            <div className="pc-report-eyebrow">Reporte de Brigadas Comunitarias de Protección Civil</div>
            <div className="pc-report-title">{tituloAlcance}</div>
          </div>
          <button className="pc-btn pc-btn-primary no-print" onClick={() => window.print()}><Printer size={16} /> Imprimir</button>
        </div>

        <div className="pc-stat-grid">
          <div className="pc-stat-card">
            <div className="pc-stat-label">Brigadas</div>
            <div className="pc-stat-value">{stats.total.toLocaleString('es-MX')}</div>
            <div className="pc-stat-sub">{stats.municipiosDistintos} municipio(s)</div>
          </div>
          <div className="pc-stat-card">
            <div className="pc-stat-label">Activas / inactivas</div>
            <div className="pc-stat-value">{stats.activas} / {stats.inactivas}</div>
          </div>
          <div className="pc-stat-card">
            <div className="pc-stat-label">Integrantes totales</div>
            <div className="pc-stat-value">{(stats.mujeres + stats.hombres).toLocaleString('es-MX')}</div>
            <div className="pc-stat-sub">{stats.mujeres} mujeres · {stats.hombres} hombres</div>
          </div>
        </div>

        {stats.total > 0 && (
          <div className="pc-chart-grid">
            <div className="pc-card">
              <div className="pc-card-title">Brigadas con cada tipo de riesgo identificado</div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={stats.porRiesgo} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis type="category" dataKey="nombre" width={140} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="valor" fill="#d9600d" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {stats.porTipo.length > 0 && (
              <div className="pc-card">
                <div className="pc-card-title">Distribución por tipo de brigada</div>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={stats.porTipo} dataKey="valor" nameKey="nombre" outerRadius={90} label>
                      {stats.porTipo.map((_, i) => <Cell key={i} fill={COLORES_TIPO[i % COLORES_TIPO.length]} />)}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        {stats.total === 0 && (
          <p style={{ fontSize: 13, color: 'var(--pc-text-muted)', marginTop: 20 }}>
            {alcance === 'estatal' ? 'No hay brigadas registradas todavía.' : 'Elige un municipio (y localidad, si aplica) para ver su reporte.'}
          </p>
        )}
      </div>
    </div>
  )
}
