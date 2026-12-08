import type { Metadata } from 'next'
import { ContactSection } from '@/components/contact-section'

export const metadata: Metadata = {
  title: 'Contacto — JisuscianGames',
  description: 'Escribe a JisuscianGames o síguenos en redes: correo, X, YouTube, Instagram, TikTok, Reddit e itch.io.',
  alternates: { canonical: '/contacto' },
}

export default function Page() {
  return (
    <main>
      <ContactSection />
    </main>
  )
}
