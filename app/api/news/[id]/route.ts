import { deletePost, parsePostInput, updatePost } from '@/lib/news'
import { fail, json, readJson, requireAdmin, sameOrigin } from '@/lib/http'

type Ctx = { params: Promise<{ id: string }> }

export async function PATCH(req: Request, { params }: Ctx) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    if (!(await requireAdmin())) return json({ error: 'No autorizado.' }, 403)
    const { id } = await params
    const body = await readJson(req)
    if (!body) return json({ error: 'Solicitud no válida.' }, 400)
    const parsed = parsePostInput(body)
    if (!parsed.ok) return json({ error: parsed.error }, 400)
    const post = await updatePost(id, parsed.data)
    return post ? json({ post }) : json({ error: 'Publicación no encontrada.' }, 404)
  } catch (e) {
    return fail(e)
  }
}

export async function DELETE(req: Request, { params }: Ctx) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    if (!(await requireAdmin())) return json({ error: 'No autorizado.' }, 403)
    const { id } = await params
    await deletePost(id)
    return json({ ok: true })
  } catch (e) {
    return fail(e)
  }
}
