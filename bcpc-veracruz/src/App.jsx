import React, { useState, useEffect, useCallback } from 'react'
import LoginScreen from './components/LoginScreen.jsx'
import Layout from './components/Layout.jsx'
import CapturaWizard from './components/CapturaWizard.jsx'
import ConsultaPage from './components/ConsultaPage.jsx'
import MulticomunitariasPage from './components/MulticomunitariasPage.jsx'
import ReportesPage from './components/ReportesPage.jsx'
import ReporteDetalle from './components/ReporteDetalle.jsx'
import AdminUsuarios from './components/AdminUsuarios.jsx'
import { storage } from './storage.js'
import { USUARIOS_DEMO } from './data/usuarios.js'
import { BRIGADAS_INICIALES } from './data/seedBrigadas.js'
import { MULTICOMUNITARIAS_INICIALES } from './data/seedMulticomunitarias.js'
import { normalizaCaptura } from './data/transform.js'

export default function App() {
  const [cargando, setCargando] = useState(true)
  const [usuario, setUsuario] = useState(null)
  const [errorLogin, setErrorLogin] = useState('')
  const [pagina, setPagina] = useState('consulta')
  const [usuarios, setUsuarios] = useState(USUARIOS_DEMO)
  const [capturadas, setCapturadas] = useState([])
  const [vistaCaptura, setVistaCaptura] = useState('lista') // lista | wizard
  const [brigadaSeleccionada, setBrigadaSeleccionada] = useState(null)

  // Carga inicial desde localStorage
  useEffect(() => {
    (async () => {
      const u = await storage.get('usuarios')
      if (u) {
        try { setUsuarios(JSON.parse(u.value)) } catch {}
      }
      const c = await storage.get('capturadas')
      if (c) {
        try { setCapturadas(JSON.parse(c.value)) } catch {}
      }
      const sesion = await storage.get('sesion')
      if (sesion) {
        try { setUsuario(JSON.parse(sesion.value)) } catch {}
      }
      setCargando(false)
    })()
  }, [])

  const persisteUsuarios = useCallback((lista) => {
    setUsuarios(lista)
    storage.set('usuarios', JSON.stringify(lista))
  }, [])

  const persisteCapturadas = useCallback((lista) => {
    setCapturadas(lista)
    storage.set('capturadas', JSON.stringify(lista))
  }, [])

  function login(username, password) {
    const u = usuarios.find((x) => x.username === username && x.password === password)
    if (!u) {
      setErrorLogin('Usuario o contraseña incorrectos.')
      return
    }
    setErrorLogin('')
    setUsuario(u)
    storage.set('sesion', JSON.stringify(u))
    const permitidas = { capturista: 'captura', administrador: 'consulta', senior: 'captura' }
    setPagina(permitidas[u.rol] || 'consulta')
  }

  function logout() {
    setUsuario(null)
    storage.delete('sesion')
  }

  function guardarBrigada(datosWizard) {
    const registro = normalizaCaptura(datosWizard)
    persisteCapturadas([...capturadas, registro])
    setVistaCaptura('lista')
  }

  function agregarUsuario(u) {
    persisteUsuarios([...usuarios, u])
  }
  function eliminarUsuario(username) {
    if (username === usuario?.username) return
    persisteUsuarios(usuarios.filter((u) => u.username !== username))
  }

  const todasLasBrigadas = [...BRIGADAS_INICIALES, ...capturadas]

  if (cargando) return null

  if (!usuario) {
    return <LoginScreen onLogin={login} error={errorLogin} />
  }

  if (brigadaSeleccionada) {
    return (
      <Layout user={usuario} pagina={pagina} onNavigate={(p) => { setPagina(p); setBrigadaSeleccionada(null) }} onLogout={logout}>
        <ReporteDetalle brigada={brigadaSeleccionada} onVolver={() => setBrigadaSeleccionada(null)} />
      </Layout>
    )
  }

  return (
    <Layout user={usuario} pagina={pagina} onNavigate={setPagina} onLogout={logout}>
      {pagina === 'captura' && (
        vistaCaptura === 'wizard' ? (
          <CapturaWizard onGuardar={guardarBrigada} onCancelar={() => setVistaCaptura('lista')} />
        ) : (
          <CapturaInicio
            capturadas={capturadas}
            onNueva={() => setVistaCaptura('wizard')}
            onVer={setBrigadaSeleccionada}
          />
        )
      )}
      {pagina === 'consulta' && <ConsultaPage brigadas={todasLasBrigadas} onVer={setBrigadaSeleccionada} />}
      {pagina === 'multicomunitarias' && <MulticomunitariasPage rutas={MULTICOMUNITARIAS_INICIALES} />}
      {pagina === 'reportes' && <ReportesPage brigadas={todasLasBrigadas} />}
      {pagina === 'usuarios' && <AdminUsuarios usuarios={usuarios} onAgregar={agregarUsuario} onEliminar={eliminarUsuario} />}
    </Layout>
  )
}

function CapturaInicio({ capturadas, onNueva, onVer }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <p style={{ fontSize: 13, color: 'var(--pc-text-muted)' }}>
          {capturadas.length} brigada(s) capturada(s) desde este dispositivo
        </p>
        <button className="pc-btn pc-btn-primary" onClick={onNueva}>+ Nueva captura</button>
      </div>
      {capturadas.length === 0 ? (
        <div className="pc-card">
          <p style={{ fontSize: 13, color: 'var(--pc-text-muted)' }}>
            Todavía no has capturado ninguna brigada nueva. Usa "Nueva captura" para iniciar el formulario de 7 pasos.
            Las brigadas ya existentes en la base de datos estatal se ven en la sección Consulta.
          </p>
        </div>
      ) : (
        <div className="pc-record-list">
          {capturadas.map((b) => (
            <div className="pc-record-card" key={b.id}>
              <div>
                <div className="pc-record-card-title">{b.localidad}{b.colonia ? `, ${b.colonia}` : ''}</div>
                <div className="pc-record-card-sub">{b.municipio} · {b.integrantesTotal} integrantes</div>
              </div>
              <button className="pc-btn pc-btn-ghost pc-btn-sm" onClick={() => onVer(b)}>Ver</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
