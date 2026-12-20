import { FeaturedGame } from '@/components/featured-game'
import { Hero } from '@/components/hero'
import { PressSection } from '@/components/press-card'
import { StudioSection } from '@/components/studio-section'
import { VideoFeature } from '@/components/video-feature'

export default function Page() {
  return (
    <main>
      <VideoFeature />
      <PressSection compact />
      <Hero />
      <FeaturedGame />
      <StudioSection />
    </main>
  )
}
