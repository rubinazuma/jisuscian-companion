import { checkAdmin, adminName, setSession, verifyPassword } from '@/lib/auth'
import { clientIp, fail, json, rateLimited, readJson, sameOrigin } from '@/lib/http'
import { findUser, normEmail } from '@/lib/users'

const GENERIC = 'Credenciales incorrectas.'

export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    if (rateLimited(`login:${clientIp(req)}`, 10, 15 * 60 * 1000))
      return json({ error: 'Demasiados intentos. Espera unos minutos.' }, 429)

    const body = await readJson(req)
    if (!body) return json({ error: 'Solicitud no válida.' }, 400)

    const identifier = String(body.identifier ?? '').trim()
    const password = String(body.password ?? '')
    if (!identifier || !password || password.length > 200) return json({ error: GENERIC }, 401)

    // Administrador (credenciales en variables de entorno)
    if (!identifier.includes('@')) {
      if (checkAdmin(identifier, password)) {
        const name = adminName()
        await setSession({ role: 'admin', name })
        return json({ user: { role: 'admin', name } })
      }
      return json({ error: GENERIC }, 401)
    }

    // Usuario normal
    const user = await findUser(normEmail(identifier))
    if (!user || !verifyPassword(password, user.password)) return json({ error: GENERIC }, 401)
    await setSession({ role: 'user', name: user.name, email: user.email })
    return json({ user: { role: 'user', name: user.name, email: user.email } })
  } catch (e) {
    return fail(e)
  }
}
