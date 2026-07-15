import React, { useState } from 'react'
import { Shield, Landmark } from 'lucide-react'

// Muestra el logo real si existe el archivo en /public/logos/, y si no,
// cae de forma automática a un ícono de relleno — así la app nunca se ve
// rota mientras llegan los logos oficiales definitivos.
export default function LogoSlot({ src, alt, fallback = 'shield', small = false }) {
  const [error, setError] = useState(false)
  const Icon = fallback === 'shield' ? Shield : Landmark

  return (
    <div className={`pc-logo-slot${small ? ' small' : ''}`}>
      {!error ? (
        <img src={src} alt={alt} onError={() => setError(true)} />
      ) : (
        <Icon size={small ? 18 : 26} className="pc-logo-placeholder" />
      )}
    </div>
  )
}
