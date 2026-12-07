import { NewsSection } from '@/components/news-section'
import { SupportSection } from '@/components/support-section'
import { ContactSection } from '@/components/contact-section'
import { Hero } from '@/components/hero'
import { ProfessionalsSection } from '@/components/professionals-section'
import { SigillumSection } from '@/components/sigillum-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StudioSection } from '@/components/studio-section'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StudioSection />
        <SigillumSection />
        <NewsSection />
        <ProfessionalsSection />
        <SupportSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
