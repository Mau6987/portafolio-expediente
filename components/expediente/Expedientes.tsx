'use client'

import { useState } from 'react'
import { Captura } from '@/components/Captura'
import { textos, type Idioma } from '@/lib/contenido'
import { Clip } from './Clip'
import s from './expediente.module.css'

export function Expedientes({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].proyectos
  const [activo, setActivo] = useState(0)
  const p = t.items[activo]
  const e = t.etiquetas

  return (
    <section id="proyectos" className={s.seccion} aria-labelledby="titulo-proyectos">
      <h2 id="titulo-proyectos" className={s.titulo}>
        {t.titulo}
      </h2>
      <div role="tablist" aria-label={t.titulo} className={s.pestanas}>
        {t.items.map((item, i) => (
          <button
            key={item.id}
            id={`pestana-${item.id}`}
            role="tab"
            type="button"
            aria-selected={i === activo}
            aria-controls="carpeta"
            className={s.pestana}
            onClick={() => setActivo(i)}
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
          {(p.repo || p.demo) && (
            <p className={s.enlaces}>
              {p.demo && <a href={p.demo}>{t.demo} ↗</a>}
              {p.repo && <a href={p.repo}>{t.codigo} ↗</a>}
            </p>
          )}
        </article>
        <div key={`foto-${p.id}`} className={s.fotoMarco}>
          <Clip className={s.clip} />
          <div className={`${s.polaroid} ${s.polaroidAncha} ${s.cae}`}>
            <Captura proyecto={p} className={s.captura} sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  )
}
