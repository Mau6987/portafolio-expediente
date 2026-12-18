import { notFound } from 'next/navigation'
import { PaginaExpediente } from '@/components/expediente/PaginaExpediente'
import { esIdioma } from '@/lib/contenido'

export default async function Inicio({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!esIdioma(lang)) notFound()
  return <PaginaExpediente idioma={lang} ruta="" />
}
