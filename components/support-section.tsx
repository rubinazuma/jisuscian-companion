import { Heart } from 'lucide-react'
import { Eyebrow } from '@/components/eyebrow'
import { Button } from '@/components/ui/button'
import { getT } from '@/lib/lang-server'
import { links } from '@/lib/site'

export async function SupportSection() {
  const { t } = await getT()
  return (
    <section id="apoyo" aria-labelledby="apoyo-titulo" className="border-b">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 md:grid-cols-[1.4fr_0.6fr] md:gap-16 md:py-20">
        <div className="flex flex-col gap-6">
          <Eyebrow>{t('Apoya el desarrollo', 'Support the development')}</Eyebrow>
          <h2
            id="apoyo-titulo"
            className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
          >
            {t('Ayúdanos a terminar SIGILLUM.', 'Help us finish SIGILLUM.')}
          </h2>
          <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">
            {t(
              'SIGILLUM lo hacemos entre dos personas. Si te gusta lo que ves, puedes apoyarnos con una donación en Ko-fi: cada aportación ayuda a que el desarrollo siga adelante.',
              'SIGILLUM is made by two people. If you like what you see, you can support us with a donation on Ko-fi: every contribution helps the development move forward.',
            )}
          </p>
        </div>
        <div className="flex md:justify-end">
          <Button
            size="lg"
            className="h-11 px-5"
            nativeButton={false}
            render={<a href={links.kofi} target="_blank" rel="noopener noreferrer" />}
          >
            <Heart data-icon="inline-start" />
            {t('Donar en Ko-fi', 'Donate on Ko-fi')}
          </Button>
        </div>
      </div>
    </section>
  )
}
