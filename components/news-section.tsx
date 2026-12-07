'use client'

import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, Download, Pencil, Plus, Trash2, Users } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { Eyebrow } from '@/components/eyebrow'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const categories = ['Noticia', 'Avance', 'Devlog'] as const
type Category = (typeof categories)[number]

type Post = {
  id: string
  title: string
  category: Category
  body: string
  image?: string
  link?: string
  createdAt: string
  updatedAt: string
}
type Subscriber = { email: string; name: string; createdAt: string }
type FormState = { id?: string; title: string; category: Category; body: string; image: string; link: string }

const emptyForm: FormState = { title: '', category: 'Noticia', body: '', image: '', link: '' }
const dateFmt = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })

async function api(url: string, init?: RequestInit) {
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? 'Ha ocurrido un error.')
  return data
}

export function NewsSection() {
  const { user, openAuth } = useAuth()
  const isAdmin = user?.role === 'admin'

  const [posts, setPosts] = useState<Post[] | null>(null)
  const [loadError, setLoadError] = useState('')
  const [form, setForm] = useState<FormState | null>(null)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [subs, setSubs] = useState<Subscriber[] | null>(null)

  const load = useCallback(async () => {
    try {
      const data = await api('/api/news')
      setPosts(data.posts)
      setLoadError('')
    } catch (e) {
      setPosts([])
      setLoadError(e instanceof Error ? e.message : 'No se han podido cargar las noticias.')
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  // Si se cierra la sesión de administrador, se esconden sus paneles.
  useEffect(() => {
    if (!isAdmin) {
      setForm(null)
      setSubs(null)
    }
  }, [isAdmin])

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!form) return
    setSaving(true)
    setFormError('')
    try {
      const { id, ...body } = form
      await api(id ? `/api/news/${id}` : '/api/news', {
        method: id ? 'PATCH' : 'POST',
        body: JSON.stringify(body),
      })
      setForm(null)
      await load()
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'No se ha podido guardar.')
    } finally {
      setSaving(false)
    }
  }

  async function remove(post: Post) {
    if (!window.confirm(`¿Eliminar «${post.title}»? Esta acción no se puede deshacer.`)) return
    try {
      await api(`/api/news/${post.id}`, { method: 'DELETE' })
      await load()
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'No se ha podido eliminar.')
    }
  }

  async function toggleSubs() {
    if (subs) return setSubs(null)
    try {
      const data = await api('/api/admin/subscribers')
      setSubs(data.subscribers)
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'No se ha podido cargar la lista.')
    }
  }

  function downloadCsv() {
    if (!subs) return
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
    const rows = [['correo', 'nombre', 'alta'], ...subs.map((s) => [s.email, s.name, s.createdAt])]
    const csv = rows.map((r) => r.map(esc).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'suscriptores.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => (f ? { ...f, [key]: value } : f))

  return (
    <section id="noticias" aria-labelledby="noticias-titulo" className="border-b">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-6">
            <Eyebrow>Noticias y avances</Eyebrow>
            <h2
              id="noticias-titulo"
              className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
            >
              Lo último de SIGILLUM.
            </h2>
            <p className="leading-relaxed text-pretty text-muted-foreground">
              Novedades del estudio, avances del juego y devlogs. Crea una cuenta con tu correo para
              seguir el desarrollo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!user ? (
              <>
                <Button size="lg" className="h-11 px-5" onClick={() => openAuth('register')}>
                  Crear cuenta
                </Button>
                <Button size="lg" variant="outline" className="h-11 px-5" onClick={() => openAuth('login')}>
                  Acceder
                </Button>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Sesión iniciada como <span className="text-foreground">{user.name}</span>
                {isAdmin && <Badge variant="outline" className="ml-2">Administrador</Badge>}
              </p>
            )}
          </div>
        </div>

        {isAdmin && (
          <div className="flex flex-col gap-6 rounded-lg border bg-card p-6" aria-label="Panel de administración">
            <div className="flex flex-wrap items-center gap-3">
              <span className="mr-auto text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
                Panel de administración
              </span>
              <Button
                size="lg"
                onClick={() => {
                  setFormError('')
                  setForm({ ...emptyForm })
                }}
              >
                <Plus data-icon="inline-start" />
                Nueva publicación
              </Button>
              <Button size="lg" variant="outline" onClick={toggleSubs}>
                <Users data-icon="inline-start" />
                {subs ? 'Ocultar suscriptores' : 'Suscriptores'}
              </Button>
            </div>

            {form && (
              <form onSubmit={save} className="flex flex-col gap-4 border-t pt-6">
                <h3 className="font-serif text-2xl font-semibold">
                  {form.id ? 'Editar publicación' : 'Nueva publicación'}
                </h3>
                <div className="grid gap-4 md:grid-cols-[1fr_12rem]">
                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Título</span>
                    <Input value={form.title} onChange={(e) => set('title', e.target.value)} maxLength={120} required />
                  </label>
                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Categoría</span>
                    <select
                      value={form.category}
                      onChange={(e) => set('category', e.target.value as Category)}
                      className="h-10 rounded-lg border border-input bg-input/30 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c} className="bg-popover">
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium">Texto</span>
                  <Textarea value={form.body} onChange={(e) => set('body', e.target.value)} maxLength={5000} required />
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Imagen (opcional)</span>
                    <Input
                      value={form.image}
                      onChange={(e) => set('image', e.target.value)}
                      placeholder="/images/sigillum/… o https://…"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Enlace (opcional)</span>
                    <Input
                      value={form.link}
                      onChange={(e) => set('link', e.target.value)}
                      placeholder="https://…"
                    />
                  </label>
                </div>
                {formError && (
                  <p role="alert" className="text-sm text-destructive">
                    {formError}
                  </p>
                )}
                <div className="flex gap-3">
                  <Button type="submit" size="lg" className="h-11 px-5" disabled={saving}>
                    {saving ? 'Guardando…' : form.id ? 'Guardar cambios' : 'Publicar'}
                  </Button>
                  <Button type="button" size="lg" variant="ghost" className="h-11 px-5" onClick={() => setForm(null)}>
                    Cancelar
                  </Button>
                </div>
              </form>
            )}

            {subs && (
              <div className="flex flex-col gap-4 border-t pt-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-2xl font-semibold">Suscriptores ({subs.length})</h3>
                  <Button size="lg" variant="outline" onClick={downloadCsv} disabled={!subs.length}>
                    <Download data-icon="inline-start" />
                    Descargar CSV
                  </Button>
                </div>
                {subs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Todavía no se ha registrado nadie.</p>
                ) : (
                  <ul className="flex max-h-72 flex-col divide-y overflow-y-auto border-y">
                    {subs.map((s) => (
                      <li key={s.email} className="flex items-baseline justify-between gap-4 py-2 text-sm">
                        <span className="truncate">{s.email}</span>
                        <span className="shrink-0 text-muted-foreground">{dateFmt.format(new Date(s.createdAt))}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}

        {posts === null ? (
          <p className="text-muted-foreground">Cargando…</p>
        ) : loadError ? (
          <p role="alert" className="text-sm text-destructive">
            {loadError}
          </p>
        ) : posts.length === 0 ? (
          <p className="border-y py-10 text-muted-foreground">
            Todavía no hay publicaciones. Vuelve pronto: estamos preparando los primeros avances.
          </p>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.id}>
                <article className="flex h-full flex-col gap-4 rounded-lg border bg-card p-6 md:p-8">
                  {post.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.image}
                      alt=""
                      loading="lazy"
                      className="aspect-video w-full rounded-lg border object-cover"
                    />
                  )}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <Badge variant="outline">{post.category}</Badge>
                    <time dateTime={post.createdAt}>{dateFmt.format(new Date(post.createdAt))}</time>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold">{post.title}</h3>
                  <p className="leading-relaxed whitespace-pre-line text-muted-foreground">{post.body}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    {post.link && (
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                      >
                        Leer más
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                    {isAdmin && (
                      <div className="ml-auto flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setFormError('')
                            setForm({
                              id: post.id,
                              title: post.title,
                              category: post.category,
                              body: post.body,
                              image: post.image ?? '',
                              link: post.link ?? '',
                            })
                            document.getElementById('noticias')?.scrollIntoView()
                          }}
                        >
                          <Pencil data-icon="inline-start" />
                          Editar
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => remove(post)}>
                          <Trash2 data-icon="inline-start" />
                          Eliminar
                        </Button>
                      </div>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
