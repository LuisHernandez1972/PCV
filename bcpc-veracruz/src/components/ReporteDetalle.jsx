import React from 'react'
import { ArrowLeft, Printer } from 'lucide-react'
import LogoSlot from './LogoSlot.jsx'
import { CATEGORIAS_RIESGO } from '../data/catalogos.js'

export default function ReporteDetalle({ brigada, onVolver }) {
  const riesgosActivos = CATEGORIAS_RIESGO.filter((c) => brigada.riesgos?.[c.clave])

  return (
    <div>
      <div className="no-print pc-report-toolbar">
        <button className="pc-btn pc-btn-ghost" onClick={onVolver}><ArrowLeft size={16} /> Volver</button>
        <div className="pc-report-toolbar-actions">
          <button className="pc-btn pc-btn-primary" onClick={() => window.print()}><Printer size={16} /> Imprimir / Guardar PDF</button>
        </div>
      </div>

      <div className="pc-report print-area">
        <div className="pc-report-head">
          <LogoSlot src="/logos/logo-proteccion-civil.png" alt="Protección Civil Veracruz" fallback="shield" small />
          <div className="pc-report-head-text">
            <div className="pc-report-eyebrow">Sistema de Brigadas Comunitarias de Protección Civil</div>
            <div className="pc-report-title">{brigada.localidad}, {brigada.municipio}</div>
          </div>
          <LogoSlot src="/logos/logo-gobierno-veracruz.png" alt="Gobierno del Estado de Veracruz" fallback="landmark" small />
        </div>

        <div className="pc-report-section">
          <h3>Ubicación</h3>
          <div className="pc-report-row"><span>Municipio</span><strong>{brigada.municipio}</strong></div>
          <div className="pc-report-row"><span>Localidad</span><strong>{brigada.localidad}{brigada.colonia ? `, ${brigada.colonia}` : ''}</strong></div>
          <div className="pc-report-row"><span>Región SPC</span><strong>{brigada.region || '—'}</strong></div>
          <div className="pc-report-row"><span>Ámbito</span><strong>{brigada.ambito || '—'}</strong></div>
        </div>

        <div className="pc-report-section">
          <h3>Brigada</h3>
          <div className="pc-report-row"><span>Tipo</span><strong>{brigada.tipoBrigada || '—'}</strong></div>
          <div className="pc-report-row"><span>Estatus</span><strong>{brigada.activa ? 'Activa' : 'Inactiva'}</strong></div>
          <div className="pc-report-row"><span>Año de registro</span><strong>{brigada.anioRegistro || '—'}</strong></div>
          <div className="pc-report-row"><span>Integrantes</span><strong>{brigada.integrantesTotal ?? 0} ({brigada.integrantesMujeres ?? 0} mujeres, {brigada.integrantesHombres ?? 0} hombres)</strong></div>
        </div>

        <div className="pc-report-section">
          <h3>Diagnóstico de riesgos</h3>
          {riesgosActivos.length === 0 && <p style={{ fontSize: 13, color: 'var(--pc-text-muted)' }}>Sin riesgos marcados.</p>}
          {riesgosActivos.map((c) => (
            <div key={c.clave} className="pc-report-row"><span>{c.nombre}</span><strong>Identificado</strong></div>
          ))}
        </div>

        {brigada.coordinador?.nombre && (
          <div className="pc-report-section">
            <h3>Coordinación</h3>
            <div className="pc-report-row"><span>Nombre</span><strong>{brigada.coordinador.nombre}</strong></div>
            {brigada.coordinador.telefono && <div className="pc-report-row"><span>Teléfono</span><strong>{brigada.coordinador.telefono}</strong></div>}
          </div>
        )}

        {brigada.observaciones && (
          <div className="pc-report-section">
            <h3>Observaciones</h3>
            <p style={{ fontSize: 13 }}>{brigada.observaciones}</p>
          </div>
        )}
      </div>
    </div>
  )
}
