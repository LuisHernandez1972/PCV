import React, { useState } from 'react'
import { Plus, Trash2, X } from 'lucide-react'
import { Field } from './ui.jsx'
import { ROLES } from '../data/usuarios.js'

export default function AdminUsuarios({ usuarios, onAgregar, onEliminar }) {
  const [modalAbierto, setModalAbierto] = useState(false)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <p style={{ fontSize: 13, color: 'var(--pc-text-muted)' }}>{usuarios.length} usuario(s) registrado(s)</p>
        <button className="pc-btn pc-btn-primary" onClick={() => setModalAbierto(true)}><Plus size={16} /> Nuevo usuario</button>
      </div>

      <div className="pc-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="pc-table">
          <thead>
            <tr><th>Usuario</th><th>Nombre</th><th>Rol</th><th></th></tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.username}>
                <td>{u.username}</td>
                <td>{u.nombre}</td>
                <td>{ROLES[u.rol]?.nombre || u.rol}</td>
                <td style={{ textAlign: 'right' }}>
                  <button className="pc-btn pc-btn-ghost pc-btn-sm pc-btn-danger" onClick={() => onEliminar(u.username)}>
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalAbierto && <NuevoUsuarioModal onCerrar={() => setModalAbierto(false)} onAgregar={(u) => { onAgregar(u); setModalAbierto(false) }} />}
    </div>
  )
}

function NuevoUsuarioModal({ onCerrar, onAgregar }) {
  const [username, setUsername] = useState('')
  const [nombre, setNombre] = useState('')
  const [password, setPassword] = useState('')
  const [rol, setRol] = useState('capturista')

  function submit(e) {
    e.preventDefault()
    if (!username || !password || !nombre) return
    onAgregar({ username, nombre, password, rol })
  }

  return (
    <div className="pc-modal-overlay" onClick={onCerrar}>
      <div className="pc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="pc-modal-head">
          <h3>Nuevo usuario</h3>
          <button className="pc-modal-close" onClick={onCerrar}><X size={18} /></button>
        </div>
        <form onSubmit={submit}>
          <Field label="Nombre completo"><input className="pc-input" value={nombre} onChange={(e) => setNombre(e.target.value)} /></Field>
          <Field label="Usuario"><input className="pc-input" value={username} onChange={(e) => setUsername(e.target.value)} /></Field>
          <Field label="Contraseña temporal"><input type="text" className="pc-input" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
          <Field label="Rol">
            <select className="pc-select" value={rol} onChange={(e) => setRol(e.target.value)}>
              <option value="capturista">Capturista</option>
              <option value="administrador">Administrador</option>
              <option value="senior">Administrador Senior</option>
            </select>
          </Field>
          <button type="submit" className="pc-btn pc-btn-primary pc-btn-block" style={{ marginTop: 6 }}>Crear usuario</button>
        </form>
      </div>
    </div>
  )
}
