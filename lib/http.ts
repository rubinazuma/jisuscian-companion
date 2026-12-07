import { NextResponse } from 'next/server'
import { StoreNotConfiguredError } from '@/lib/store'
import { getSession } from '@/lib/auth'

export const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } })

export function fail(error: unknown) {
  if (error instanceof StoreNotConfiguredError) return json({ error: error.message }, 503)
  console.error(error)
  return json({ error: 'Ha ocurrido un error. Inténtalo de nuevo.' }, 500)
}

export const clientIp = (req: Request) =>
  req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'

const hits = new Map<string, { n: number; reset: number }>()
/** Limitador sencillo en memoria (por instancia). Devuelve true si se ha superado. */
export function rateLimited(key: string, max: number, windowMs: number) {
  const now = Date.now()
  const h = hits.get(key)
  if (!h || h.reset < now) {
    hits.set(key, { n: 1, reset: now + windowMs })
    return false
  }
  h.n += 1
  return h.n > max
}

/** Protección CSRF básica: si hay cabecera Origin, debe ser nuestro propio host. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get('origin')
  if (!origin) return true
  try {
    return new URL(origin).host === req.headers.get('host')
  } catch {
    return false
  }
}

export async function readJson(req: Request) {
  try {
    const body = await req.json()
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

export async function requireAdmin() {
  const session = await getSession()
  return session?.role === 'admin' ? session : null
}
