'use client'

import { useEffect, useState } from 'react'
import { Gift, User } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { useLang } from '@/components/lang-provider'
import { Reveal } from '@/components/reveal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Reward } from '@/lib/rewards'
import { cn } from '@/lib/utils'

type Profile = { name: string; email: string; createdAt: string; memberNumber?: number }
type Data = { admin?: boolean; profile?: Profile; rewards?: Reward[]; error?: string }

export function ProfileSection() {
  const { user, ready, openAuth } = useAuth()
  const { lang, t } = useLang()
  const [tab, setTab] = useState<'profile' | 'rewards'>('profile')
  const [data, setData] = useState<Data | null>(null)

  useEffect(() => {
    if (!user) return
    fetch('/api/profile', { cache: 'no-store' })
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData({ error: t('No se ha podido cargar tu perfil.', 'Your profile could not be loaded.') }))
  }, [user, t])

  if (!ready) return <p className="mx-auto max-w-4xl px-6 py-20 text-muted-foreground">{t('Cargando…', 'Loading…')}</p>

  if (!user)
    return (
      <div className="mx-auto flex max-w-xl flex-col items-start gap-4 px-6 py-20">
        <h1 className="text-3xl font-extrabold tracking-tight">{t('Mi perfil', 'My profile')}</h1>
        <p className="text-muted-foreground">
          {t(
            'Accede o crea tu cuenta gratuita para ver tu perfil de miembro y tus recompensas.',
            'Sign in or create your free account to see your member profile and rewards.',
          )}
        </p>
        <div className="flex gap-3">
          <Button size="lg" className="h-11 px-5" onClick={() => openAuth('register')}>{t('Crear cuenta', 'Create account')}</Button>
          <Button size="lg" variant="outline" className="h-11 px-5" onClick={() => openAuth('login')}>{t('Acceder', 'Sign in')}</Button>
        </div>
      </div>
    )

  const fmt = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  const p = data?.profile
  const list = data?.rewards ?? []
  const tabs = [
    { id: 'profile' as const, label: t('Mi perfil', 'My profile'), icon: User },
    { id: 'rewards' as const, label: t('Mis recompensas', 'My rewards'), icon: Gift },
  ]

  return (
    <section className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-14 md:py-20">
      <Reveal className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{t('Mi perfil', 'My profile')}</h1>
        <p className="text-muted-foreground">{t('Miembro de JisuscianGames', 'JisuscianGames member')}</p>
      </Reveal>

      <div role="tablist" className="flex gap-1 border-b">
        {tabs.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setTab(x.id)}
            className={cn(
              '-mb-px flex items-center gap-2 border-b-2 px-4 py-2 text-sm font-medium transition-colors',
              tab === x.id ? 'border-brand text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            <x.icon className="size-4" aria-hidden="true" />
            {x.label}
            {x.id === 'rewards' && list.length > 0 && <Badge variant="outline">{list.length}</Badge>}
          </button>
        ))}
      </div>

      {data === null && <p className="text-muted-foreground">{t('Cargando…', 'Loading…')}</p>}
      {data?.error && <p role="alert" className="text-sm text-destructive">{data.error}</p>}
      {data?.admin && (
        <p className="text-muted-foreground">
          {t('Has entrado como administrador. Los perfiles de miembro son para las cuentas de usuario.', 'You are signed in as an administrator. Member profiles are for user accounts.')}
        </p>
      )}

      {tab === 'profile' && p && (
        <Reveal className="grid gap-6 rounded-lg border bg-card p-6 md:p-8">
          <div className="flex items-center gap-4">
            <div className="grid size-14 place-items-center rounded-full border border-brand/50 bg-brand/10 font-serif text-2xl font-semibold">
              {p.name.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <p className="text-xl font-semibold">{p.name}</p>
              <p className="text-sm text-muted-foreground">{t('Miembro de JisuscianGames', 'JisuscianGames member')}</p>
            </div>
          </div>
          <dl className="grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted-foreground">{t('Correo', 'Email')}</dt>
              <dd className="break-all font-medium">{p.email}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t('Miembro desde', 'Member since')}</dt>
              <dd className="font-medium">{fmt.format(new Date(p.createdAt))}</dd>
            </div>
            {p.memberNumber && (
              <div>
                <dt className="text-muted-foreground">{t('Nº de miembro', 'Member no.')}</dt>
                <dd className="font-medium">#{p.memberNumber}</dd>
              </div>
            )}
          </dl>
          <p className="text-sm text-muted-foreground">
            {t('Tienes', 'You have')} {list.length} {list.length === 1 ? t('recompensa', 'reward') : t('recompensas', 'rewards')}{' '}
            {t('vinculadas a tu cuenta.', 'linked to your account.')}
          </p>
        </Reveal>
      )}

      {tab === 'rewards' && data && !data.error && (
        <ul className="flex flex-col gap-6">
          {list.length === 0 && <li className="text-muted-foreground">{t('Todavía no tienes recompensas.', 'You have no rewards yet.')}</li>}
          {list.map((r) => (
            <li key={r.id}>
              <Reveal>
                <article className="lift overflow-hidden rounded-lg border bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.image} alt={lang === 'en' ? r.titleEn : r.title} className="w-full" />
                  <div className="flex flex-col gap-4 p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge>{t('Desbloqueada', 'Unlocked')}</Badge>
                      <span className="text-xs text-muted-foreground">{lang === 'en' ? r.subtitleEn : r.subtitle}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold">{lang === 'en' ? r.titleEn : r.title}</h2>
                    <ul className="list-disc space-y-1 pl-5">
                      {r.items.map((i) => (
                        <li key={i.es}>{lang === 'en' ? i.en : i.es}</li>
                      ))}
                    </ul>
                    <p className="text-sm text-muted-foreground">{lang === 'en' ? r.descriptionEn : r.description}</p>
                    <p className="text-xs font-semibold tracking-wide text-brand uppercase">
                      {t('Se canjea en el lanzamiento', 'Redeemable at launch')}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
