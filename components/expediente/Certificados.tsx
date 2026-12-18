import { Revelar } from '@/components/Revelar'
import { textos, type Idioma } from '@/lib/contenido'
import s from './expediente.module.css'

export function Certificados({ idioma, numero }: { idioma: Idioma; numero: number }) {
  const t = textos[idioma].certificados
  return (
    <section id="certificados" className={s.seccion} aria-labelledby="titulo-certificados">
      <h2 id="titulo-certificados" className={s.titulo}>
        <span className={s.parrafo}>§{numero}</span> {t.titulo}
      </h2>
      <ul className={s.certificados}>
        {t.items.map((c, i) => (
          <Revelar key={c.titulo} como="li" retraso={i * 120} className={`${s.hoja} ${s.certificado}`}>
            <span className={s.grapa} aria-hidden="true" />
            <p className={s.membrete}>{idioma === 'es' ? 'Certificado' : 'Certificate'}</p>
            <h3>{c.titulo}</h3>
            <p className={s.certificadoEmisor}>{c.emisor}</p>
          </Revelar>
        ))}
      </ul>
    </section>
  )
}
