import React, { useState, useRef, useEffect } from 'react'
import { Search, Inbox } from 'lucide-react'

export function Field({ label, hint, children }) {
  return (
    <div className="pc-field">
      {label && <label>{label}</label>}
      {children}
      {hint && <span className="pc-hint">{hint}</span>}
    </div>
  )
}

export function Badge({ tone = 'gray', children }) {
  return <span className={`pc-badge pc-badge-${tone}`}>{children}</span>
}

export function EmptyState({ title, text, icon: Icon = Inbox }) {
  return (
    <div className="pc-empty-state">
      <Icon size={30} style={{ marginBottom: 10, opacity: 0.4 }} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

// Combobox de búsqueda con autocompletado — usado para elegir Localidad
// entre miles de opciones sin renderizar un <select> gigante.
export function ComboboxBusqueda({ valor, onChange, opciones, placeholder, disabled }) {
  const [abierto, setAbierto] = useState(false)
  const [texto, setTexto] = useState(valor || '')
  const ref = useRef(null)

  useEffect(() => setTexto(valor || ''), [valor])

  useEffect(() => {
    function fuera(e) {
      if (ref.current && !ref.current.contains(e.target)) setAbierto(false)
    }
    document.addEventListener('mousedown', fuera)
    return () => document.removeEventListener('mousedown', fuera)
  }, [])

  const q = texto.trim().toLowerCase()
  const visibles = !q || texto === valor
    ? opciones.slice(0, 50)
    : opciones.filter((op) => op.label.toLowerCase().includes(q)).slice(0, 50)

  return (
    <div className="pc-combobox" ref={ref}>
      <div className="pc-input-with-icon">
        <input
          className="pc-input"
          value={texto}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => { setTexto(e.target.value); setAbierto(true) }}
          onFocus={() => setAbierto(true)}
        />
        <Search size={15} style={{ position: 'absolute', right: 10, color: 'var(--pc-text-soft)' }} />
      </div>
      {abierto && !disabled && (
        <div className="pc-combobox-list">
          {visibles.length === 0 && <div className="pc-combobox-empty">Sin resultados</div>}
          {visibles.map((op) => (
            <div
              key={op.value}
              className="pc-combobox-item"
              onClick={() => { onChange(op.value); setTexto(op.label); setAbierto(false) }}
            >
              {op.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function ChecklistGrid({ items, seleccionados, onToggle }) {
  return (
    <div className="pc-checklist-grid">
      {items.map((item) => (
        <label key={item} className="pc-checkbox-row">
          <input
            type="checkbox"
            checked={!!seleccionados[item]}
            onChange={() => onToggle(item)}
          />
          {item}
        </label>
      ))}
    </div>
  )
}
