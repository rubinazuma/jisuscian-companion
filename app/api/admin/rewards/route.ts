import { fail, json, requireAdmin } from '@/lib/http'
import { rewards, rewardsFor } from '@/lib/rewards'
import { listUsers } from '@/lib/users'

export async function GET() {
  try {
    if (!(await requireAdmin())) return json({ error: 'No autorizado.' }, 403)
    const users = (await listUsers()).sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    const out = rewards.map((r) => ({
      id: r.id,
      title: r.title,
      until: r.until,
      owners: users
        .filter((u) => rewardsFor(u.createdAt).some((x) => x.id === r.id))
        .map((u, i) => ({ n: i + 1, name: u.name, email: u.email, createdAt: u.createdAt })),
      totalUsers: users.length,
    }))
    return json({ rewards: out })
  } catch (e) {
    return fail(e)
  }
}
