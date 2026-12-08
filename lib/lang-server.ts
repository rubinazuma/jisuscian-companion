import { cookies } from 'next/headers'
import { isLang, LANG_COOKIE, type Lang } from '@/lib/lang'

/** Idioma elegido por la persona (cookie). Por defecto, castellano. */
export async function getLang(): Promise<Lang> {
  const v = (await cookies()).get(LANG_COOKIE)?.value
  return isLang(v) ? v : 'es'
}

/** Devuelve el idioma y una función t(castellano, inglés) para componentes de servidor. */
export async function getT() {
  const lang = await getLang()
  const t = (es: string, en: string): string => (lang === 'en' ? en : es)
  return { lang, t }
}
