import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { getT } from '@/lib/lang-server'
import { studioFacts, studioFactsEn, studioPrinciples, studioPrinciplesEn } from '@/lib/site'

export async function StudioSection() {
  const { t, lang } = await getT()
  const facts = lang === 'en' ? studioFactsEn : studioFacts
  const principles = lang === 'en' ? studioPrinciplesEn : studioPrinciples
  return (
    <section id="estudio" aria-labelledby="estudio-titulo" className="border-b">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-6">
            <Eyebrow>{t('Quiénes somos', 'Who we are')}</Eyebrow>
            <h2
              id="estudio-titulo"
              className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
            >
              {t('Hacemos los juegos a los que queremos jugar.', 'We make the games we want to play.')}
            </h2>
            <div className="flex flex-col gap-4 leading-relaxed text-pretty text-muted-foreground">
              <p>
                {t(
                  'JisuscianGames es un estudio independiente de videojuegos ubicado en Bilbao, Bizkaia. Somos un equipo muy pequeño: un único desarrollador y un colaborador.',
                  'JisuscianGames is an independent game studio based in Bilbao, Biscay. We are a very small team: a single developer and one collaborator.',
                )}
              </p>
              <p>
                {t(
                  'Lo que nos falta en tamaño lo ponemos en ambición. Nos apasionan los videojuegos y creemos que un equipo diminuto puede levantar mundos con identidad propia, cuidando cada detalle del diseño, la ambientación y la jugabilidad.',
                  'What we lack in size we make up for in ambition. We love games and believe a tiny team can build worlds with their own identity, caring for every detail of design, atmosphere and gameplay.',
                )}
              </p>
            </div>
          </div>

          <dl className="flex flex-col divide-y border-y self-start md:mt-10">
            {facts.map((fact) => (
              <div
                key={fact.term}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
                  {fact.term}
                </dt>
                <dd className="font-medium sm:text-right">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Reveal>
        <ul className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
          {principles.map((principle, index) => (
            <li
              key={principle.title}
              className="flex flex-col gap-3 bg-background p-6 md:p-8"
            >
              <span
                className="text-xs font-semibold tracking-[0.25em] text-brand"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-bold tracking-tight">
                {principle.title}
              </h3>
              <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                {principle.text}
              </p>
            </li>
          ))}
        </ul>
        </Reveal>
      </div>
    </section>
  )
}
