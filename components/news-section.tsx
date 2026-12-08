'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { Eyebrow } from '@/components/eyebrow'
import { useLang } from '@/components/lang-provider'
import { Reveal } from '@/components/reveal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type Post = {
  id: string
  title: string
  titleEn?: string
  category: 'Noticia' | 'Avance' | 'Devlog'
  body: string
  bodyEn?: string
  image?: string
  link?: string
  createdAt: string
}

const categoryEn = { Noticia: 'News', Avance: 'Update', Devlog: 'Devlog' } as const

export function NewsSection() {
  const { user, openAuth } = useAuth()
  const { lang, t } = useLang()
  const isAdmin = user?.role === 'admin'
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [loadError, setLoadError] = useState('')

  const dateFmt = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/news', { cache: 'no-store' })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error ?? '')
      setPosts(data.posts)
      setLoadError('')
    } catch {
      setPosts([])
      setLoadError(t('No se han podido cargar las noticias.', 'The news could not be loaded.'))
    }
  }, [t])

  useEffect(() => {
    void load()
  }, [load])

  return (
    <section aria-labelledby="noticias-titulo" className="border-b">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="flex max-w-2xl flex-col gap-6">
            <Eyebrow>{t('Noticias y avances', 'News and updates')}</Eyebrow>
            <h1 id="noticias-titulo" className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
              {t('Lo último de SIGILLUM.', 'The latest from SIGILLUM.')}
            </h1>
            <p className="leading-relaxed text-pretty text-muted-foreground">
              {t(
                'Novedades del estudio, avances del juego y devlogs. Crea una cuenta con tu correo para seguir el desarrollo.',
                'Studio news, game updates and devlogs. Create an account with your email to follow the development.',
              )}
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center gap-3">
            {!user ? (
              <>
                <Button size="lg" className="h-11 px-5" onClick={() => openAuth('register')}>
                  {t('Crear cuenta', 'Create account')}
                </Button>
                <Button size="lg" variant="outline" className="h-11 px-5" onClick={() => openAuth('login')}>
                  {t('Acceder', 'Sign in')}
                </Button>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t('Sesión iniciada como', 'Signed in as')} <span className="text-foreground">{user.name}</span>
                {isAdmin && (
                  <Link href="/admin" className="ml-3 underline underline-offset-4 hover:text-foreground">
                    {t('Ir al panel de Admin', 'Go to the Admin panel')}
                  </Link>
                )}
              </p>
            )}
          </div>
        </div>

        {posts === null ? (
          <p className="text-muted-foreground">{t('Cargando…', 'Loading…')}</p>
        ) : loadError ? (
          <p role="alert" className="text-sm text-destructive">
            {loadError}
          </p>
        ) : posts.length === 0 ? (
          <p className="border-y py-10 text-muted-foreground">
            {t(
              'Todavía no hay publicaciones. Vuelve pronto: estamos preparando los primeros avances.',
              'There are no posts yet. Come back soon: we are preparing the first updates.',
            )}
          </p>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2">
            {posts.map((post, i) => {
              const en = lang === 'en'
              const title = en && post.titleEn ? post.titleEn : post.title
              const body = en && post.bodyEn ? post.bodyEn : post.body
              return (
                <li key={post.id}>
                  <Reveal delay={(i % 2) * 100} className="h-full">
                    <article className="lift flex h-full flex-col gap-4 rounded-lg border bg-card p-6 md:p-8">
                      {post.image && (
                        <div className="zoom-wrap overflow-hidden rounded-lg border">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={post.image}
                            alt=""
                            loading="lazy"
                            className="zoom-img aspect-video w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <Badge variant="outline">{en ? categoryEn[post.category] : post.category}</Badge>
                        <time dateTime={post.createdAt}>{dateFmt.format(new Date(post.createdAt))}</time>
                      </div>
                      <h2 className="font-serif text-2xl font-semibold">{title}</h2>
                      <p className="leading-relaxed whitespace-pre-line text-muted-foreground">{body}</p>
                      {post.link && (
                        <a
                          href={post.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold underline-offset-4 hover:underline"
                        >
                          {t('Leer más', 'Read more')}
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      )}
                    </article>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
