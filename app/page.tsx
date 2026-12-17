import { FeaturedGame } from '@/components/featured-game'
import { Hero } from '@/components/hero'
import { StudioSection } from '@/components/studio-section'
import { VideoFeature } from '@/components/video-feature'

export default function Page() {
  return (
    <main>
      <VideoFeature />
      <Hero />
      <FeaturedGame />
      <StudioSection />
    </main>
  )
}
