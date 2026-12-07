import { ArrowRight, Download, Handshake, Newspaper, Users } from 'lucide-react'
import { Eyebrow } from '@/components/eyebrow'
import { links } from '@/lib/site'

const audiences = [
  {
    icon: Newspaper,
    title: 'Prensa y creadores de contenido',
    text: '¿Quieres hablar de SIGILLUM en tu medio o en tu canal? Tienes a mano el teaser, capturas y logotipos, y estaremos encantados de contarte más sobre el desarrollo.',
    actions: [
      { label: 'Ver el teaser', href: links.teaser, external: true },
      {
        label: 'Logotipo del estudio',
        href: '/images/jisuscian-games-logo.jpg',
        download: 'jisuscian-games-logo.jpg',
      },
      {
        label: 'Logotipo de SIGILLUM',
        href: '/images/sigillum/logo-black.webp',
        download: 'sigillum-logo.webp',
      },
    ],
  },
  {
    icon: Handshake,
    title: 'Publishers y socios',
    text: 'Estamos abiertos a conversar con editoras, distribuidoras y socios que compartan nuestra visión y quieran ayudarnos a llevar SIGILLUM más lejos.',
    actions: [{ label: 'Hablemos', href: '#contacto' }],
  },
  {
    icon: Users,
    title: 'Colaboradores y talento',
    text: 'Arte, música, sonido, doblaje, localización… Si te apetece aportar tu oficio a un proyecto independiente con mucha ambición, queremos conocerte.',
    actions: [{ label: 'Escríbenos', href: '#contacto' }],
  },
]

export function ProfessionalsSection() {
  return (
    <section
      id="profesionales"
      aria-labelledby="profesionales-titulo"
      className="border-b"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex max-w-2xl flex-col gap-6">
          <Eyebrow>Profesionales</Eyebrow>
          <h2
            id="profesionales-titulo"
            className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
          >
            ¿Trabajamos juntos?
          </h2>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            Somos pequeños, así que al otro lado siempre hay una persona. Si
            eres prensa, publisher o quieres colaborar con nosotros, este es tu
            sitio.
          </p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {audiences.map((audience) => (
            <li
              key={audience.title}
              className="flex flex-col gap-4 rounded-lg border bg-card p-6 md:p-8"
            >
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
