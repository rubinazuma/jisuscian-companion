export type Lang = 'es' | 'en'
export const LANG_COOKIE = 'lang'
export const isLang = (v: unknown): v is Lang => v === 'es' || v === 'en'
