import type { Metadata } from 'next'
import { ProfessionalsSection } from '@/components/professionals-section'
import { SupportSection } from '@/components/support-section'

export const metadata: Metadata = {
  title: 'Profesionales y apoyo — JisuscianGames',
  description: 'Información para profesionales del sector y formas de apoyar el desarrollo de SIGILLUM.',
  alternates: { canonical: '/profesionales' },
}

export default function Page() {
  return (
    <main>
      <ProfessionalsSection />
      <SupportSection />
    </main>
  )
}
