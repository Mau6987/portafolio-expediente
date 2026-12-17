import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PaginaExpediente } from '@/components/expediente/PaginaExpediente'
import { esIdioma } from '@/lib/contenido'

// Vista previa del diseño "Expediente", aunque no sea el publicado en la portada.
export const metadata: Metadata = { robots: { index: false } }

export default async function VistaExpediente({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!esIdioma(lang)) notFound()
  return <PaginaExpediente idioma={lang} ruta="/expediente" />
}
