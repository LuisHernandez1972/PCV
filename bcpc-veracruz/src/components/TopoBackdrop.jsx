import React from 'react'

// Fondo decorativo temático de protección civil: líneas de curvas de nivel
// (mapa de riesgo) + anillos concéntricos en el naranja institucional
// (simulan una señal / radio de alerta). Puramente decorativo.
export default function TopoBackdrop() {
  return (
    <svg
      className="pc-topo-backdrop"
      width="100%"
      height="100%"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path d="M0,140 C 200,70 400,210 620,130 S 1000,60 1200,140" stroke="#15406b" strokeWidth="1.5" fill="none" />
      <path d="M0,220 C 220,150 420,270 640,200 S 1000,140 1200,210" stroke="#15406b" strokeWidth="1.5" fill="none" />
      <path d="M0,300 C 240,240 440,340 660,280 S 1020,230 1200,290" stroke="#15406b" strokeWidth="1.5" fill="none" />
      <path d="M0,640 C 220,700 420,600 640,660 S 1000,720 1200,650" stroke="#0e3358" strokeWidth="1.5" fill="none" />
      <path d="M0,720 C 220,770 420,690 640,740 S 1000,790 1200,730" stroke="#0e3358" strokeWidth="1.5" fill="none" />
      <circle cx="950" cy="200" r="90" fill="none" stroke="#d9600d" strokeWidth="1" strokeOpacity="0.5" />
      <circle cx="950" cy="200" r="150" fill="none" stroke="#d9600d" strokeWidth="1" strokeOpacity="0.32" />
      <circle cx="950" cy="200" r="210" fill="none" stroke="#d9600d" strokeWidth="1" strokeOpacity="0.18" />
      <circle cx="140" cy="600" r="70" fill="none" stroke="#d9600d" strokeWidth="1" strokeOpacity="0.35" />
      <circle cx="140" cy="600" r="120" fill="none" stroke="#d9600d" strokeWidth="1" strokeOpacity="0.2" />
    </svg>
  )
}
