import { Revelar } from '@/components/Revelar'
import { textos, type Idioma } from '@/lib/contenido'
import s from './expediente.module.css'

export function Historial({ idioma, numero }: { idioma: Idioma; numero: number }) {
  const t = textos[idioma].trayectoria
  return (
    <section id="historial" className={s.seccion} aria-labelledby="titulo-historial">
      <h2 id="titulo-historial" className={s.titulo}>
        <span className={s.parrafo}>§{numero}</span> {t.titulo}
      </h2>
      <ol className={`${s.hoja} ${s.historial}`}>
        {t.items.map((h, i) => (
          <Revelar key={`${h.fecha}-${h.lugar}`} como="li" retraso={i * 70} className={s.hito}>
            <span className={s.hitoFecha}>{h.fecha}</span>
            <span className={s.hitoMarca} aria-hidden="true" />
            <div className={s.hitoCuerpo}>
              <h3>{h.titulo}</h3>
              <p className={s.hitoLugar}>{h.lugar}</p>
              {h.detalle && <p>{h.detalle}</p>}
            </div>
          </Revelar>
        ))}
      </ol>
    </section>
  )
}
