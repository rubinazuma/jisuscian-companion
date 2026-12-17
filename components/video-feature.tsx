import { ArrowUpRight, CalendarCheck } from 'lucide-react'
import { YouTubeIcon } from '@/components/brand-icons'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { VideoPlayer } from '@/components/video-player'
import { Button } from '@/components/ui/button'
import { getT } from '@/lib/lang-server'
import { explainerVideo } from '@/lib/site'

/** Primera plana de la portada: vídeo explicativo y hoja de ruta oficial. */
export async function VideoFeature() {
  const { t, lang } = await getT()
  const published = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(explainerVideo.published))

  const roadmap = [
    {
      when: t('Febrero de 2027', 'February 2027'),
      what: t('Página de SIGILLUM en Steam disponible', 'SIGILLUM Steam page available'),
    },
    {
      when: t('Septiembre de 2027', 'September 2027'),
      what: t('Objetivo: vertical slice del prólogo lista', 'Goal: prologue vertical slice ready'),
    },
  ]

  return (
    <section aria-labelledby="video-titulo" className="border-b">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12 md:py-16">
        <Reveal className="flex max-w-3xl flex-col gap-4">
          <Eyebrow>{t('Vídeo explicativo', 'Explainer video')}</Eyebrow>
          <h1 id="video-titulo" className="text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
            {t('SIGILLUM: Las Sombras de Dios, explicado.', 'SIGILLUM: Las Sombras de Dios, explained.')}
          </h1>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            {t(
              'Te contamos qué es SIGILLUM, cómo lo estamos desarrollando y hacia dónde vamos. Publicado el',
              'We tell you what SIGILLUM is, how we are developing it and where we are heading. Published on',
            )}{' '}
            {published}.
          </p>
        </Reveal>

        <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <VideoPlayer videoId={explainerVideo.videoId} title={explainerVideo.title} />
            <div className="mt-4">
              <Button size="lg" variant="outline" className="h-11 px-5" nativeButton={false} render={<a href={explainerVideo.url} target="_blank" rel="noopener noreferrer" />}>
                <YouTubeIcon data-icon="inline-start" />
                {t('Ver en YouTube', 'Watch on YouTube')}
                <ArrowUpRight data-icon="inline-end" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-5 rounded-lg border bg-card p-6">
            <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold">
              <CalendarCheck className="size-5 text-brand" aria-hidden="true" />
              {t('Hoja de ruta', 'Roadmap')}
            </h2>
            <ol className="flex flex-col gap-5 border-l pl-5">
              {roadmap.map((r) => (
                <li key={r.when} className="relative">
                  <span className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full bg-brand" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">{r.when}</p>
                  <p className="mt-1 leading-snug">{r.what}</p>
                </li>
              ))}
            </ol>
            <p className="text-xs text-muted-foreground">
              {t('Fechas objetivo oficiales; pueden ajustarse según avance el desarrollo.', 'Official target dates; they may change as development progresses.')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
