/** Brasas que suben lentamente: puro CSS, posiciones fijas para no romper la hidratación. */
const embers = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  size: 2 + ((i * 5) % 4),
  duration: 11 + ((i * 7) % 12),
  delay: -((i * 3) % 14),
  dx: ((i % 2 ? 1 : -1) * (14 + ((i * 11) % 40))) + 'px',
}))

export function Embers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="fog" />
      {embers.map((e, i) => (
        <span
          key={i}
          className="ember"
          style={
            {
              left: e.left,
              width: e.size,
              height: e.size,
              animationDuration: `${e.duration}s`,
              animationDelay: `${e.delay}s`,
              '--dx': e.dx,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
