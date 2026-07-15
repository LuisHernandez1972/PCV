import React, { useState, useMemo } from 'react'
import { Eye, Users2 } from 'lucide-react'
import { Field, Badge, EmptyState } from './ui.jsx'
import { REGIONES, municipiosDeRegion } from '../data/geoVeracruz.js'

export default function ConsultaPage({ brigadas, onVer }) {
  const [region, setRegion] = useState('')
  const [municipio, setMunicipio] = useState('')
  const [texto, setTexto] = useState('')
  const [tipo, setTipo] = useState('')
  const [estatus, setEstatus] = useState('')

  const municipiosDisponibles = useMemo(
    () => municipiosDeRegion(region || null),
    [region]
  )

  const resultados = useMemo(() => {
    const q = texto.trim().toLowerCase()
    return brigadas.filter((b) => {
      if (region && b.region !== region) return false
      if (municipio && b.municipio !== municipio) return false
      if (tipo && b.tipoBrigada !== tipo) return false
      if (estatus === 'activa' && !b.activa) return false
      if (estatus === 'inactiva' && b.activa) return false
      if (q) {
        const hay = `${b.municipio} ${b.localidad} ${b.colonia || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [brigadas, region, municipio, texto, tipo, estatus])

  return (
    <div>
      <div className="pc-filter-bar">
        <Field label="Región">
          <select className="pc-select" value={region} onChange={(e) => { setRegion(e.target.value); setMunicipio('') }}>
            <option value="">Todas las regiones</option>
            {REGIONES.map((r) => <option key={r.clave} value={r.nombre}>{r.nombre}</option>)}
          </select>
        </Field>
        <Field label="Municipio">
          <select className="pc-select" value={municipio} onChange={(e) => setMunicipio(e.target.value)}>
            <option value="">Todos los municipios</option>
            {municipiosDisponibles.map((m) => <option key={m.nombre} value={m.nombre}>{m.nombre}</option>)}
          </select>
        </Field>
        <Field label="Tipo de brigada">
          <select className="pc-select" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="">Todos los tipos</option>
            <option>Comunitaria</option>
            <option>Vecinal</option>
            <option>Estrategica</option>
          </select>
        </Field>
        <Field label="Estatus">
          <select className="pc-select" value={estatus} onChange={(e) => setEstatus(e.target.value)}>
            <option value="">Todos</option>
            <option value="activa">Activas</option>
            <option value="inactiva">Inactivas</option>
          </select>
        </Field>
        <Field label="Buscar localidad / colonia">
          <input className="pc-input" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe para buscar…" style={{ minWidth: 220 }} />
        </Field>
      </div>

      <p style={{ fontSize: 13, color: 'var(--pc-text-muted)', marginBottom: 12 }}>
        {resultados.length.toLocaleString('es-MX')} brigada(s) encontrada(s)
      </p>

      {resultados.length === 0 ? (
        <EmptyState title="Sin resultados" text="Ajusta los filtros para ver otras brigadas." icon={Users2} />
      ) : (
        <div className="pc-record-list">
          {resultados.slice(0, 200).map((b) => (
            <div className="pc-record-card" key={b.id}>
              <div>
                <div className="pc-record-card-title">{b.localidad}{b.colonia ? `, ${b.colonia}` : ''}</div>
                <div className="pc-record-card-sub">{b.municipio} · {b.region}</div>
                <div className="pc-record-card-badges">
                  <Badge tone={b.activa ? 'green' : 'red'}>{b.activa ? 'Activa' : 'Inactiva'}</Badge>
                  {b.tipoBrigada && <Badge tone="navy">{b.tipoBrigada}</Badge>}
                  <Badge tone="gray">{b.integrantesTotal ?? 0} integrantes</Badge>
                  {b.origen === 'captura' && <Badge tone="orange">Capturada aquí</Badge>}
                </div>
              </div>
              <button className="pc-btn pc-btn-ghost pc-btn-sm" onClick={() => onVer(b)}>
                <Eye size={14} /> Ver
              </button>
            </div>
          ))}
          {resultados.length > 200 && (
            <p style={{ fontSize: 12, color: 'var(--pc-text-soft)', textAlign: 'center', marginTop: 8 }}>
              Mostrando los primeros 200 de {resultados.length.toLocaleString('es-MX')} — afina los filtros para ver el resto.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
