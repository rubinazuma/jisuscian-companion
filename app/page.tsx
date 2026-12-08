import { FeaturedGame } from '@/components/featured-game'
import { Hero } from '@/components/hero'
import { StudioSection } from '@/components/studio-section'

export default function Page() {
  return (
    <main>
      <Hero />
      <FeaturedGame />
      <StudioSection />
    </main>
  )
}
