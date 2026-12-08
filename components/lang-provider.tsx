'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { LANG_COOKIE, type Lang } from '@/lib/lang'

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (es: string, en: string) => string }
const LangContext = createContext<Ctx>({ lang: 'es', setLang: () => {}, t: (es) => es })

export function LangProvider({ initial, children }: { initial: Lang; children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial)
  const router = useRouter()

  const setLang = useCallback(
    (l: Lang) => {
      document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; SameSite=Lax`
      document.documentElement.lang = l
      setLangState(l)
      router.refresh() // vuelve a pintar los componentes de servidor en el nuevo idioma
    },
    [router],
  )

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: (es, en) => (lang === 'en' ? en : es) }),
    [lang, setLang],
  )
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
