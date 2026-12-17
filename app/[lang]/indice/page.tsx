import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PaginaIndice } from '@/components/indice/PaginaIndice'
import { esIdioma } from '@/lib/contenido'

// Vista previa del diseño "Índice", aunque no sea el publicado en la portada.
export const metadata: Metadata = { robots: { index: false } }

export default async function VistaIndice({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!esIdioma(lang)) notFound()
  return <PaginaIndice idioma={lang} ruta="/indice" />
}
