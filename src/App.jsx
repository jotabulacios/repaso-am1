import { useEffect, useMemo, useState, useCallback } from 'react'
import Tex from './components/Tex.jsx'
import Grafico from './components/Grafico.jsx'
import { examenes, examenPorId, itemsDe, temasDe, INSTANCIAS } from './content/index.js'
import { teoria, teoriaPorId } from './content/teoria.js'

/* ---------- progreso (se guarda solo en este navegador) ---------- */
const STORE_KEY = 'repaso-am1:progreso:v1'
function leer() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{}')
  } catch {
    return {}
  }
}
function useProgreso() {
  const [prog, setProg] = useState(leer)
  const marcar = useCallback((key, valor) => {
    setProg((p) => {
      const n = { ...p }
      if (n[key] === valor) delete n[key]
      else n[key] = valor
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(n))
      } catch {
        /* sin almacenamiento: el progreso dura mientras la página esté abierta */
      }
      return n
    })
  }, [])
  const reiniciar = useCallback((ids) => {
    setProg((p) => {
      const n = Object.fromEntries(Object.entries(p).filter(([k]) => !ids.includes(k.split(':')[0])))
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(n))
      } catch {
        /* nada */
      }
      return n
    })
  }, [])
  return { prog, marcar, reiniciar }
}

/* ---------- ruta por hash: #tema-1, #modelo-a, #teoria ---------- */
function useRuta() {
  const get = () => (typeof location !== 'undefined' ? location.hash.replace('#', '') : '')
  const [ruta, setRuta] = useState(get)
  useEffect(() => {
    const on = () => {
      setRuta(get())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return ruta
}

const ESTADOS = [
  { v: 'ok', label: 'Me salió' },
  { v: 'costo', label: 'Me costó' },
  { v: 'no', label: 'No me salió' },
]

function resumen(examen, prog) {
  const items = itemsDe(examen)
  const c = { ok: 0, costo: 0, no: 0, total: items.length }
  items.forEach(({ key }) => prog[key] && c[prog[key]]++)
  return c
}

function Barra({ c }) {
  const pct = (n) => `${(n / c.total) * 100}%`
  return (
    <div className="barra" aria-label={`${c.ok} de ${c.total} resueltos`}>
      <span className="b-ok" style={{ width: pct(c.ok) }} />
      <span className="b-costo" style={{ width: pct(c.costo) }} />
      <span className="b-no" style={{ width: pct(c.no) }} />
    </div>
  )
}

/* ---------- Inicio ---------- */
const TEXTOS = {
  parcial: {
    eyebrow: 'Análisis Matemático I · 2° parcial',
    profe: ['Modelos del profesor', 'Los dos temas que dio el profesor Cavadas.'],
    practica: ['Modelos para practicar', 'Misma estructura y dificultad, con otros números y casos.'],
    otro: { href: '#final', eyebrow: 'Final', titulo: 'Repaso del final', texto: 'Análisis de funciones, derivadas, teoría, áreas y ecuaciones diferenciales no homogéneas.' },
  },
  final: {
    eyebrow: 'Análisis Matemático I · final',
    profe: ['Final del profesor', 'El modelo de final que dio el profesor Cavadas.'],
    practica: ['Finales para practicar', 'Mismos cinco ejercicios: análisis de función, derivadas, teoría, área y ED no homogénea.'],
    otro: { href: '#', eyebrow: '2° parcial', titulo: 'Repaso del 2° parcial', texto: 'Integrales, áreas, impropias y ecuaciones diferenciales.' },
  },
}

function Inicio({ prog, reiniciar, instancia }) {
  const T = TEXTOS[instancia]
  const propios = examenes.filter((e) => e.instancia === instancia)
  const profe = propios.filter((e) => e.origen === 'profe')
  const practica = propios.filter((e) => e.origen === 'practica')
  const total = propios.reduce(
    (acc, e) => {
      const c = resumen(e, prog)
      acc.ok += c.ok
      acc.costo += c.costo
      acc.no += c.no
      acc.total += c.total
      return acc
    },
    { ok: 0, costo: 0, no: 0, total: 0 },
  )
  const [confirmar, setConfirmar] = useState(false)

  return (
    <main className="wrap">
      <section className="hero">
        <p className="eyebrow">{T.eyebrow}</p>
        <h1>{INSTANCIAS[instancia].titulo}</h1>
        <p className="lead">
          Elegí un examen y resolvé cada ejercicio en papel. Si te trabás, abrí una pista; si no sale, mirá la resolución paso a
          paso. Al final marcá cómo te fue para llevar la cuenta.
        </p>
        <div className="resumen-global">
          <div className="rg-num">
            <strong>{total.ok}</strong>
            <span>de {total.total} ítems te salieron</span>
          </div>
          <Barra c={total} />
          <div className="leyenda">
            <span><i className="dot ok" /> Me salió {total.ok}</span>
            <span><i className="dot costo" /> Me costó {total.costo}</span>
            <span><i className="dot no" /> No me salió {total.no}</span>
          </div>
          {total.ok + total.costo + total.no > 0 &&
            (confirmar ? (
              <div className="confirmar">
                <span>¿Borrar el progreso de esta sección?</span>
                <button className="btn sm danger" onClick={() => { reiniciar(propios.map((e) => e.id)); setConfirmar(false) }}>Sí, borrar</button>
                <button className="btn sm ghost" onClick={() => setConfirmar(false)}>Cancelar</button>
              </div>
            ) : (
              <button className="link-btn" onClick={() => setConfirmar(true)}>Reiniciar progreso</button>
            ))}
        </div>
      </section>

      <GrupoExamenes titulo={T.profe[0]} nota={T.profe[1]} lista={profe} prog={prog} />
      <GrupoExamenes titulo={T.practica[0]} nota={T.practica[1]} lista={practica} prog={prog} />

      <div className="banners">
        <a className="banner-teoria" href="#teoria">
          <div>
            <p className="eyebrow">Teoría</p>
            <h3>Las {teoria.length} fichas de métodos</h3>
            <p>Cada ejercicio enlaza la suya en el panel Concepto; acá están todas juntas.</p>
          </div>
          <span className="arrow" aria-hidden="true">→</span>
        </a>
        <a className="banner-teoria alt" href={T.otro.href}>
          <div>
            <p className="eyebrow">{T.otro.eyebrow}</p>
            <h3>{T.otro.titulo}</h3>
            <p>{T.otro.texto}</p>
          </div>
          <span className="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </main>
  )
}

function GrupoExamenes({ titulo, nota, lista, prog }) {
  return (
    <section className="grupo">
      <div className="grupo-head">
        <h2>{titulo}</h2>
        <p>{nota}</p>
      </div>
      <div className="cards">
        {lista.map((e) => {
          const c = resumen(e, prog)
          return (
            <a key={e.id} className="card-ex" href={`#${e.id}`}>
              <div className="ce-top">
                <h3>{e.nombre}</h3>
                <span className="ce-count">{c.ok}/{c.total}</span>
              </div>
              <ul className="chips">
                {temasDe(e).map((t) => (
                  <li key={t}>{teoriaPorId[t].corto}</li>
                ))}
              </ul>
              <Barra c={c} />
            </a>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- Examen ---------- */
function Examen({ examen, prog, marcar }) {
  const hermanos = examenes.filter((e) => e.instancia === examen.instancia)
  const idx = hermanos.findIndex((e) => e.id === examen.id)
  const prev = hermanos[idx - 1]
  const next = hermanos[idx + 1]
  const volver = examen.instancia === 'final' ? '#final' : '#'
  const c = resumen(examen, prog)
  return (
    <main className="wrap">
      <a className="volver" href={volver}>← {INSTANCIAS[examen.instancia].titulo}</a>
      <header className="ex-head">
        <div>
          <p className="eyebrow">{examen.origen === 'profe' ? 'Modelo del profesor' : 'Modelo de práctica'} · {examen.duracion} · se aprueba con 60%</p>
          <h1>{examen.nombre}</h1>
        </div>
        <div className="ex-prog">
          <span>{c.ok} de {c.total} te salieron</span>
          <Barra c={c} />
        </div>
      </header>

      {examen.ejercicios.map((ej, i) => (
        <section key={i} className="ejercicio">
          <div className="ej-head">
            <span className="ej-num">{i + 1}</span>
            <div>
              <h2>Ejercicio {i + 1}</h2>
              <span className="pts">{String(examen.puntos[i]).replace('.', ',')} puntos</span>
            </div>
          </div>
          <p className="consigna">{ej.consigna}</p>
          {ej.items.map((it, j) => (
            <Item key={`${examen.id}-${i}-${j}`} it={it} k={`${examen.id}:${i}:${j}`} estado={prog[`${examen.id}:${i}:${j}`]} marcar={marcar} />
          ))}
        </section>
      ))}

      <nav className="pager">
        {prev ? <a className="btn ghost" href={`#${prev.id}`}>← {prev.nombre}</a> : <span />}
        {next ? <a className="btn" href={`#${next.id}`}>{next.nombre} →</a> : <a className="btn" href="#teoria">Ver teoría →</a>}
      </nav>
    </main>
  )
}

function Panel({ titulo, meta, abierto, onToggle, children, tono }) {
  return (
    <div className={`panel ${abierto ? 'open' : ''} ${tono || ''}`}>
      <button className="panel-btn" aria-expanded={abierto} onClick={onToggle}>
        <span className="panel-t">{titulo}</span>
        {meta && <span className="panel-meta">{meta}</span>}
        <span className="chev" aria-hidden="true">▾</span>
      </button>
      {abierto && <div className="panel-body">{children}</div>}
    </div>
  )
}

function Item({ it, k, estado, marcar }) {
  const [open, setOpen] = useState({})
  const [nPistas, setNPistas] = useState(0)
  const [nPasos, setNPasos] = useState(1)
  const tog = (p) => setOpen((o) => ({ ...o, [p]: !o[p] }))

  return (
    <article className="item">
      <div className="item-enun">
        {it.label && <span className="item-label">{it.label})</span>}
        <div className="enun-body">
          <Tex>{it.enunciado}</Tex>
          {it.grafico && <Grafico spec={it.grafico} titulo="Gráfico del área sombreada" />}
        </div>
      </div>

      <div className="paneles">
        <Panel titulo="Concepto" meta={it.temas.map((t) => teoriaPorId[t].corto).join(' · ')} abierto={open.c} onToggle={() => tog('c')} tono="t-concepto">
          {it.temas.map((t) => (
            <FichaTeoria key={t} t={teoriaPorId[t]} compacta />
          ))}
        </Panel>

        <Panel titulo="Pistas" meta={`${nPistas} de ${it.pistas.length}`} abierto={open.p} onToggle={() => tog('p')} tono="t-pista">
          <ol className="pistas">
            {it.pistas.slice(0, nPistas).map((p, i) => (
              <li key={i}>
                <span className="pista-n">Pista {i + 1}</span>
                <Tex>{p}</Tex>
              </li>
            ))}
          </ol>
          {nPistas < it.pistas.length ? (
            <button className="btn sm" onClick={() => setNPistas(nPistas + 1)}>
              {nPistas === 0 ? 'Ver la primera pista' : 'Ver otra pista'}
            </button>
          ) : (
            <p className="nota">Ya viste todas las pistas. Si sigue sin salir, abrí la resolución.</p>
          )}
        </Panel>

        <Panel titulo="Resolución paso a paso" meta={`${Math.min(nPasos, it.pasos.length)} de ${it.pasos.length}`} abierto={open.r} onToggle={() => tog('r')} tono="t-pasos">
          <ol className="pasos">
            {it.pasos.slice(0, nPasos).map((p, i) => (
              <li key={i}>
                <Tex>{p}</Tex>
              </li>
            ))}
          </ol>
          {it.graficoSolucion && nPasos >= it.pasos.length && <Grafico spec={it.graficoSolucion} titulo="Gráfico del área buscada" />}
          <div className="acciones">
            {nPasos < it.pasos.length ? (
              <>
                <button className="btn sm" onClick={() => setNPasos(nPasos + 1)}>Siguiente paso</button>
                <button className="btn sm ghost" onClick={() => setNPasos(it.pasos.length)}>Mostrar todo</button>
              </>
            ) : (
              <button className="btn sm ghost" onClick={() => setNPasos(1)}>Volver al primer paso</button>
            )}
          </div>
        </Panel>

        <Panel titulo="Respuesta final" abierto={open.f} onToggle={() => tog('f')} tono="t-resp">
          <div className="respuesta">
            <Tex>{it.respuesta}</Tex>
          </div>
        </Panel>
      </div>

      <div className="autoeval" role="group" aria-label="¿Cómo te fue?">
        <span>¿Cómo te fue?</span>
        {ESTADOS.map((e) => (
          <button key={e.v} className={`chip-est ${e.v} ${estado === e.v ? 'on' : ''}`} aria-pressed={estado === e.v} onClick={() => marcar(k, e.v)}>
            {e.label}
          </button>
        ))}
      </div>
    </article>
  )
}

/* ---------- Teoría ---------- */
function FichaTeoria({ t, compacta }) {
  return (
    <div className={`ficha ${compacta ? 'compacta' : ''}`} id={compacta ? undefined : `ficha-${t.id}`}>
      <h3>{t.titulo}</h3>
      <div className="f-cuando">
        <span className="f-tag">Cuándo</span>
        <Tex>{t.cuando}</Tex>
      </div>
      <div className="f-formula">
        <Tex>{t.formula}</Tex>
      </div>
      <ol className="f-pasos">
        {t.pasos.map((p, i) => (
          <li key={i}>
            <Tex>{p}</Tex>
          </li>
        ))}
      </ol>
      <div className="f-ejemplo">
        <span className="f-tag">Ejemplo</span>
        <Tex>{t.ejemplo}</Tex>
      </div>
    </div>
  )
}

function Teoria() {
  const grupos = useMemo(() => {
    const g = {}
    teoria.forEach((t) => (g[t.grupo] ||= []).push(t))
    const orden = ['Funciones y derivadas', 'Integrales', 'Aplicaciones', 'Ecuaciones diferenciales']
    return Object.entries(g).sort((x, y) => orden.indexOf(x[0]) - orden.indexOf(y[0]))
  }, [])
  return (
    <main className="wrap">
      <header className="ex-head">
        <div>
          <p className="eyebrow">Teoría</p>
          <h1>Fichas de métodos</h1>
        </div>
      </header>
      <nav className="indice" aria-label="Índice de fichas">
        {teoria.map((t) => (
          <button key={t.id} className="chip-link" onClick={() => document.getElementById(`ficha-${t.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
            {t.corto}
          </button>
        ))}
      </nav>
      {grupos.map(([g, ts]) => (
        <section key={g} className="grupo">
          <div className="grupo-head">
            <h2>{g}</h2>
          </div>
          <div className="fichas">
            {ts.map((t) => (
              <FichaTeoria key={t.id} t={t} />
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}

/* ---------- App ---------- */
export default function App() {
  const ruta = useRuta()
  const { prog, marcar, reiniciar } = useProgreso()
  const examen = examenPorId[ruta]

  return (
    <>
      <header className="topbar">
        <div className="topbar-in">
          <a className="marca" href="#">
            <span className="marca-int" aria-hidden="true">∫</span>
            <span>Repaso AM I</span>
          </a>
          <nav className="topnav">
            <a href="#" className={(examen ? examen.instancia === 'parcial' : ruta === '') ? 'on' : ''}>Parcial</a>
            <a href="#final" className={(examen ? examen.instancia === 'final' : ruta === 'final') ? 'on' : ''}>Final</a>
            <a href="#teoria" className={ruta === 'teoria' ? 'on' : ''}>Teoría</a>
          </nav>
        </div>
      </header>
      {ruta === 'teoria' ? (
        <Teoria />
      ) : examen ? (
        <Examen key={examen.id} examen={examen} prog={prog} marcar={marcar} />
      ) : (
        <Inicio key={ruta === 'final' ? 'final' : 'parcial'} prog={prog} reiniciar={reiniciar} instancia={ruta === 'final' ? 'final' : 'parcial'} />
      )}
      <footer className="pie">
        <div className="wrap">Análisis Matemático I · material de práctica para el 2° parcial y el final · el progreso se guarda solo en este navegador</div>
      </footer>
    </>
  )
}
