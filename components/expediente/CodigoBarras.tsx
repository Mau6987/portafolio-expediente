// Anchos de las barras, fijos para que el dibujo sea siempre el mismo.
const barras = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 2, 1, 4, 1, 1, 2, 1, 3, 1, 2, 1, 1, 2]

export function CodigoBarras({ className }: { className?: string }) {
  let x = 0
  const rects = barras.map((ancho, i) => {
    const r = i % 2 === 0 ? <rect key={i} x={x} y="0" width={ancho} height="36" /> : null
    x += ancho
    return r
  })
  return (
    <svg className={className} aria-hidden="true" width={x * 2} height="36" viewBox={`0 0 ${x} 36`} preserveAspectRatio="none" fill="currentColor">
      {rects}
    </svg>
  )
}
