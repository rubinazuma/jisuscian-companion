import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { InstagramIcon, TikTokIcon, XIcon } from '@/components/brand-icons'
import { Eyebrow } from '@/components/eyebrow'
import { GalleryGrid } from '@/components/gallery-grid'
import { Reveal } from '@/components/reveal'
import { Button } from '@/components/ui/button'
import type { GalleryItem } from '@/lib/gallery'
import { getT } from '@/lib/lang-server'
import { links } from '@/lib/site'

export async function CharactersSection({
  sancho,
  antruejo,
}: {
  sancho: GalleryItem[]
  antruejo: GalleryItem[]
}) {
  const { t } = await getT()

  const sanchoPoints = [
    t('Enviado desde Astorga a la comarca del Órbigo (1348).', 'Dispatched from Astorga to the Órbigo valley (1348).'),
    t(
      'Tras el rastro de la Peste Negra y los horrores ocultos en la niebla.',
      'Investigating the Black Death and the horrors lurking in the mist.',
    ),
    t(
      'Atrapado entre la ortodoxia de la fe, lo esotérico y su propia cordura.',
      'Torn between rigid faith, esoteric folklore, and his own sanity.',
    ),
  ]

  return (
    <section aria-labelledby="personajes-titulo" className="border-b">
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-20 md:py-28">
        <Reveal className="flex max-w-3xl flex-col gap-6">
          <Eyebrow>{t('Personajes', 'Characters')}</Eyebrow>
          <h1 id="personajes-titulo" className="text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
            {t('Rostros y máscaras de la ribera del Órbigo.', 'Faces and masks of the Órbigo riverbank.')}
          </h1>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            {t(
              'Dos figuras que definen el tono de SIGILLUM: el inquisidor que llega buscando respuestas y una tradición viva de León que el juego lleva a la oscuridad de 1348.',
              'Two figures that define the tone of SIGILLUM: the inquisitor who arrives looking for answers, and a living León tradition that the game takes into the darkness of 1348.',
            )}
          </p>
        </Reveal>

        {/* Fray Sancho */}
        <article id="fray-sancho" aria-labelledby="sancho-titulo" className="flex flex-col gap-12">
          <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <Reveal>
              <div className="zoom-wrap lift overflow-hidden rounded-lg border">
                <Image
                  src="/images/sigillum/fray-sancho-retrato.webp"
                  alt={t(
                    'Retrato de Fray Sancho de Benavides: hombre de pelo oscuro y barba, mirada fría y cuello de tela azul',
                    'Portrait of Friar Sancho de Benavides: a dark-haired, bearded man with a cold stare and a blue cloth collar',
                  )}
                  width={610}
                  height={768}
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="zoom-img h-auto w-full"
                />
              </div>
            </Reveal>
            <Reveal delay={120} className="flex flex-col gap-6">
              <p className="text-xs font-semibold tracking-[0.3em] text-brand uppercase">
                {t('El Inquisidor', 'The Inquisitor')}
              </p>
              <h2 id="sancho-titulo" className="font-serif text-4xl font-semibold tracking-wide text-balance md:text-5xl">
                Fray Sancho de Benavides
              </h2>
              <ul className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
                {sanchoPoints.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-brand" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <blockquote className="border-l border-brand pl-6 font-serif text-xl leading-relaxed text-pretty italic md:text-2xl">
                {t(
                  '«En el León de 1348, la fe no basta para salvar la mente.»',
                  '“In 1348 León, faith alone will not save your mind.”',
                )}
              </blockquote>
            </Reveal>
          </div>
          <GalleryGrid items={sancho} columns={3} />
        </article>

        {/* Antruejo */}
        <article id="antruejo" aria-labelledby="antruejo-titulo" className="flex flex-col gap-12">
          <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
            <Reveal delay={120} className="order-last flex flex-col gap-6 md:order-first">
              <p className="text-xs font-semibold tracking-[0.3em] text-brand uppercase">
                {t('Tradición leonesa', 'León tradition')}
              </p>
              <h2 id="antruejo-titulo" className="font-serif text-4xl font-semibold tracking-wide text-balance md:text-5xl">
                {t('El Antruejo ritual', 'The ritual Antruejo')}
              </h2>
              <div className="flex flex-col gap-4 leading-relaxed text-pretty text-muted-foreground">
                <p>
                  {t(
                    'El antruejo es el carnaval tradicional leonés: una fiesta ancestral, de origen pagano, que sigue viva en pueblos de la ribera del Órbigo como Llamas de la Ribera, Velilla de la Reina o Carrizo de la Ribera.',
                    'The antruejo is the traditional León carnival: an ancestral festival of pagan origin that is still alive in villages of the Órbigo riverbank such as Llamas de la Ribera, Velilla de la Reina and Carrizo de la Ribera.',
                  )}
                </p>
                <p>
                  {t(
                    'Sus máscaras y disfraces se elaboran con materiales como troncos, cráneos de animales y pieles. Su origen exacto sigue siendo incierto, y se ha relacionado con antiguos ritos de fertilidad y de paso.',
                    'Its masks and costumes are made from materials such as logs, animal skulls and skins. Its exact origin remains uncertain, and it has been linked to ancient fertility and initiation rites.',
                  )}
                </p>
                <p>
                  {t(
                    'SIGILLUM recoge esa herencia del Órbigo en el Antruejo ritual: una figura de cuernos, ojos enrojecidos y lana que pertenece a la misma tierra que recorre Fray Sancho.',
                    'SIGILLUM takes that Órbigo heritage into the ritual Antruejo: a figure of horns, reddened eyes and wool that belongs to the same land Friar Sancho walks.',
                  )}
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="zoom-wrap lift overflow-hidden rounded-lg border">
                <Image
                  src="/images/sigillum/antruejo-retrato.webp"
                  alt={t(
                    'Antruejo ritual: figura con máscara oscura de cuernos y ojos rojos, vestida con lana y un collar de nueces',
                    'Ritual Antruejo: a figure in a dark horned mask with red eyes, dressed in wool and a necklace of nuts',
                  )}
                  width={660}
                  height={768}
                  sizes="(min-width: 768px) 35vw, 90vw"
                  className="zoom-img h-auto w-full"
                />
              </div>
            </Reveal>
          </div>
          <GalleryGrid items={antruejo} columns={3} />
        </article>

        <Reveal className="flex flex-col items-start gap-5 border-t pt-10">
          <h2 className="font-serif text-2xl font-semibold md:text-3xl">
            {t('Más de estos personajes, en nuestras redes', 'More of these characters, on our socials')}
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" variant="outline" className="h-11 px-5" nativeButton={false} render={<a href={links.instagram} target="_blank" rel="noopener noreferrer" />}>
              <InstagramIcon data-icon="inline-start" />
              Instagram
              <ArrowUpRight data-icon="inline-end" />
            </Button>
            <Button size="lg" variant="outline" className="h-11 px-5" nativeButton={false} render={<a href={links.tiktok} target="_blank" rel="noopener noreferrer" />}>
              <TikTokIcon data-icon="inline-start" />
              TikTok
              <ArrowUpRight data-icon="inline-end" />
            </Button>
            <Button size="lg" variant="outline" className="h-11 px-5" nativeButton={false} render={<a href={links.x} target="_blank" rel="noopener noreferrer" />}>
              <XIcon data-icon="inline-start" />
              X
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
