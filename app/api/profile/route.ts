import { getSession, setSession } from '@/lib/auth'
import { isAvatarId, isHexColor, MAX_NAME_CHANGES } from '@/lib/avatars'
import { fail, json, readJson, sameOrigin } from '@/lib/http'
import { rewardsFor } from '@/lib/rewards'
import { findUser, listUsers, saveUser } from '@/lib/users'

export async function GET() {
  try {
    const s = await getSession()
    if (!s) return json({ error: 'No autorizado.' }, 401)
    if (s.role !== 'user' || !s.email) return json({ admin: true, name: s.name })
    const user = await findUser(s.email)
    if (!user) return json({ error: 'Cuenta no encontrada.' }, 404)
    // Número de miembro: posición por fecha de registro (el más antiguo es el 1).
    const all = (await listUsers()).sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    const memberNumber = all.findIndex((u) => u.email === user.email) + 1
    return json({
      profile: {
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        memberNumber: memberNumber || undefined,
        avatar: user.avatar,
        avatarColor: user.avatarColor,
        nameChangesLeft: Math.max(0, MAX_NAME_CHANGES - (user.nameChanges ?? 0)),
      },
      rewards: rewardsFor(user.createdAt),
    })
  } catch (e) {
    return fail(e)
  }
}

export async function PATCH(req: Request) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    const s = await getSession()
    if (!s || s.role !== 'user' || !s.email) return json({ error: 'No autorizado.' }, 401)
    const body = await readJson(req)
    if (!body) return json({ error: 'Solicitud no válida.' }, 400)
    const user = await findUser(s.email)
    if (!user) return json({ error: 'Cuenta no encontrada.' }, 404)

    if (body.avatar !== undefined) {
      if (body.avatar !== '' && !isAvatarId(body.avatar)) return json({ error: 'Foto de perfil no válida.' }, 400)
      user.avatar = body.avatar || undefined
    }
    if (body.avatarColor !== undefined) {
      if (!isHexColor(body.avatarColor)) return json({ error: 'Color no válido.' }, 400)
      user.avatarColor = body.avatarColor.toLowerCase()
    }
    if (body.name !== undefined) {
      const name = String(body.name).trim().replace(/\s+/g, ' ')
      if (name.length < 2 || name.length > 30) return json({ error: 'El nombre debe tener entre 2 y 30 caracteres.' }, 400)
      if (name !== user.name) {
        const used = user.nameChanges ?? 0
        if (used >= MAX_NAME_CHANGES) return json({ error: 'Ya has usado tus 2 cambios de nombre.' }, 403)
        user.name = name
        user.nameChanges = used + 1
        await setSession({ role: 'user', name, email: user.email })
      }
    }
    await saveUser(user)
    return json({
      profile: {
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        avatar: user.avatar,
        avatarColor: user.avatarColor,
        nameChangesLeft: Math.max(0, MAX_NAME_CHANGES - (user.nameChanges ?? 0)),
      },
    })
  } catch (e) {
    return fail(e)
  }
}
