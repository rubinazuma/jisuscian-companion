import { ArrowRight, Download, Handshake, Newspaper, Users } from 'lucide-react'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { getT } from '@/lib/lang-server'
import { links } from '@/lib/site'

const getAudiences = (t: (es: string, en: string) => string) => [
  {
    icon: Newspaper,
    title: t('Prensa y creadores de contenido', 'Press and content creators'),
    text: t(
      '¿Quieres hablar de SIGILLUM en tu medio o en tu canal? Tienes a mano el teaser, capturas y logotipos, y estaremos encantados de contarte más sobre el desarrollo.',
      'Want to talk about SIGILLUM in your outlet or channel? The teaser, screenshots and logos are at hand, and we would be glad to tell you more about the development.',
    ),
    actions: [
      { label: t('Ver el teaser', 'Watch the teaser'), href: links.teaser, external: true },
      {
        label: t('Logotipo del estudio', 'Studio logo'),
        href: '/images/jisuscian-games-logo.jpg',
        download: 'jisuscian-games-logo.jpg',
      },
      {
        label: t('Logotipo de SIGILLUM', 'SIGILLUM logo'),
        href: '/images/sigillum/logo-black.webp',
        download: 'sigillum-logo.webp',
      },
    ],
  },
  {
    icon: Handshake,
    title: t('Publishers y socios', 'Publishers and partners'),
    text: t(
      'Estamos abiertos a conversar con editoras, distribuidoras y socios que compartan nuestra visión y quieran ayudarnos a llevar SIGILLUM más lejos.',
      'We are open to talking with publishers, distributors and partners who share our vision and want to help us take SIGILLUM further.',
    ),
    actions: [{ label: t('Hablemos', 'Let’s talk'), href: '/contacto' }],
  },
  {
    icon: Users,
    title: t('Colaboradores y talento', 'Collaborators and talent'),
    text: t(
      'Arte, música, sonido, doblaje, localización… Si te apetece aportar tu oficio a un proyecto independiente con mucha ambición, queremos conocerte.',
      'Art, music, sound, voice acting, localisation… If you would like to bring your craft to an independent project with a lot of ambition, we want to meet you.',
    ),
    actions: [{ label: t('Escríbenos', 'Write to us'), href: '/contacto' }],
  },
]

export async function ProfessionalsSection() {
  const { t } = await getT()
  const audiences = getAudiences(t)
  return (
    <section
      id="profesionales"
      aria-labelledby="profesionales-titulo"
      className="border-b"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex max-w-2xl flex-col gap-6">
          <Eyebrow>{t('Profesionales', 'Professionals')}</Eyebrow>
          <h2
            id="profesionales-titulo"
            className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
          >
            {t('¿Trabajamos juntos?', 'Shall we work together?')}
          </h2>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            {t(
              'Somos pequeños, así que al otro lado siempre hay una persona. Si eres prensa, publisher o quieres colaborar con nosotros, este es tu sitio.',
              'We are small, so there is always a person on the other side. If you are press, a publisher or want to collaborate with us, this is the place.',
            )}
          </p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {audiences.map((audience, index) => (
            <li key={audience.title}>
            <Reveal delay={index * 120} className="lift flex h-full flex-col gap-4 rounded-lg border bg-card p-6 md:p-8">
              <audience.icon className="size-6 text-brand" aria-hidden="true" />
              <h3 className="text-lg font-bold tracking-tight text-balance">
                {audience.title}
              </h3>
              <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                {audience.text}
              </p>
              <ul className="mt-auto flex flex-col gap-2 pt-4">
                {audience.actions.map((action) => (
                  <li key={action.label}>
                    <a
                      href={action.href}
                      download={'download' in action ? action.download : undefined}
                      {...('external' in action
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      {'download' in action ? (
                        <Download className="size-4" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="size-4" aria-hidden="true" />
                      )}
                      {action.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
