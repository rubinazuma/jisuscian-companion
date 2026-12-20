'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { Newspaper, X } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { useLang } from '@/components/lang-provider'
import { UserAvatar } from '@/components/user-avatar'
import { Button } from '@/components/ui/button'
import { activeFor, announcements, type Announcement } from '@/lib/announcements'

const SEEN = 'jg_seen_announcements'

function guestSeen(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(SEEN) ?? '[]')
  } catch {
    return []
  }
}
function markGuest(id: string) {
  try {
    sessionStorage.setItem(SEEN, JSON.stringify([...new Set([...guestSeen(), id])]))
  } catch {}
}

/** Avisos emergentes: uno cada vez. A las cuentas se les muestra una sola vez; a los visitantes, una vez por visita. */
export function AnnouncementPopup() {
  const { user, ready, openAuth } = useAuth()
  const { t } = useLang()
  const [queue, setQueue] = useState<Announcement[]>([])
  const [current, setCurrent] = useState<Announcement | null>(null)

  // Calcula los avisos pendientes cuando se conoce la sesión.
  useEffect(() => {
    if (!ready) return
    let cancelled = false
    async function load() {
      let list: Announcement[] = []
      if (!user) {
        const seen = guestSeen()
        list = activeFor('guest').filter((a) => !seen.includes(a.id))
      } else if (user.role === 'user') {
        const d = await fetch('/api/announcements', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({ pending: [] }))
        list = announcements.filter((a) => (d.pending as string[]).includes(a.id))
      }
      if (!cancelled) setQueue(list)
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [ready, user])

  // Saca el siguiente aviso de la cola y lo da por visto en el momento de mostrarlo.
  useEffect(() => {
    if (current || queue.length === 0) return
    const id = window.setTimeout(() => {
      const [next, ...rest] = queue
      setQueue(rest)
      setCurrent(next)
      if (user?.role === 'user') {
        void fetch('/api/announcements', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: next.id }),
        }).catch(() => undefined)
      } else {
        markGuest(next.id)
      }
    }, 700)
    return () => window.clearTimeout(id)
  }, [queue, current, user])

  const close = useCallback(() => setCurrent(null), [])

  useEffect(() => {
    if (!current) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, close])

  if (!current) return null
  const a = current
  const cta = a.cta

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="announcement-title"
        className="page-in relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border bg-card shadow-2xl"
      >
        <button
          type="button"
          onClick={close}
          aria-label={t('Cerrar', 'Close')}
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        {a.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.image} alt="" className="w-full" />
        )}
        {a.avatars && (
          <div className="flex justify-center gap-4 bg-black/30 px-6 py-8">
            <UserAvatar avatar="sancho" color="#b91c1c" name="" className="size-24" />
            <UserAvatar avatar="arte" color="#ea580c" name="" className="size-24" />
            <UserAvatar avatar="antruejo" color="#1d4ed8" name="" className="size-24" />
          </div>
        )}
        {!a.image && !a.avatars && (
          <div className="flex justify-center bg-black/30 px-6 py-8">
            <Newspaper className="size-14 text-brand" aria-hidden="true" />
          </div>
        )}

        <div className="flex flex-col gap-4 p-6">
          <h2 id="announcement-title" className="font-serif text-2xl font-semibold">
            {t(a.title, a.titleEn)}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t(a.body, a.bodyEn)}</p>
          <div className="flex flex-wrap gap-3">
            {cta.action === 'register' ? (
              <Button
                size="lg"
                className="h-11 px-5"
                onClick={() => {
                  close()
                  openAuth('register')
                }}
              >
                {t(cta.label, cta.labelEn)}
              </Button>
            ) : cta.external ? (
              <Button
                size="lg"
                className="h-11 px-5"
                nativeButton={false}
                render={<a href={cta.href} target="_blank" rel="noopener noreferrer" onClick={close} />}
              >
                {t(cta.label, cta.labelEn)}
              </Button>
            ) : (
              <Button size="lg" className="h-11 px-5" nativeButton={false} render={<Link href={cta.href ?? '/'} onClick={close} />}>
                {t(cta.label, cta.labelEn)}
              </Button>
            )}
            <Button size="lg" variant="ghost" className="h-11 px-5" onClick={close}>
              {t('Ahora no', 'Not now')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
