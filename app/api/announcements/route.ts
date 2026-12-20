import { getSession } from '@/lib/auth'
import { activeFor, announcements } from '@/lib/announcements'
import { fail, json, readJson, sameOrigin } from '@/lib/http'
import { findUser, saveUser } from '@/lib/users'

/** Avisos pendientes para la cuenta con sesión iniciada (los que aún no ha visto). */
export async function GET() {
  try {
    const s = await getSession()
    if (!s || s.role !== 'user' || !s.email) return json({ pending: [] })
    const user = await findUser(s.email)
    if (!user) return json({ pending: [] })
    const seen = new Set(user.seenAnnouncements ?? [])
    return json({ pending: activeFor('member').filter((a) => !seen.has(a.id)).map((a) => a.id) })
  } catch (e) {
    return fail(e)
  }
}

/** Marca un aviso como visto: no volverá a salir a esta cuenta. */
export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    const s = await getSession()
    if (!s || s.role !== 'user' || !s.email) return json({ ok: true })
    const body = await readJson(req)
    const id = String(body?.id ?? '')
    if (!announcements.some((a) => a.id === id)) return json({ error: 'Aviso no válido.' }, 400)
    const user = await findUser(s.email)
    if (!user) return json({ ok: true })
    const seen = new Set(user.seenAnnouncements ?? [])
    if (!seen.has(id)) {
      seen.add(id)
      user.seenAnnouncements = [...seen]
      await saveUser(user)
    }
    return json({ ok: true })
  } catch (e) {
    return fail(e)
  }
}
