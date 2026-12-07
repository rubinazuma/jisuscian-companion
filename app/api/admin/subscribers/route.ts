import { fail, json, requireAdmin } from '@/lib/http'
import { listUsers } from '@/lib/users'

export async function GET() {
  try {
    if (!(await requireAdmin())) return json({ error: 'No autorizado.' }, 403)
    return json({ subscribers: await listUsers() })
  } catch (e) {
    return fail(e)
  }
}
