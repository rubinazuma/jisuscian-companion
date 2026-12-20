import { ArrowUpRight, Newspaper } from 'lucide-react'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { getT } from '@/lib/lang-server'
import { press } from '@/lib/site'

/** Menciones en prensa. `compact` es la versión de la portada. */
export async function PressSection({ compact = false }: { compact?: boolean }) {
  const { t, lang } = await getT()
  const fmt = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <section aria-labelledby="prensa-titulo" className="border-b">
      <div className={compact ? 'mx-auto max-w-6xl px-6 py-10' : 'mx-auto max-w-6xl px-6 pt-14 md:pt-20'}>
        <Reveal className="flex flex-col gap-5">
          <Eyebrow>{t('En la prensa', 'In the press')}</Eyebrow>
          <h2 id="prensa-titulo" className="sr-only">{t('Menciones en prensa', 'Press mentions')}</h2>
          <ul className="grid gap-4">
            {press.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lift group flex flex-col gap-3 rounded-lg border bg-card p-6 md:flex-row md:items-start md:gap-6"
                >
                  <Newspaper className="size-8 shrink-0 text-brand" aria-hidden="true" />
                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                      {p.outlet} · {p.section} · {fmt.format(new Date(p.date))}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold">{p.title}</h3>
                    {!compact && (
                      <p className="leading-relaxed text-pretty text-muted-foreground">{lang === 'en' ? p.summaryEn : p.summary}</p>
                    )}
                    <p className="text-sm text-muted-foreground">
                      {t('Por', 'By')} {p.author}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 group-hover:underline">
                      {t('Leer el artículo en', 'Read the article on')} {p.outlet}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
