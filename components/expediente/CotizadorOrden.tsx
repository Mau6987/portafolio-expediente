'use client'

import { useState } from 'react'
import { useCotizador } from '@/components/useCotizador'
import { contacto, textos, type Idioma } from '@/lib/contenido'
import s from './expediente.module.css'

export function CotizadorOrden({ idioma, numero }: { idioma: Idioma; numero: number }) {
  const t = textos[idioma].cotizador
  const c = useCotizador(idioma)
  // La casilla se marca un instante antes de pasar a la siguiente pregunta.
  const [marcada, setMarcada] = useState<string | null>(null)

  function elegir(id: string) {
    if (marcada) return
    setMarcada(id)
    const espera = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320
    window.setTimeout(() => {
      c.elegir(id)
      setMarcada(null)
    }, espera)
  }

  return (
    <section id="cotizar" className={`${s.seccion} ${s.cotizador}`} aria-labelledby="titulo-cotizar">
      <div className={s.cotizadorIntro}>
        <h2 id="titulo-cotizar" className={s.titulo}>
          <span className={s.parrafo}>§{numero}</span> {t.titulo}
        </h2>
        <p className={s.intro}>{t.intro}</p>
        <p className={s.intro}>
          {t.directo}
          <br />
          <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
        </p>
      </div>

      <div className={`${s.hoja} ${s.orden}`}>
        <div className={s.ordenCabeza}>
          <span>{idioma === 'es' ? 'Orden de trabajo' : 'Work order'}</span>
          <span aria-live="polite">{c.textoPaso}</span>
        </div>

        {c.estado.elegidas.length > 0 && (
          <ol className={s.lineasHechas}>
            {c.estado.elegidas.map((e) => (
              <li key={e}>
                <span className={s.casilla} data-marcada="true" aria-hidden="true" />
                {e}
              </li>
            ))}
          </ol>
        )}

        {!c.esFinal ? (
          <fieldset key={c.clavePaso} className={s.pregunta}>
            <legend className={s.preguntaTitulo}>
              {c.estado.indice + 1}. {c.estado.pregunta}
            </legend>
            {c.estado.opciones.map((o, i) => (
              <button key={o.id} type="button" className={s.opcion} style={{ animationDelay: `${60 + i * 60}ms` }} onClick={() => elegir(o.id)}>
                <span className={s.casilla} data-marcada={marcada === o.id} aria-hidden="true" />
                <span className={s.opcionTexto}>
                  {o.texto}
                  {o.desc && <small>{o.desc}</small>}
                </span>
              </button>
            ))}
          </fieldset>
        ) : (
          <div key={c.clavePaso} className={s.final}>
            <span className={`${s.sello} ${s.estampa}`}>{idioma === 'es' ? 'Listo para enviar' : 'Ready to send'}</span>
            <p className={s.preguntaTitulo}>{t.listo}</p>
            <label htmlFor="nombre-orden" className={s.campoEtiqueta}>
              {t.nombreEtiqueta}
            </label>
            <input id="nombre-orden" type="text" value={c.nombre} onChange={(e) => c.setNombre(e.target.value)} placeholder={t.nombrePlaceholder} autoComplete="name" className={s.firma} />
            <pre className={s.mensaje}>{c.mensaje}</pre>
            <div className={s.botones}>
              <a href={c.whatsapp} target="_blank" rel="noopener noreferrer" className={s.botonTinta}>
                {t.enviarWa} →
              </a>
              <a href={c.correo} className={s.botonLinea}>
                {t.enviarCorreo}
              </a>
            </div>
          </div>
        )}

        {c.puedeVolver && (
          <div className={s.ordenPie}>
            <button type="button" className={s.botonTexto} onClick={c.volver}>
              ← {t.atras}
            </button>
            {c.esFinal && (
              <button type="button" className={s.botonTexto} onClick={c.reiniciar}>
                {t.reiniciar}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
