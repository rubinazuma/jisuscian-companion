'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ImagePlus, Trash2 } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { GalleryItem, GalleryKey } from '@/lib/gallery'
import { uploadImage } from '@/lib/upload-image'
import { cn } from '@/lib/utils'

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
type Subscriber = { email: string; name: string; createdAt: string }
const galleryKeys: GalleryKey[] = ['sigillum', 'astorga', 'fray-sancho', 'antruejo']
const galleryLabels: Record<GalleryKey, string> = {
  sigillum: 'SIGILLUM · Capturas',
  astorga: 'SIGILLUM · Astorga 1:1',
  'fray-sancho': 'Personajes · Fray Sancho',
  antruejo: 'Personajes · Antruejo',
}
type Tab = 'posts' | 'images' | 'subs' | 'rewards'

async function api(url: string, method: string, body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? 'Ha ocurrido un error.')
  return data
}

const field = 'flex flex-col gap-1.5 text-sm font-medium'

export function AdminPanel() {
  const { user, ready, openAuth } = useAuth()
  const [tab, setTab] = useState<Tab>('posts')

  if (!ready) return <p className="mx-auto max-w-6xl px-6 py-20 text-muted-foreground">Cargando…</p>
  if (user?.role !== 'admin')
    return (
      <div className="mx-auto flex max-w-xl flex-col items-start gap-4 px-6 py-20">
        <h1 className="text-2xl font-bold">Panel de administración</h1>
        <p className="text-muted-foreground">Esta zona es solo para el administrador.</p>
        <Button onClick={() => openAuth('login')}>Acceder</Button>
      </div>
    )

  const tabs: { id: Tab; label: string }[] = [
    { id: 'posts', label: 'Publicaciones' },
    { id: 'images', label: 'Imágenes de la web' },
    { id: 'subs', label: 'Suscriptores' },
    { id: 'rewards', label: 'Recompensas' },
  ]

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Panel de administración</h1>
        <p className="text-sm text-muted-foreground">
          Gestiona noticias, imágenes y suscriptores.{' '}
          <Link href="/noticias" className="underline underline-offset-4">Ver noticias</Link>
        </p>
      </div>
      <div role="tablist" className="flex gap-1 border-b">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              '-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors',
              tab === t.id ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab === 'posts' && <PostsTab />}
      {tab === 'images' && <ImagesTab />}
      {tab === 'subs' && <SubsTab />}
      {tab === 'rewards' && <RewardsTab />}
    </div>
  )
}

/* ---------- Imagen con subida desde el PC ---------- */
function ImagePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function pick(file?: File) {
    if (!file) return
    setBusy(true)
    setErr('')
    try {
      onChange(await uploadImage(file))
    } catch (e) {
      setErr((e as Error).message)
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <Input
          className="min-w-0 flex-1"
          placeholder="Pega un enlace https… o sube una imagen"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => pick(e.target.files?.[0])} />
        <Button type="button" variant="outline" disabled={busy} onClick={() => input.current?.click()}>
          <ImagePlus data-icon="inline-start" />
          {busy ? 'Subiendo…' : 'Subir desde el PC'}
        </Button>
        {value && (
          <Button type="button" variant="ghost" onClick={() => onChange('')}>Quitar</Button>
        )}
      </div>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="Vista previa" className="h-32 w-auto max-w-full self-start rounded-md border object-cover" />
      )}
      {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
    </div>
  )
}

/* ---------- Publicaciones ---------- */
const empty = { title: '', titleEn: '', category: 'Noticia', body: '', bodyEn: '', image: '', link: '' }

function PostsTab() {
  const [posts, setPosts] = useState<Post[]>([])
  const [form, setForm] = useState({ ...empty })
  const [editing, setEditing] = useState<string | null>(null)
  const [notify, setNotify] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      setPosts((await api('/api/news', 'GET')).posts)
    } catch (e) {
      setErr((e as Error).message)
    }
  }, [])
  useEffect(() => {
    void load()
  }, [load])

  const set = (k: keyof typeof empty, v: string) => setForm((f) => ({ ...f, [k]: v }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setErr('')
    setMsg('')
    try {
      if (editing) {
        await api(`/api/news/${editing}`, 'PATCH', form)
        setMsg('Publicación actualizada.')
      } else {
        const data = await api('/api/news', 'POST', { ...form, notify })
        setMsg(
          notify && data.mail
            ? `Publicada. Correos enviados: ${data.mail.sent ?? 0}${data.mail.error ? ` (aviso: ${data.mail.error})` : ''}.`
            : 'Publicada.',
        )
      }
      setForm({ ...empty })
      setEditing(null)
      setNotify(false)
      await load()
    } catch (e) {
      setErr((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function remove(id: string) {
    if (!confirm('¿Eliminar esta publicación? No se puede deshacer.')) return
    try {
      await api(`/api/news/${id}`, 'DELETE')
      await load()
    } catch (e) {
      setErr((e as Error).message)
    }
  }

  function edit(p: Post) {
    setEditing(p.id)
    setForm({
      title: p.title,
      titleEn: p.titleEn ?? '',
      category: p.category,
      body: p.body,
      bodyEn: p.bodyEn ?? '',
      image: p.image ?? '',
      link: p.link ?? '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <form onSubmit={submit} className="flex flex-col gap-4 rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold">{editing ? 'Editar publicación' : 'Nueva publicación'}</h2>
        <label className={field}>Título
          <Input value={form.title} onChange={(e) => set('title', e.target.value)} required />
        </label>
        <label className={field}>Categoría
          <select
            value={form.category}
            onChange={(e) => set('category', e.target.value)}
            className="h-9 rounded-md border bg-background px-3 text-sm"
          >
            <option>Noticia</option>
            <option>Avance</option>
            <option>Devlog</option>
          </select>
        </label>
        <label className={field}>Texto
          <Textarea rows={6} value={form.body} onChange={(e) => set('body', e.target.value)} required />
        </label>
        <label className={field}>Título en inglés (opcional)
          <Input value={form.titleEn} onChange={(e) => set('titleEn', e.target.value)} />
        </label>
        <label className={field}>Texto en inglés (opcional)
          <Textarea rows={4} value={form.bodyEn} onChange={(e) => set('bodyEn', e.target.value)} />
        </label>
        <div className={field}>Imagen
          <ImagePicker value={form.image} onChange={(v) => set('image', v)} />
        </div>
        <label className={field}>Enlace «Leer más» (opcional)
          <Input type="url" placeholder="https://" value={form.link} onChange={(e) => set('link', e.target.value)} />
        </label>
        {!editing && (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} />
            Avisar por correo a los suscriptores
          </label>
        )}
        {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
        {msg && <p role="status" className="text-sm text-muted-foreground">{msg}</p>}
        <div className="flex gap-2">
          <Button type="submit" disabled={busy}>{busy ? 'Guardando…' : editing ? 'Guardar cambios' : 'Publicar'}</Button>
          {editing && (
            <Button type="button" variant="ghost" onClick={() => { setEditing(null); setForm({ ...empty }) }}>
              Cancelar
            </Button>
          )}
        </div>
      </form>

      <ul className="flex flex-col gap-3">
        {posts.length === 0 && <li className="text-muted-foreground">Aún no hay publicaciones.</li>}
        {posts.map((p) => (
          <li key={p.id} className="flex items-start justify-between gap-3 rounded-lg border p-4">
            <div className="min-w-0">
              <p className="truncate font-medium">{p.title}</p>
              <p className="text-xs text-muted-foreground">{p.category} · {new Date(p.createdAt).toLocaleDateString('es-ES')}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <Button size="sm" variant="outline" onClick={() => edit(p)}>Editar</Button>
              <Button size="sm" variant="ghost" aria-label="Eliminar" onClick={() => remove(p.id)}>
                <Trash2 />
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- Imágenes de la web ---------- */
function ImagesTab() {
  const [key, setKey] = useState<GalleryKey>('sigillum')
  const [items, setItems] = useState<GalleryItem[] | null>(null)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setItems(null)
    setMsg('')
    setErr('')
    api(`/api/gallery/${key}`, 'GET')
      .then((d) => setItems(d.items))
      .catch((e) => setErr((e as Error).message))
  }, [key])

  const update = (i: number, patch: Partial<GalleryItem>) =>
    setItems((arr) => arr && arr.map((it, idx) => (idx === i ? { ...it, ...patch } : it)))
  const move = (i: number, d: number) =>
    setItems((arr) => {
      if (!arr || i + d < 0 || i + d >= arr.length) return arr
      const c = [...arr]
      ;[c[i], c[i + d]] = [c[i + d], c[i]]
      return c
    })

  async function add(files: FileList | null) {
    if (!files?.length) return
    setBusy(true)
    setErr('')
    try {
      const added: GalleryItem[] = []
      for (const f of Array.from(files)) {
        const src = await uploadImage(f)
        added.push({ id: crypto.randomUUID(), src, alt: '', caption: '' })
      }
      setItems((arr) => [...(arr ?? []), ...added])
      setMsg('Imágenes subidas. Pulsa «Guardar» para publicarlas en la web.')
    } catch (e) {
      setErr((e as Error).message)
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  async function save() {
    if (!items) return
    setBusy(true)
    setErr('')
    setMsg('')
    try {
      await api(`/api/gallery/${key}`, 'PUT', { items })
      setMsg('Guardado. Ya se ve en la web.')
    } catch (e) {
      setErr((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {galleryKeys.map((k) => (
          <Button key={k} size="sm" variant={k === key ? 'default' : 'outline'} onClick={() => setKey(k)}>
            {galleryLabels[k]}
          </Button>
        ))}
      </div>
      {items === null && !err && <p className="text-muted-foreground">Cargando…</p>}
      {items && (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {items.map((it, i) => (
              <li key={it.id} className="flex flex-col gap-3 rounded-lg border p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.src} alt={it.alt} className="h-40 w-full rounded-md object-cover" />
                <Input placeholder="Pie de foto (castellano)" value={it.caption} onChange={(e) => update(i, { caption: e.target.value })} />
                <Input placeholder="Caption (English)" value={it.captionEn ?? ''} onChange={(e) => update(i, { captionEn: e.target.value })} />
                <Input placeholder="Descripción para accesibilidad (castellano)" value={it.alt} onChange={(e) => update(i, { alt: e.target.value })} />
                <Input placeholder="Alt text (English)" value={it.altEn ?? ''} onChange={(e) => update(i, { altEn: e.target.value })} />
                <div className="flex gap-1">
                  <Button size="sm" variant="outline" aria-label="Subir posición" onClick={() => move(i, -1)}><ArrowUp /></Button>
                  <Button size="sm" variant="outline" aria-label="Bajar posición" onClick={() => move(i, 1)}><ArrowDown /></Button>
                  <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setItems((a) => a && a.filter((_, x) => x !== i))}>
                    <Trash2 data-icon="inline-start" /> Quitar
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          {items.length === 0 && <p className="text-muted-foreground">Sin imágenes en esta sección.</p>}
          <div className="flex flex-wrap items-center gap-3">
            <input ref={fileRef} type="file" multiple accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => add(e.target.files)} />
            <Button variant="outline" disabled={busy} onClick={() => fileRef.current?.click()}>
              <ImagePlus data-icon="inline-start" /> Añadir imágenes desde el PC
            </Button>
            <Button disabled={busy} onClick={save}>{busy ? 'Trabajando…' : 'Guardar'}</Button>
          </div>
        </>
      )}
      {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
      {msg && <p role="status" className="text-sm text-muted-foreground">{msg}</p>}
    </div>
  )
}

/* ---------- Suscriptores ---------- */
function SubsTab() {
  const [subs, setSubs] = useState<Subscriber[] | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    api('/api/admin/subscribers', 'GET').then((d) => setSubs(d.subscribers)).catch((e) => setErr((e as Error).message))
  }, [])

  function csv() {
    if (!subs) return
    const esc = (s: string) => `"${s.replace(/"/g, '""')}"`
    const rows = ['nombre,email,fecha', ...subs.map((s) => [esc(s.name), esc(s.email), s.createdAt].join(','))]
    const url = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'suscriptores.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (err) return <p role="alert" className="text-sm text-destructive">{err}</p>
  if (!subs) return <p className="text-muted-foreground">Cargando…</p>
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{subs.length} cuentas registradas</p>
        <Button size="sm" variant="outline" onClick={csv} disabled={!subs.length}>Descargar CSV</Button>
      </div>
      <ul className="divide-y rounded-lg border">
        {subs.map((s) => (
          <li key={s.email} className="flex flex-wrap justify-between gap-2 p-3 text-sm">
            <span>{s.name} · {s.email}</span>
            <span className="text-muted-foreground">{new Date(s.createdAt).toLocaleDateString('es-ES')}</span>
          </li>
        ))}
        {subs.length === 0 && <li className="p-3 text-sm text-muted-foreground">Todavía no hay suscriptores.</li>}
      </ul>
    </div>
  )
}

/* ---------- Recompensas: quién las tiene ---------- */
type RewardOwners = {
  id: string
  title: string
  until: string
  totalUsers: number
  owners: { n: number; name: string; email: string; createdAt: string }[]
}

function RewardsTab() {
  const [list, setList] = useState<RewardOwners[] | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    api('/api/admin/rewards', 'GET').then((d) => setList(d.rewards)).catch((e) => setErr((e as Error).message))
  }, [])

  function csv(r: RewardOwners) {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
    const rows = ['n,nombre,email,fecha_registro', ...r.owners.map((o) => [o.n, esc(o.name), esc(o.email), o.createdAt].join(','))]
    const url = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `${r.id}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (err) return <p role="alert" className="text-sm text-destructive">{err}</p>
  if (!list) return <p className="text-muted-foreground">Cargando…</p>
  return (
    <div className="flex flex-col gap-10">
      {list.map((r) => (
        <section key={r.id} className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">{r.title}</h2>
              <p className="text-sm text-muted-foreground">
                {r.owners.length} de {r.totalUsers} cuentas la tienen · registro hasta el{' '}
                {new Date(r.until).toLocaleDateString('es-ES')}
              </p>
            </div>
            <Button size="sm" variant="outline" disabled={!r.owners.length} onClick={() => csv(r)}>Descargar CSV</Button>
          </div>
          <ul className="divide-y rounded-lg border">
            {r.owners.length === 0 && <li className="p-3 text-sm text-muted-foreground">Nadie todavía.</li>}
            {r.owners.map((o) => (
              <li key={o.email} className="flex flex-wrap justify-between gap-2 p-3 text-sm">
                <span>#{o.n} · {o.name} · {o.email}</span>
                <span className="text-muted-foreground">{new Date(o.createdAt).toLocaleDateString('es-ES')}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
