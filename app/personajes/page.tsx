import type { Metadata } from 'next'
import { CharactersSection } from '@/components/characters-section'
import { getGallery } from '@/lib/gallery'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Personajes: Fray Sancho y el Antruejo — SIGILLUM',
  description:
    'Conoce a Fray Sancho de Benavides, el Inquisidor, y al Antruejo ritual, la tradición leonesa que SIGILLUM lleva a la Peste Negra de 1348.',
  alternates: { canonical: '/personajes' },
}

export default async function Page() {
  const [sancho, antruejo] = await Promise.all([getGallery('fray-sancho'), getGallery('antruejo')])
  return (
    <main>
      <CharactersSection sancho={sancho} antruejo={antruejo} />
    </main>
  )
}
