import { notFound } from 'next/navigation'
import { PaginaExpediente } from '@/components/expediente/PaginaExpediente'
import { PaginaIndice } from '@/components/indice/PaginaIndice'
import { esIdioma } from '@/lib/contenido'

// Elige el diseño publicado con NEXT_PUBLIC_DISENO ("indice" o "expediente").
const diseno = process.env.NEXT_PUBLIC_DISENO === 'expediente' ? 'expediente' : 'indice'

export default async function Inicio({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!esIdioma(lang)) notFound()
  return diseno === 'expediente' ? <PaginaExpediente idioma={lang} ruta="" /> : <PaginaIndice idioma={lang} ruta="" />
}
