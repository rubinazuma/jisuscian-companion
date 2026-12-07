import { ArrowUpRight, Heart, Mail } from 'lucide-react'
import {
  ItchIcon,
  RedditIcon,
  TikTokIcon,
  XIcon,
  YouTubeIcon,
} from '@/components/brand-icons'
import { Eyebrow } from '@/components/eyebrow'
import { links } from '@/lib/site'

const channels: {
  icon: React.ComponentType<{ className?: string }>
  name: string
  handle: string
  note: string
  href: string
  external?: boolean
}[] = [
  {
    icon: Mail,
    name: 'Correo',
    handle: links.email,
    note: 'Escríbenos directamente',
    href: `mailto:${links.email}`,
    external: false,
  },
  {
    icon: XIcon,
    name: 'X',
    handle: '@jisusciangames',
    note: 'Novedades y mensajes directos',
    href: links.x,
  },
  {
    icon: YouTubeIcon,
    name: 'YouTube',
    handle: '@JisuscianGamesES',
    note: 'Teaser y vídeos del desarrollo',
    href: links.youtube,
  },
  {
    icon: TikTokIcon,
    name: 'TikTok',
    handle: '@jisuscian.games',
    note: 'Clips cortos del juego',
    href: links.tiktok,
  },
  {
    icon: RedditIcon,
    name: 'Reddit',
    handle: 'u/OddLibrarian4204',
    note: 'Conversación con la comunidad',
    href: links.reddit,
  },
  {
    icon: ItchIcon,
    name: 'itch.io',
    handle: 'SIGILLUM: Las Sombras de Dios',
    note: 'Página del juego y devlog',
    href: links.itch,
  },
  {
    icon: Heart,
    name: 'Ko-fi',
    handle: 'ko-fi.com/jisusciangames',
    note: 'Apoya el desarrollo con una donación',
    href: links.kofi,
  },
]

export function ContactSection() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-28">
        <div className="flex flex-col gap-6">
          <Eyebrow>Contacto</Eyebrow>
          <h2
            id="contacto-titulo"
            className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
          >
            Hablemos.
          </h2>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            La forma más rápida de contactar con nosotros es por mensaje
            directo en X o por correo. También puedes seguir el desarrollo de SIGILLUM en
            cualquiera de nuestros canales.
          </p>
        </div>

        <ul className="flex flex-col divide-y border-y">
          {channels.map((channel) => (
            <li key={channel.name}>
              <a
                href={channel.href}
                {...(channel.external === false
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
                className="group flex items-center gap-4 py-5 transition-colors hover:text-brand"
              >
                <channel.icon className="size-5 shrink-0" />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="text-lg font-bold tracking-tight">
                    {channel.name}
                    {channel.external !== false && (
                      <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    )}
                  </span>
                  <span className="truncate text-sm text-muted-foreground">
                    {channel.handle} · {channel.note}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
