import { createPost, listPosts, parsePostInput } from '@/lib/news'
import { sendNewsEmails } from '@/lib/mail'
import { fail, json, readJson, requireAdmin, sameOrigin } from '@/lib/http'

export async function GET() {
  try {
    return json({ posts: await listPosts() })
  } catch (e) {
    return fail(e)
  }
}

export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    if (!(await requireAdmin())) return json({ error: 'No autorizado.' }, 403)
    const body = await readJson(req)
    if (!body) return json({ error: 'Solicitud no válida.' }, 400)
    const parsed = parsePostInput(body)
    if (!parsed.ok) return json({ error: parsed.error }, 400)
    const post = await createPost(parsed.data)
    const mail = body.notify === true ? await sendNewsEmails(post) : null
    return json({ post, mail }, 201)
  } catch (e) {
    return fail(e)
  }
}
