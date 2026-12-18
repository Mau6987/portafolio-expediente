import { Revelar } from '@/components/Revelar'
import { textos, type Idioma } from '@/lib/contenido'
import s from './expediente.module.css'

export function Procedimiento({ idioma, numero }: { idioma: Idioma; numero: number }) {
  const t = textos[idioma].proceso
  return (
    <section id="procedimiento" className={s.seccion} aria-labelledby="titulo-procedimiento">
      <h2 id="titulo-procedimiento" className={s.titulo}>
        <span className={s.parrafo}>§{numero}</span> {t.titulo}
      </h2>
      <ol className={s.pasos}>
        {t.pasos.map((p, i) => (
          <Revelar key={p.titulo} como="li" retraso={i * 140} className={s.paso}>
            <span className={s.pasoNum}>{String(i + 1).padStart(2, '0')}</span>
            <h3>{p.titulo}</h3>
            <p>{p.desc}</p>
            <span className={s.pasoSello} aria-hidden="true">
              {t.sello}
            </span>
          </Revelar>
        ))}
      </ol>
    </section>
  )
}
