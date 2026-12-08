import type { Metadata } from 'next'
import { ProfileSection } from '@/components/profile-section'

export const metadata: Metadata = {
  title: 'Mi perfil — JisuscianGames',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <main>
      <ProfileSection />
    </main>
  )
}
