import Image from 'next/image'
import { Revelar } from '@/components/Revelar'
import { contacto, textos, type Idioma } from '@/lib/contenido'
import { Clip } from './Clip'
import { CotizadorOrden } from './CotizadorOrden'
import { Expedientes } from './Expedientes'
import { maquina, titular } from './fuentes'
import s from './expediente.module.css'

export function PaginaExpediente({ idioma, ruta }: { idioma: Idioma; ruta: string }) {
  const t = textos[idioma]
  const otro = idioma === 'es' ? 'en' : 'es'

  return (
    <div className={`${s.pagina} ${titular.variable} ${maquina.variable}`}>
      <header className={s.cabecera}>
        <a href="#perfil" className={s.marca}>
          M. ARCANI · {idioma === 'es' ? 'ING. DE SISTEMAS' : 'SYSTEMS ENG.'}
        </a>
        <nav aria-label={idioma === 'es' ? 'Principal' : 'Main'} className={s.nav}>
          <a href="#servicios">{t.nav.servicios}</a>
          <a href="#proyectos">{t.nav.proyectos}</a>
          <a href={`/${otro}${ruta}`} hrefLang={otro} lang={otro}>
            {t.nav.otroIdioma}
          </a>
          <a href="#cotizar" className={s.botonTinta}>
            {t.nav.cotizar}
          </a>
        </nav>
      </header>

      <main>
        <section id="perfil" className={s.seccion}>
          <article className={`${s.hoja} ${s.ficha} ${s.reparte}`}>
            <span className={`${s.sello} ${s.estampa}`}>{t.perfil.ficha.sello}</span>
            <div className={s.fotoMarco}>
              <Clip className={s.clip} />
              <div className={`${s.polaroid} ${s.cae}`}>
                <Image src="/mauricio.webp" alt={t.perfil.nombre} width={200} height={240} priority />
              </div>
            </div>
            <div className={s.fichaCuerpo}>
              <p className={s.membrete}>{t.perfil.ficha.titulo}</p>
              <div>
                <p className={s.campoEtiqueta}>{idioma === 'es' ? 'Nombre' : 'Name'}</p>
                <h1 className={s.nombre}>{t.perfil.nombre}</h1>
              </div>
              <p className={s.intro}>{t.perfil.intro}</p>
              <dl className={s.campos}>
                {t.perfil.ficha.campos.map((c) => (
                  <div key={c.etiqueta}>
                    <dt>{c.etiqueta}</dt>
                    <dd>{c.valor.join(' ')}</dd>
                  </div>
                ))}
              </dl>
              <div className={s.botones}>
                <a href={contacto.cv} download className={s.botonTinta}>
                  {t.nav.cv} ↓
                </a>
                <a href={contacto.github} className={s.botonLinea}>
                  GitHub
                </a>
                <a href={contacto.linkedin} className={s.botonLinea}>
                  LinkedIn
                </a>
              </div>
            </div>
          </article>
        </section>

        <section id="servicios" className={s.seccion} aria-labelledby="titulo-servicios">
          <h2 id="titulo-servicios" className={s.titulo}>
            {t.servicios.titulo}
          </h2>
          <ol className={s.servicios}>
            {t.servicios.items.map((sv, i) => (
              <Revelar key={sv.id} como="li" retraso={i * 90}>
                <a href="#cotizar" className={s.servicio}>
                  <span className={s.servicioNum}>§{i + 1}</span>
                  <span className={s.servicioTitulo}>{sv.titulo}</span>
                  <span className={s.puntos} aria-hidden="true" />
                  <span className={s.servicioDesc}>{sv.desc}</span>
                </a>
              </Revelar>
            ))}
          </ol>
        </section>

        <Expedientes idioma={idioma} />

        <CotizadorOrden idioma={idioma} />
      </main>

      <footer className={s.pie}>
        <p>
          © {new Date().getFullYear()} {t.pie.derechos}
        </p>
        <div>
          <a href={contacto.github}>GitHub</a>
          <a href={contacto.linkedin}>LinkedIn</a>
          <a href={`https://wa.me/${contacto.whatsapp}`}>WhatsApp</a>
        </div>
      </footer>
    </div>
  )
}
