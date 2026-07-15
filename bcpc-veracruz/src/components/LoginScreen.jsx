import React, { useState } from 'react'
import { ShieldCheck, Eye, EyeOff } from 'lucide-react'
import TopoBackdrop from './TopoBackdrop.jsx'
import LogoSlot from './LogoSlot.jsx'
import { Field } from './ui.jsx'

export default function LoginScreen({ onLogin, error }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [showDemo, setShowDemo] = useState(false)

  function submit(e) {
    e.preventDefault()
    onLogin(username, password)
  }

  return (
    <div className="pc-login-screen">
      <TopoBackdrop />
      <div className="pc-login-card">
        <div className="pc-login-logos">
          <LogoSlot src="/logos/logo-proteccion-civil.png" alt="Protección Civil Veracruz" fallback="shield" />
          <LogoSlot src="/logos/logo-gobierno-veracruz.png" alt="Gobierno del Estado de Veracruz" fallback="landmark" />
        </div>
        <div className="pc-login-heading">
          <ShieldCheck size={26} className="pc-login-heading-icon" />
          <h1>Brigadas Comunitarias de Protección Civil</h1>
          <p>Estado de Veracruz</p>
        </div>

        <form onSubmit={submit} className="pc-login-form">
          {error && <div className="pc-login-error">{error}</div>}
          <Field label="Usuario">
            <input
              className="pc-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="Tu nombre de usuario"
            />
          </Field>
          <Field label="Contraseña">
            <div className="pc-input-with-icon">
              <input
                type={showPw ? 'text' : 'password'}
                className="pc-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Tu contraseña"
              />
              <button type="button" className="pc-input-icon-btn" onClick={() => setShowPw((s) => !s)} aria-label="Mostrar contraseña">
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </Field>
          <button type="submit" className="pc-btn pc-btn-primary pc-btn-block" style={{ marginTop: 6 }}>
            Iniciar sesión
          </button>
        </form>

        <button className="pc-demo-toggle" onClick={() => setShowDemo((s) => !s)}>
          {showDemo ? 'Ocultar cuentas de prueba' : 'Ver cuentas de prueba'}
        </button>
        {showDemo && (
          <div className="pc-demo-box">
            capturista1 / Captura#2026<br />
            admin1 / Admin#2026<br />
            senior1 / Senior#2026
          </div>
        )}
      </div>
    </div>
  )
}
