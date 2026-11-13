import katex from 'katex'

const cache = new Map()
function math(src, display) {
  const k = (display ? 'D' : 'I') + src
  if (!cache.has(k)) {
    cache.set(k, katex.renderToString(src, { displayMode: display, throwOnError: false, strict: false }))
  }
  return cache.get(k)
}

// Texto con $...$ (en línea), $$...$$ (centrado), **negrita** (puede contener fórmulas) y saltos de línea.
function inline(text, key) {
  const out = []
  let bold = false
  text.split(/(\$[^$]+\$)/g).forEach((p, i) => {
    if (p.length > 1 && p.startsWith('$') && p.endsWith('$')) {
      const m = <span key={`${key}-m${i}`} dangerouslySetInnerHTML={{ __html: math(p.slice(1, -1), false) }} />
      out.push(bold ? <strong key={`${key}-bm${i}`}>{m}</strong> : m)
      return
    }
    p.split('**').forEach((seg, j) => {
      if (j > 0) bold = !bold
      seg.split('\n').forEach((line, li) => {
        if (li > 0) out.push(<br key={`${key}-br${i}-${j}-${li}`} />)
        if (line) out.push(bold ? <strong key={`${key}-s${i}-${j}-${li}`}>{line}</strong> : <span key={`${key}-s${i}-${j}-${li}`}>{line}</span>)
      })
    })
  })
  return out
}

export default function Tex({ children, className = '' }) {
  const text = String(children ?? '')
  const blocks = text.split(/(\$\$[\s\S]+?\$\$)/g)
  return (
    <div className={`tex ${className}`}>
      {blocks.map((b, i) => {
        if (b.startsWith('$$') && b.endsWith('$$')) {
          return (
            <div key={i} className="tex-display" dangerouslySetInnerHTML={{ __html: math(b.slice(2, -2), true) }} />
          )
        }
        const t = b.replace(/^\n+|\n+$/g, '')
        if (!t.trim()) return null
        return (
          <p key={i} className="tex-p">
            {inline(t, i)}
          </p>
        )
      })}
    </div>
  )
}
