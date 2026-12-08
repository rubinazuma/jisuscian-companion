import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { Button } from '@/components/ui/button'
import { getT } from '@/lib/lang-server'

/** Banda de la portada de inicio que presenta el juego con su arte principal. */
export async function FeaturedGame() {
  const { t } = await getT()
  return (
    <section aria-labelledby="destacado-titulo" className="relative isolate overflow-hidden border-b">
      <Image
        src="/images/sigillum/portada-cementerio.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-top opacity-20 blur-sm"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/90 to-background/60" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <Reveal className="flex flex-col items-start gap-6">
          <Eyebrow>{t('Nuestro proyecto', 'Our project')}</Eyebrow>
          <h2 id="destacado-titulo" className="font-serif text-4xl font-semibold tracking-wide text-balance md:text-5xl">
            {t('León, 1348. La fe no basta para salvar la mente.', 'León, 1348. Faith alone will not save your mind.')}
          </h2>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            {t(
              'SIGILLUM: Las Sombras de Dios es un survival horror y RPG histórico en primera persona. Eres Fray Sancho, inquisidor enviado a la ribera del Órbigo tras el rastro de la Peste Negra y de los horrores que se esconden en la niebla.',
              'SIGILLUM: Las Sombras de Dios is a first-person historical survival horror RPG. You are Friar Sancho, an inquisitor sent to the Órbigo riverbank on the trail of the Black Death and the horrors hiding in the mist.',
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="h-11 px-5" nativeButton={false} render={<Link href="/sigillum" />}>
              {t('Ver el juego', 'See the game')}
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button size="lg" variant="outline" className="h-11 px-5" nativeButton={false} render={<Link href="/personajes" />}>
              {t('Conocer a los personajes', 'Meet the characters')}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150} className="flex justify-center md:justify-end">
          <Link href="/sigillum" className="zoom-wrap lift block max-w-xs overflow-hidden rounded-lg border" aria-label={t('Ir a la página de SIGILLUM', 'Go to the SIGILLUM page')}>
            <Image
              src="/images/sigillum/portada-cementerio.webp"
              alt={t('Fray Sancho, de hábito y con espada, abate a un muerto viviente en un cementerio bajo la luna llena', 'Friar Sancho, in his habit and sword in hand, cuts down an undead creature in a graveyard under a full moon')}
              width={768}
              height={1375}
              sizes="(min-width: 768px) 320px, 80vw"
              className="zoom-img h-auto w-full"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
