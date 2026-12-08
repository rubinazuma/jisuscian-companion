import { ArrowUpRight, Heart, Mail } from 'lucide-react'
import {
  InstagramIcon,
  ItchIcon,
  RedditIcon,
  TikTokIcon,
  XIcon,
  YouTubeIcon,
} from '@/components/brand-icons'
import { Eyebrow } from '@/components/eyebrow'
import { getT } from '@/lib/lang-server'
import { links } from '@/lib/site'

type Channel = {
  icon: React.ComponentType<{ className?: string }>
  name: string
  handle: string
  note: string
  href: string
  external?: boolean
}

const getChannels = (t: (es: string, en: string) => string): Channel[] => [
  {
    icon: Mail,
    name: t('Correo', 'Email'),
    handle: links.email,
    note: t('Escríbenos directamente', 'Write to us directly'),
    href: `mailto:${links.email}`,
    external: false,
  },
  {
    icon: XIcon,
    name: 'X',
    handle: '@jisusciangames',
    note: t('Novedades y mensajes directos', 'News and direct messages'),
    href: links.x,
  },
  {
    icon: YouTubeIcon,
    name: 'YouTube',
    handle: '@JisuscianGamesES',
    note: t('Teaser y vídeos del desarrollo', 'Teaser and development videos'),
    href: links.youtube,
  },
  {
    icon: InstagramIcon,
    name: 'Instagram',
    handle: '@jisusciangames',
    note: t('Imágenes y personajes del juego', 'Game images and characters'),
    href: links.instagram,
  },
  {
    icon: TikTokIcon,
    name: 'TikTok',
    handle: '@jisuscian.games',
    note: t('Clips cortos del juego', 'Short clips of the game'),
    href: links.tiktok,
  },
  {
    icon: RedditIcon,
    name: 'Reddit',
    handle: 'u/OddLibrarian4204',
    note: t('Conversación con la comunidad', 'Chat with the community'),
    href: links.reddit,
  },
  {
    icon: ItchIcon,
    name: 'itch.io',
    handle: 'SIGILLUM: Las Sombras de Dios',
    note: t('Página del juego y devlog', 'Game page and devlog'),
    href: links.itch,
  },
  {
    icon: Heart,
    name: 'Ko-fi',
    handle: 'ko-fi.com/jisusciangames',
    note: t('Apoya el desarrollo con una donación', 'Support the development with a donation'),
    href: links.kofi,
  },
]

export async function ContactSection() {
  const { t } = await getT()
  const channels = getChannels(t)
  return (
    <section id="contacto" aria-labelledby="contacto-titulo">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-28">
        <div className="flex flex-col gap-6">
          <Eyebrow>{t('Contacto', 'Contact')}</Eyebrow>
          <h2
            id="contacto-titulo"
            className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
          >
            {t('Hablemos.', 'Let’s talk.')}
          </h2>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            {t(
              'La forma más rápida de contactar con nosotros es por mensaje directo en X o por correo. También puedes seguir el desarrollo de SIGILLUM en cualquiera de nuestros canales.',
              'The fastest way to reach us is a direct message on X or by email. You can also follow the development of SIGILLUM on any of our channels.',
            )}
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
                      <span className="sr-only"> {t('(se abre en una pestaña nueva)', '(opens in a new tab)')}</span>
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
