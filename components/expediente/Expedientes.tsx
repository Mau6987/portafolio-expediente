'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { Captura } from '@/components/Captura'
import { textos, type Idioma } from '@/lib/contenido'
import { Clip } from './Clip'
import s from './expediente.module.css'

export function Expedientes({ idioma, numero }: { idioma: Idioma; numero: number }) {
  const t = textos[idioma].proyectos
  const te = textos[idioma].expediente
  const [activo, setActivo] = useState(0)
  const pestanas = useRef<(HTMLButtonElement | null)[]>([])
  const total = t.items.length
  const p = t.items[activo]
  const e = t.etiquetas

  function ir(i: number, enfocar = false) {
    const destino = (i + total) % total
    setActivo(destino)
    if (enfocar) pestanas.current[destino]?.focus()
  }

  // Flechas, Inicio y Fin para moverse entre pestañas, como pide el patrón de pestañas accesibles.
  function teclas(ev: KeyboardEvent) {
    const mapa: Record<string, number> = { ArrowRight: activo + 1, ArrowLeft: activo - 1, Home: 0, End: total - 1 }
    if (ev.key in mapa) {
      ev.preventDefault()
      ir(mapa[ev.key], true)
    }
  }

  return (
    <section id="proyectos" className={s.seccion} aria-labelledby="titulo-proyectos">
      <h2 id="titulo-proyectos" className={s.titulo}>
        <span className={s.parrafo}>§{numero}</span> {t.titulo}
      </h2>
      <div role="tablist" aria-label={t.titulo} className={s.pestanas} onKeyDown={teclas}>
        {t.items.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => {
              pestanas.current[i] = el
            }}
            id={`pestana-${item.id}`}
            role="tab"
            type="button"
            aria-selected={i === activo}
            aria-controls="carpeta"
            tabIndex={i === activo ? 0 : -1}
            className={s.pestana}
            onClick={() => ir(i)}
          >
            {String(i + 1).padStart(2, '0')} · {item.nombre}
          </button>
        ))}
      </div>
      <div id="carpeta" role="tabpanel" aria-labelledby={`pestana-${p.id}`} className={s.carpeta}>
        <article key={p.id} className={`${s.hoja} ${s.expediente} ${s.reparte}`}>
          <span className={`${s.sello} ${s.estampa}`}>{p.tipo}</span>
          <p className={s.membrete}>
            {e.expediente} {String(activo + 1).padStart(3, '0')}
          </p>
          <h3 className={s.expedienteNombre}>{p.nombre}</h3>
          <dl className={s.campos}>
            <div>
              <dt>{e.cliente}</dt>
              <dd>{p.cliente}</dd>
            </div>
            <div>
              <dt>{e.problema}</dt>
              <dd>{p.problema}</dd>
            </div>
            <div>
              <dt>{e.solucion}</dt>
              <dd>{p.solucion}</dd>
            </div>
            <div>
              <dt>{e.stack}</dt>
              <dd>{p.stack}</dd>
            </div>
          </dl>
          <div className={s.aportes}>
            <p className={s.campoEtiqueta}>{te.aportes}</p>
            <ul>
              {p.aportes.map((a, i) => (
                <li key={a} style={{ animationDelay: `${350 + i * 90}ms` }}>
                  <span className={s.casilla} data-marcada="true" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          {(p.repo || p.demo) && (
            <p className={s.enlaces}>
              {p.demo && <a href={p.demo}>{t.demo} ↗</a>}
              {p.repo && <a href={p.repo}>{t.codigo} ↗</a>}
            </p>
          )}
        </article>
        <div className={s.carpetaLado}>
          <div key={`foto-${p.id}`} className={s.fotoMarco}>
            <Clip className={s.clip} />
            <div className={`${s.polaroid} ${s.polaroidAncha} ${s.cae}`}>
              <Captura proyecto={p} className={s.captura} sizes="(min-width: 900px) 40vw, 100vw" />
            </div>
          </div>
          <div className={s.carpetaNav}>
            <button type="button" className={s.botonLinea} onClick={() => ir(activo - 1)} aria-label={`${te.anterior}: ${t.items[(activo - 1 + total) % total].nombre}`}>
              ← {te.anterior}
            </button>
            <span aria-live="polite">{te.hoja(activo + 1, total)}</span>
            <button type="button" className={s.botonTinta} onClick={() => ir(activo + 1)} aria-label={`${te.siguiente}: ${t.items[(activo + 1) % total].nombre}`}>
              {te.siguiente} →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
