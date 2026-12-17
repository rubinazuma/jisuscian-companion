import type { Metadata } from 'next'
import { SigillumSection } from '@/components/sigillum-section'
import { getGallery } from '@/lib/gallery'

// Las capturas las edita el administrador, así que la página se genera en cada visita.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'SIGILLUM: Las Sombras de Dios — JisuscianGames',
  description:
    'Survival horror y RPG histórico en primera persona ambientado en la Peste Negra de 1348, en la ribera del Órbigo (León).',
  alternates: { canonical: '/sigillum' },
}

export default async function Page() {
  const [shots, astorga] = await Promise.all([getGallery('sigillum'), getGallery('astorga')])
  return (
    <main>
      <SigillumSection shots={shots} astorga={astorga} />
    </main>
  )
}
