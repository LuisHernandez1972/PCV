import React, { useState, useMemo } from 'react'
import { ChevronDown, ChevronUp, Route, Users2, MapPin, Radio, Flag } from 'lucide-react'
import { Field, Badge, EmptyState } from './ui.jsx'
import { REGIONES } from '../data/geoVeracruz.js'

const TONO_SEMAFORO = { Bajo: 'green', Medio: 'orange', Alto: 'red' }

export default function MulticomunitariasPage({ rutas }) {
  const [region, setRegion] = useState('')
  const [texto, setTexto] = useState('')
  const [expandida, setExpandida] = useState(null)

  const resultados = useMemo(() => {
    const q = texto.trim().toLowerCase()
    return rutas.filter((r) => {
      if (region && r.region !== region) return false
      if (q) {
        const hay = `${r.nombre} ${r.municipios.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [rutas, region, texto])

  const totalLocalidades = rutas.reduce((s, r) => s + r.totalLocalidades, 0)
  const totalIntegrantes = rutas.reduce((s, r) => s + r.integrantesTotal, 0)

  return (
    <div>
      <div className="pc-card" style={{ marginBottom: 16, display: 'flex', gap: 28, flexWrap: 'wrap' }}>
        <Resumen valor={rutas.length} etiqueta="Rutas multicomunitarias" />
        <Resumen valor={totalLocalidades} etiqueta="Localidades cubiertas" />
        <Resumen valor={totalIntegrantes} etiqueta="Integrantes totales" />
      </div>

      <div className="pc-filter-bar">
        <Field label="Región">
          <select className="pc-select" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">Todas las regiones</option>
            {REGIONES.map((r) => <option key={r.clave} value={r.nombre}>{r.nombre}</option>)}
          </select>
        </Field>
        <Field label="Buscar ruta o municipio">
          <input
            className="pc-input"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Ej. Ruta N-1, Alto Lucero…"
            style={{ minWidth: 240 }}
          />
        </Field>
      </div>

      <p style={{ fontSize: 13, color: 'var(--pc-text-muted)', marginBottom: 12 }}>
        {resultados.length.toLocaleString('es-MX')} ruta(s) encontrada(s)
      </p>

      {resultados.length === 0 ? (
        <EmptyState title="Sin resultados" text="Ajusta los filtros para ver otras rutas." icon={Route} />
      ) : (
        <div className="pc-record-list">
          {resultados.map((r) => {
            const abierta = expandida === r.id
            return (
              <div className="pc-record-card" key={r.id} style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                  onClick={() => setExpandida(abierta ? null : r.id)}
                >
                  <div>
                    <div className="pc-record-card-title">{r.nombre}</div>
                    <div className="pc-record-card-sub">{r.region || 'Región sin definir'} · {r.municipios.join(', ')}</div>
                    <div className="pc-record-card-badges">
                      <Badge tone="navy">{r.totalLocalidades} localidades</Badge>
                      <Badge tone="gray">{r.integrantesTotal} integrantes</Badge>
                      {r.semaforoViolenciaFamiliar && (
                        <Badge tone={TONO_SEMAFORO[r.semaforoViolenciaFamiliar] || 'gray'}>
                          Violencia familiar: {r.semaforoViolenciaFamiliar}
                        </Badge>
                      )}
                      {r.prioritario === 'Sí' && <Badge tone="orange">Prioritaria</Badge>}
                    </div>
                  </div>
                  <button className="pc-btn pc-btn-ghost pc-btn-sm">
                    {abierta ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>

                {abierta && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--pc-border)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 24px' }}>
                      <Detalle icon={Radio} label="Alerta comunitaria" valor={r.alertaComunitaria} />
                      <Detalle icon={MapPin} label="Puntos de reunión" valor={r.puntosReunion ? 'Definidos' : 'No definidos'} />
                      <Detalle icon={Flag} label="Rutas de evacuación" valor={r.rutasEvacuacion ? 'Definidas' : 'No definidas'} />
                      <Detalle icon={Users2} label="Participantes en el diagnóstico" valor={r.totalParticipantes != null ? `${r.totalParticipantes} (${r.participantesHombres ?? 0}H / ${r.participantesMujeres ?? 0}M)` : '—'} />
                    </div>

                    <div className="pc-record-card-badges" style={{ marginTop: 10, marginBottom: 14 }}>
                      {r.vulnerabilidadMaterial && <Badge tone="gray">Vulnerabilidad material identificada</Badge>}
                      {r.vulnerabilidadHumana && <Badge tone="gray">Vulnerabilidad humana identificada</Badge>}
                      {r.refugioTemporal && <Badge tone="gray">Refugio temporal definido</Badge>}
                      {r.simbologia && <Badge tone="gray">Simbología de riesgo mapeada</Badge>}
                    </div>

                    {r.observaciones && (
                      <p style={{ fontSize: 13, color: 'var(--pc-text-muted)', marginBottom: 14 }}>
                        <strong>Observaciones:</strong> {r.observaciones}
                      </p>
                    )}

                    <div className="pc-card-title" style={{ fontSize: 13 }}>Localidades de la ruta</div>
                    <div style={{ overflowX: 'auto' }}>
                      <table className="pc-table">
                        <thead>
                          <tr>
                            <th>Localidad</th>
                            <th>Municipio</th>
                            <th>Población</th>
                            <th>Integrantes (H/M)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {r.localidades.map((l, i) => (
                            <tr key={i}>
                              <td>{l.localidad}</td>
                              <td>{l.municipio}</td>
                              <td>{l.poblacionTotal ?? '—'}</td>
                              <td>{l.integrantesHombres}H / {l.integrantesMujeres}M</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Resumen({ valor, etiqueta }) {
  return (
    <div>
      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--pc-navy)' }}>{valor.toLocaleString('es-MX')}</div>
      <div style={{ fontSize: 12, color: 'var(--pc-text-muted)' }}>{etiqueta}</div>
    </div>
  )
}

function Detalle({ icon: Icon, label, valor }) {
  return (
    <div className="pc-report-row">
      <span><Icon size={13} style={{ marginRight: 5, verticalAlign: -2 }} />{label}</span>
      <strong>{valor || '—'}</strong>
    </div>
  )
}
