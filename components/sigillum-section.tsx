import Image from 'next/image'
import {
  ArrowUpRight,
  Cpu,
  Landmark,
  MapPin,
  ScanLine,
  ScrollText,
  Skull,
  Swords,
} from 'lucide-react'
import { ItchIcon, YouTubeIcon } from '@/components/brand-icons'
import { Eyebrow } from '@/components/eyebrow'
import { TeaserVideo } from '@/components/teaser-video'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  gameFacts,
  gameGenres,
  gameScreenshots,
  links,
  teaser,
} from '@/lib/site'

const features = [
  {
    icon: Swords,
    title: 'Combate cuerpo a cuerpo sin red',
    text: 'Combate táctico y pesado en primera persona donde cada golpe cuenta. Gestiona bien tu aguante: un ataque fallido te deja completamente expuesto.',
  },
  {
    icon: Skull,
    title: 'Terror poco convencional',
    text: 'Sin sustos baratos. El verdadero terror está en un entorno despiadado, en la escasez de recursos y en el pavor visceral del siglo XIV.',
  },
  {
    icon: ScrollText,
    title: 'Profundidad de RPG histórico',
    text: 'Una estética medieval oscura y con los pies en la tierra, guiada por decisiones tácticas, mecánicas de combate exigentes y supervivencia.',
  },
  {
    icon: Cpu,
    title: 'Hecho en Unreal Engine 5',
    text: 'Desarrollado en solitario en UE5, con modelos MetaHuman muy detallados, animaciones hechas a mano y físicas de cámara inmersivas.',
  },
]

const history = [
  {
    icon: Landmark,
    title: 'Nombres reales',
    text: 'Los lugares y los nombres del juego son reales, no inventados: SIGILLUM parte de la historia de la zona y no de una fantasía genérica.',
  },
  {
    icon: ScanLine,
    title: 'Escaneos de estructuras reales',
    text: 'Las estructuras de la ribera del Órbigo se llevan al juego a partir de escaneos reales, para que lo que recorres esté anclado en lo que existe.',
  },
  {
    icon: MapPin,
    title: 'Un territorio concreto',
    text: 'Todo ocurre en la ribera del Órbigo, en León, en 1348: un lugar reconocible y no un mapa de escenario.',
  },
]

const subheadingClass =
  'font-serif text-3xl font-semibold tracking-wide md:text-4xl'

export function SigillumSection() {
  return (
    <section id="sigillum" aria-labelledby="sigillum-titulo" className="border-b">
      <div className="relative isolate overflow-hidden border-b">
        <Image
          src="/images/sigillum/bestiario.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-25"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-b from-background/70 via-background/85 to-background"
          aria-hidden="true"
        />
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 py-20 text-center md:py-28">
          <Eyebrow>
            Proyecto en desarrollo
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
          </Eyebrow>
          <h2 id="sigillum-titulo">
            <Image
              src="/images/sigillum/logo.webp"
              alt="SIGILLUM: Las Sombras de Dios"
              width={970}
              height={663}
              className="h-auto w-64 sm:w-80 md:w-96"
            />
          </h2>
          <ul className="flex flex-wrap justify-center gap-2" aria-label="Géneros">
            {gameGenres.map((genre) => (
              <li key={genre} className="flex">
                <Badge variant="outline">{genre}</Badge>
              </li>
            ))}
          </ul>
          <p className="font-serif text-2xl leading-snug text-balance italic md:text-3xl">
            León, 1348. La peste no es solo una enfermedad: es una oscuridad
            que avanza.
          </p>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            SIGILLUM: Las Sombras de Dios es un RPG histórico y survival horror
            poco convencional que renuncia a las fantasías de poder de siempre.
            Eres Fray Sancho. No eres un salvador: eres un superviviente
            enfrentado a una realidad implacable.
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-20 md:gap-28 md:py-28">
        <div
          id="teaser"
          className="grid items-center gap-10 lg:grid-cols-5 lg:gap-14"
        >
          <div className="lg:col-span-3">
            <h3 className="sr-only">Teaser</h3>
            <TeaserVideo
              videoId={teaser.videoId}
              title={teaser.title}
              poster={teaser.poster}
            />
          </div>
          <figure className="flex flex-col gap-6 border-l border-brand pl-6 lg:col-span-2">
            <blockquote className="font-serif text-xl leading-relaxed text-pretty italic md:text-2xl">
              «Pensé que al tomar el hábito de inquisidor, el Señor perdonaría
              los horrores de mi pasado. Mas al pisar la ribera del Órbigo,
              solo encuentro silencio. Un silencio oscuro, roto apenas por el
              ahogo de los moribundos. La peste no perdona a justos ni a
              pecadores.»
            </blockquote>
            <figcaption className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
              Narración del teaser
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col gap-10">
          <h3 className={subheadingClass}>Claves del juego</h3>
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="flex flex-col gap-3 border-t pt-6"
              >
                <feature.icon
                  className="size-6 text-brand"
                  aria-hidden="true"
                />
                <h4 className="font-serif text-2xl font-semibold">
                  {feature.title}
                </h4>
                <p className="leading-relaxed text-pretty text-muted-foreground">
                  {feature.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div id="historia" className="flex flex-col gap-10">
          <div className="flex max-w-3xl flex-col gap-4">
            <h3 className={subheadingClass}>Una historia con raíces reales</h3>
            <p className="leading-relaxed text-pretty text-muted-foreground">
              SIGILLUM no se inventa su mundo: se apoya en la historia y en el territorio de la
              ribera del Órbigo, en León. La precisión histórica es parte del juego, no un adorno.
            </p>
          </div>
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-3">
            {history.map((item) => (
              <li key={item.title} className="flex flex-col gap-3 border-t pt-6">
                <item.icon className="size-6 text-brand" aria-hidden="true" />
                <h4 className="font-serif text-2xl font-semibold">{item.title}</h4>
                <p className="leading-relaxed text-pretty text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-10">
          <h3 className={subheadingClass}>Capturas</h3>
          <ul className="grid gap-6 sm:grid-cols-2">
            {gameScreenshots.map((shot) => (
              <li key={shot.src}>
                <figure className="flex flex-col gap-3">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="aspect-video w-full rounded-lg border object-cover"
                  />
                  <figcaption className="text-sm leading-relaxed text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col items-start gap-6">
            <h3 className={subheadingClass}>Sigue el desarrollo</h3>
            <p className="leading-relaxed text-pretty text-muted-foreground">
              SIGILLUM está en plena producción. Publicamos avances, devlogs y
              vídeos a medida que el juego toma forma: el primero, dedicado al
              combate pesado con espada.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="h-11 px-5"
                nativeButton={false}
                render={
                  <a href={links.itch} target="_blank" rel="noopener noreferrer" />
                }
              >
                <ItchIcon data-icon="inline-start" />
                Página en itch.io
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 px-5"
                nativeButton={false}
                render={
                  <a
                    href={links.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <YouTubeIcon data-icon="inline-start" />
                Canal de YouTube
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="h-11 px-5"
                nativeButton={false}
                render={
                  <a
                    href={links.devlog}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                Leer el devlog
                <ArrowUpRight data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
              Ficha técnica
            </h3>
            <dl className="flex flex-col divide-y border-y">
              {gameFacts.map((fact) => (
                <div
                  key={fact.term}
                  className="flex items-baseline justify-between gap-6 py-3"
                >
                  <dt className="text-sm text-muted-foreground">{fact.term}</dt>
                  <dd className="text-right text-sm font-medium">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
