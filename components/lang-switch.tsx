'use client'

import { useLang } from '@/components/lang-provider'
import { cn } from '@/lib/utils'
import type { Lang } from '@/lib/lang'

function FlagES() {
  return (
    <svg viewBox="0 0 30 20" className="h-4 w-6 rounded-[2px]" aria-hidden="true">
      <rect width="30" height="20" fill="#c60b1e" />
      <rect y="5" width="30" height="10" fill="#ffc400" />
    </svg>
  )
}

function FlagGB() {
  return (
    <svg viewBox="0 0 60 40" className="h-4 w-6 rounded-[2px]" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" strokeWidth="3" />
      <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0V40M0 20H60" stroke="#c8102e" strokeWidth="8" />
    </svg>
  )
}

const options: { lang: Lang; label: string; flag: React.ReactNode }[] = [
  { lang: 'es', label: 'Castellano', flag: <FlagES /> },
  { lang: 'en', label: 'English', flag: <FlagGB /> },
]

export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang()
  return (
    <div role="group" aria-label="Idioma / Language" className={cn('flex items-center gap-1', className)}>
      {options.map((o) => (
        <button
          key={o.lang}
          type="button"
          onClick={() => lang !== o.lang && setLang(o.lang)}
          aria-pressed={lang === o.lang}
          aria-label={o.label}
          title={o.label}
          className={cn(
            'rounded-md p-1.5 transition-all',
            lang === o.lang ? 'bg-accent opacity-100 ring-1 ring-border' : 'opacity-50 hover:opacity-100',
          )}
        >
          {o.flag}
        </button>
      ))}
    </div>
  )
}
