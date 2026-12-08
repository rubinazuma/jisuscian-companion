import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { Embers } from '@/components/embers'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { Button } from '@/components/ui/button'
import { getT } from '@/lib/lang-server'

export async function Hero() {
  const { t } = await getT()
  return (
    <section id="inicio" className="relative isolate overflow-hidden border-b">
      <Embers />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-28 lg:py-36">
        <div className="flex flex-col items-start gap-6">
          <Reveal>
            <Eyebrow>{t('Estudio indie · Bilbao, Bizkaia', 'Indie studio · Bilbao, Biscay')}</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {t('Un estudio diminuto con una ambición enorme.', 'A tiny studio with an enormous ambition.')}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {t(
                'Somos JisuscianGames: un desarrollador y un colaborador que hacen videojuegos desde Bilbao por pura pasión. Ahora mismo damos forma a ',
                'We are JisuscianGames: one developer and one collaborator making games from Bilbao out of pure passion. Right now we are shaping ',
              )}
              <span className="text-foreground">SIGILLUM: Las Sombras de Dios</span>
              {t(', un survival horror histórico ambientado en la Peste Negra.', ', a historical survival horror set during the Black Death.')}
            </p>
          </Reveal>
          <Reveal delay={300} className="flex flex-wrap gap-3 pt-2">
            <Button size="lg" className="h-11 px-5" nativeButton={false} render={<Link href="/sigillum" />}>
              {t('Descubre SIGILLUM', 'Discover SIGILLUM')}
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-5"
              nativeButton={false}
              render={<Link href="/sigillum#teaser" />}
            >
              <Play data-icon="inline-start" />
              {t('Ver el teaser', 'Watch the teaser')}
            </Button>
          </Reveal>
        </div>

        <div className="order-first flex justify-center md:order-last md:justify-end">
          <Image
            src="/images/jisuscian-games-logo.webp"
            alt={t('Logotipo de JisuscianGames: monograma JG rematado por una cabeza de dragón', 'JisuscianGames logo: a JG monogram topped by a dragon head')}
            width={1100}
            height={1009}
            priority
            className="float-y h-auto w-44 drop-shadow-[0_0_40px_oklch(0.63_0.17_27/25%)] sm:w-56 md:w-full md:max-w-sm"
          />
        </div>
      </div>
    </section>
  )
}
