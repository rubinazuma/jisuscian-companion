import type { Metadata } from 'next'
import { PressSection } from '@/components/press-card'
import { NewsSection } from '@/components/news-section'

export const metadata: Metadata = {
  title: 'Noticias y avances — JisuscianGames',
  description: 'Novedades del estudio, avances de SIGILLUM: Las Sombras de Dios y devlogs.',
  alternates: { canonical: '/noticias' },
}

export default function Page() {
  return (
    <main>
      <PressSection />
      <NewsSection />
    </main>
  )
}
