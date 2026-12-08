'use client'

import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { Reveal } from '@/components/reveal'
import type { GalleryItem } from '@/lib/gallery'

/** Cuadrícula de imágenes con ampliación (lightbox) y navegación con teclado. */
export function GalleryGrid({ items, columns = 2 }: { items: GalleryItem[]; columns?: 2 | 3 }) {
  const { t } = useLang()
  const [open, setOpen] = useState<number | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const move = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close, move])

  if (!items.length) return null
  const alt = (i: GalleryItem) => t(i.alt, i.altEn || i.alt)
  const cap = (i: GalleryItem) => t(i.caption, i.captionEn || i.caption)
  const current = open !== null ? items[open] : null

  return (
    <>
      <ul className={columns === 3 ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3' : 'grid gap-6 sm:grid-cols-2'}>
        {items.map((item, i) => (
          <li key={item.id}>
            <Reveal delay={(i % 3) * 90}>
              <figure className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="zoom-wrap lift block overflow-hidden rounded-lg border text-left"
                  aria-label={t('Ampliar imagen', 'Enlarge image') + (cap(item) ? `: ${cap(item)}` : '')}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={alt(item)}
                    loading="lazy"
                    className="zoom-img aspect-video w-full object-cover"
                  />
                </button>
                {cap(item) && (
                  <figcaption className="text-sm leading-relaxed text-muted-foreground">{cap(item)}</figcaption>
                )}
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('Imagen ampliada', 'Enlarged image')}
          className="page-in fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 rounded-md p-2 text-white/80 hover:text-white"
            aria-label={t('Cerrar', 'Close')}
          >
            <X className="size-6" />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  move(-1)
                }}
                className="absolute left-2 rounded-md p-2 text-white/80 hover:text-white md:left-6"
                aria-label={t('Anterior', 'Previous')}
              >
                <ChevronLeft className="size-8" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  move(1)
                }}
                className="absolute right-2 rounded-md p-2 text-white/80 hover:text-white md:right-6"
                aria-label={t('Siguiente', 'Next')}
              >
                <ChevronRight className="size-8" />
              </button>
            </>
          )}
          <figure className="flex max-h-full max-w-5xl flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={alt(current)} className="max-h-[80vh] w-auto max-w-full rounded-lg" />
            {cap(current) && <figcaption className="text-center text-sm text-white/80">{cap(current)}</figcaption>}
          </figure>
        </div>
      )}
    </>
  )
}
