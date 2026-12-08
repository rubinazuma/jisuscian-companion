import { getSession } from '@/lib/auth'
import { fail, json } from '@/lib/http'
import { rewardsFor } from '@/lib/rewards'
import { findUser, listUsers } from '@/lib/users'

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
      profile: { name: user.name, email: user.email, createdAt: user.createdAt, memberNumber: memberNumber || undefined },
      rewards: rewardsFor(user.createdAt),
    })
  } catch (e) {
    return fail(e)
  }
}
