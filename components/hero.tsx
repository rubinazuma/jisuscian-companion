import Image from 'next/image'
import { ArrowRight, Play } from 'lucide-react'
import { Eyebrow } from '@/components/eyebrow'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section id="inicio" className="border-b">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-28 lg:py-36">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow>Estudio indie · Bilbao, Bizkaia</Eyebrow>
          <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Un estudio diminuto con una ambición enorme.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Somos JisuscianGames: un desarrollador y un colaborador que hacen
            videojuegos desde Bilbao por pura pasión. Ahora mismo damos forma a{' '}
            <span className="text-foreground">
              SIGILLUM: Las Sombras de Dios
            </span>
            , un survival horror histórico ambientado en la Peste Negra.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              size="lg"
              className="h-11 px-5"
              nativeButton={false}
              render={<a href="#sigillum" />}
            >
              Descubre SIGILLUM
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-5"
              nativeButton={false}
              render={<a href="#teaser" />}
            >
              <Play data-icon="inline-start" />
              Ver el teaser
            </Button>
          </div>
        </div>

        <div className="order-first flex justify-center md:order-last md:justify-end">
          <Image
            src="/images/jisuscian-games-logo.webp"
            alt="Logotipo de JisuscianGames: monograma JG rematado por una cabeza de dragón"
            width={1100}
            height={1009}
            priority
            className="h-auto w-44 sm:w-56 md:w-full md:max-w-sm"
          />
        </div>
      </div>
    </section>
  )
}
