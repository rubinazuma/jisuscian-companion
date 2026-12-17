'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'
import { useLang } from '@/components/lang-provider'

/** Reproductor de YouTube que solo carga el vídeo al pulsar (más rápido y sin cookies hasta entonces). */
export function VideoPlayer({ videoId, title }: { videoId: string; title: string }) {
  const { t } = useLang()
  const [play, setPlay] = useState(false)
  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border bg-card">
      {play ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          aria-label={`${t('Reproducir vídeo', 'Play video')}: ${title}`}
          className="group absolute inset-0 size-full outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-black/30" aria-hidden="true" />
          <span className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-xl transition-transform group-hover:scale-110">
            <Play className="size-8 fill-current" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  )
}
