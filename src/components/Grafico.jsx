// Gráfico en SVG puro: cuadrícula, ejes, curvas, área sombreada y puntos marcados.
const W = 320
const PAD = 22

export default function Grafico({ spec, titulo }) {
  const { xmin, xmax, ymin, ymax, curvas, relleno, puntos = [] } = spec
  const H = Math.round(((W - 2 * PAD) * (ymax - ymin)) / (xmax - xmin)) + 2 * PAD
  const sx = (x) => PAD + ((x - xmin) / (xmax - xmin)) * (W - 2 * PAD)
  const sy = (y) => H - PAD - ((y - ymin) / (ymax - ymin)) * (H - 2 * PAD)
  const clampY = (y) => Math.max(ymin - 0.5, Math.min(ymax + 0.5, y))

  const sample = (c, a, b, n = 120) => {
    const pts = []
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n
      pts.push([x, c.f(x)])
    }
    return pts
  }

  const xs = []
  for (let x = Math.ceil(xmin); x <= Math.floor(xmax); x++) xs.push(x)
  const ys = []
  for (let y = Math.ceil(ymin); y <= Math.floor(ymax); y++) ys.push(y)
  const stepLabelY = ys.length > 9 ? 2 : 1

  let fillPath = null
  if (relleno) {
    const top = sample(curvas[relleno.arriba], relleno.desde, relleno.hasta)
    const bot = sample(curvas[relleno.abajo], relleno.desde, relleno.hasta).reverse()
    fillPath =
      [...top, ...bot].map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ') + 'Z'
  }

  const colorVar = (c) => (c === 'a' ? 'var(--curve-a)' : c === 'b' ? 'var(--curve-b)' : 'var(--fg)')

  return (
    <figure className="grafico">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={titulo || 'Gráfico de las funciones'}>
        <rect x="0" y="0" width={W} height={H} fill="var(--paper)" />
        {xs.map((x) => (
          <line key={`gx${x}`} x1={sx(x)} x2={sx(x)} y1={PAD - 6} y2={H - PAD + 6} stroke="var(--grid)" strokeWidth="1" />
        ))}
        {ys.map((y) => (
          <line key={`gy${y}`} y1={sy(y)} y2={sy(y)} x1={PAD - 6} x2={W - PAD + 6} stroke="var(--grid)" strokeWidth="1" />
        ))}
        {fillPath && <path d={fillPath} fill="var(--highlight)" fillOpacity="0.6" stroke="none" />}
        {xmin < 0 && xmax > 0 && (
          <line x1={sx(0)} x2={sx(0)} y1={PAD - 8} y2={H - PAD + 8} stroke="var(--muted)" strokeWidth="1.3" />
        )}
        {ymin < 0 && ymax > 0 && (
          <line y1={sy(0)} y2={sy(0)} x1={PAD - 8} x2={W - PAD + 8} stroke="var(--muted)" strokeWidth="1.3" />
        )}
        {xs
          .filter((x) => x !== 0)
          .map((x) => (
            <text key={`lx${x}`} x={sx(x)} y={Math.min(H - 6, sy(Math.max(ymin, Math.min(0, ymax))) + 13)} className="g-label" textAnchor="middle">
              {x}
            </text>
          ))}
        {ys
          .filter((y) => y !== 0 && y % stepLabelY === 0)
          .map((y) => (
            <text key={`ly${y}`} x={Math.max(10, sx(Math.max(xmin, Math.min(0, xmax))) - 5)} y={sy(y) + 4} className="g-label" textAnchor="end">
              {y}
            </text>
          ))}
        {curvas.map((c, i) => {
          const pts = sample(c, c.desde, c.hasta)
          const d = pts.map(([x, y], k) => `${k ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(clampY(y)).toFixed(1)}`).join(' ')
          const [lx, ly] = pts[pts.length - 1]
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={colorVar(c.color)} strokeWidth="2.2" strokeLinecap="round" />
              {c.label && (
                <text x={sx(lx) + 4} y={sy(clampY(ly)) + (ly > ymax ? 12 : -4)} className="g-curve" fill={colorVar(c.color)}>
                  {c.label}
                </text>
              )}
            </g>
          )
        })}
        {puntos.map(([x, y], i) => (
          <circle key={i} cx={sx(x)} cy={sy(y)} r="4.2" fill="var(--accent)" stroke="var(--paper)" strokeWidth="1.5" />
        ))}
      </svg>
    </figure>
  )
}
