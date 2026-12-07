import { getSession } from '@/lib/auth'
import { json } from '@/lib/http'

export async function GET() {
  const s = await getSession()
  return json({ user: s ? { role: s.role, name: s.name, email: s.email } : null })
}
