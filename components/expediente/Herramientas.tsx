import { Revelar } from '@/components/Revelar'
import { textos, type Idioma } from '@/lib/contenido'
import s from './expediente.module.css'

export function Herramientas({ idioma, numero }: { idioma: Idioma; numero: number }) {
  const t = textos[idioma].herramientas
  return (
    <section id="herramientas" className={s.seccion} aria-labelledby="titulo-herramientas">
      <div className={s.tituloFila}>
        <h2 id="titulo-herramientas" className={s.titulo}>
          <span className={s.parrafo}>§{numero}</span> {t.titulo}
        </h2>
        <p className={s.intro}>{t.nota}</p>
      </div>
      <div className={s.inventario}>
        {t.grupos.map((g, i) => (
          <Revelar key={g.nombre} className={s.cajon} retraso={i * 60}>
            <h3 className={s.cajonEtiqueta}>
              <span>{String(i + 1).padStart(2, '0')}</span> {g.nombre}
            </h3>
            <ul>
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Revelar>
        ))}
      </div>
    </section>
  )
}
