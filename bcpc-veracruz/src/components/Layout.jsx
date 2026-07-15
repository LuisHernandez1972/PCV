import React, { useState } from 'react'
import { ClipboardList, Search, BarChart3, Users, LogOut, Menu, X, Route } from 'lucide-react'
import LogoSlot from './LogoSlot.jsx'
import { ROLES } from '../data/usuarios.js'

const ITEMS = [
  { key: 'captura', label: 'Captura', icon: ClipboardList },
  { key: 'consulta', label: 'Consulta', icon: Search },
  { key: 'multicomunitarias', label: 'Multicomunitarias', icon: Route },
  { key: 'reportes', label: 'Reportes', icon: BarChart3 },
  { key: 'usuarios', label: 'Usuarios', icon: Users },
]

const TITULOS = {
  captura: 'Captura de brigadas',
  consulta: 'Consulta de brigadas',
  multicomunitarias: 'Brigadas multicomunitarias',
  reportes: 'Reportes y estadísticas',
  usuarios: 'Administración de usuarios',
}

export default function Layout({ user, pagina, onNavigate, onLogout, children }) {
  const [abierto, setAbierto] = useState(false)
  const permitidas = ROLES[user.rol]?.paginas || []
  const items = ITEMS.filter((i) => permitidas.includes(i.key))

  return (
    <div className="pc-app">
      <div className="pc-mobile-topbar no-print">
        <button onClick={() => setAbierto(true)} aria-label="Abrir menú"><Menu size={22} /></button>
        <strong style={{ fontSize: 14 }}>BCPC Veracruz</strong>
      </div>

      <aside className={`pc-sidebar no-print${abierto ? ' open' : ''}`}>
        <div className="pc-sidebar-logos">
          <LogoSlot src="/logos/logo-proteccion-civil.png" alt="Protección Civil Veracruz" fallback="shield" small />
          <LogoSlot src="/logos/logo-gobierno-veracruz.png" alt="Gobierno del Estado de Veracruz" fallback="landmark" small />
          <button className="pc-btn pc-btn-ghost pc-sidebar-close-btn" style={{ marginLeft: 'auto', color: '#fff' }} onClick={() => setAbierto(false)} aria-label="Cerrar menú">
            <X size={18} />
          </button>
        </div>
        <div className="pc-sidebar-title">
          <strong>Brigadas Comunitarias de Protección Civil</strong>
          <span>Estado de Veracruz</span>
        </div>
        <nav className="pc-nav">
          {items.map((it) => (
            <button
              key={it.key}
              className={`pc-nav-item${pagina === it.key ? ' active' : ''}`}
              onClick={() => { onNavigate(it.key); setAbierto(false) }}
            >
              <it.icon size={17} /> {it.label}
            </button>
          ))}
        </nav>
        <div className="pc-sidebar-footer">
          <div className="pc-sidebar-user">
            <strong>{user.nombre}</strong>
            <span>{ROLES[user.rol]?.nombre}</span>
          </div>
          <button className="pc-nav-item" onClick={onLogout}>
            <LogOut size={17} /> Cerrar sesión
          </button>
        </div>
      </aside>

      {abierto && <div className="no-print" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 50 }} onClick={() => setAbierto(false)} />}

      <div className="pc-main">
        <div className="pc-topbar no-print">
          <h2>{TITULOS[pagina]}</h2>
        </div>
        <div className="pc-content">{children}</div>
      </div>
    </div>
  )
}
