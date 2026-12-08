'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { useLang } from '@/components/lang-provider'

type Start = 'auto' | 'click'

export function TeaserVideo({
  videoId,
  title,
  poster,
}: {
  videoId: string
  title: string
  poster: string
}) {
  const { t } = useLang()
  const [start, setStart] = useState<Start | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  // Se reproduce solo cuando el vídeo entra en pantalla. Los navegadores solo
  // permiten el autoplay en silencio: el usuario activa el sonido en el reproductor.
  useEffect(() => {
    const el = ref.current
    if (!el || start) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart((s) => s ?? 'auto')
          io.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [start])

  const muted = start === 'auto' ? 1 : 0

  return (
    <div ref={ref} className="relative aspect-video overflow-hidden rounded-lg border bg-card">
      {start ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=${muted}&playsinline=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setStart('click')}
          aria-label={`${t('Reproducir vídeo', 'Play video')}: ${title}`}
          className="group absolute inset-0 flex size-full items-center justify-center outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span
            className="absolute inset-0 bg-background/40 transition-colors group-hover:bg-background/25"
            aria-hidden="true"
          />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-105 md:size-20">
            <Play className="size-6 translate-x-0.5 fill-current md:size-8" />
          </span>
        </button>
      )}
    </div>
  )
}
