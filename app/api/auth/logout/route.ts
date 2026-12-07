import { clearSession } from '@/lib/auth'
import { json, sameOrigin } from '@/lib/http'

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
  await clearSession()
  return json({ ok: true })
}
