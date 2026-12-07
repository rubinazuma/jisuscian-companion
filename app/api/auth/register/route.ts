import { hashPassword, setSession } from '@/lib/auth'
import { clientIp, fail, json, rateLimited, readJson, sameOrigin } from '@/lib/http'
import { createUser, normEmail, validEmail } from '@/lib/users'

export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    if (rateLimited(`register:${clientIp(req)}`, 6, 60 * 60 * 1000))
      return json({ error: 'Demasiados intentos. Prueba de nuevo más tarde.' }, 429)

    const body = await readJson(req)
    if (!body) return json({ error: 'Solicitud no válida.' }, 400)

    const email = normEmail(String(body.email ?? ''))
    const password = String(body.password ?? '')
    const name = String(body.name ?? '').trim().slice(0, 60)

    if (!validEmail(email)) return json({ error: 'Introduce un correo electrónico válido.' }, 400)
    if (password.length < 8 || password.length > 200)
      return json({ error: 'La contraseña debe tener al menos 8 caracteres.' }, 400)
    if (body.consent !== true)
      return json({ error: 'Debes aceptar el uso de tu correo para crear la cuenta.' }, 400)

    const now = new Date().toISOString()
    const displayName = name || email.split('@')[0]
    const created = await createUser({
      email,
      name: displayName,
      password: hashPassword(password),
      createdAt: now,
      consentAt: now,
    })
    if (!created) return json({ error: 'Ya existe una cuenta con ese correo.' }, 409)

    await setSession({ role: 'user', name: displayName, email })
    return json({ user: { role: 'user', name: displayName, email } }, 201)
  } catch (e) {
    return fail(e)
  }
}
