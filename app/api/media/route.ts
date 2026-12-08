import { fail, json, requireAdmin, sameOrigin } from '@/lib/http'
import { MAX_MEDIA_BYTES, saveMedia, sniffMime } from '@/lib/media'

export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    if (!(await requireAdmin())) return json({ error: 'No autorizado.' }, 403)
    const form = await req.formData().catch(() => null)
    const file = form?.get('file')
    if (!(file instanceof File)) return json({ error: 'No se ha recibido ninguna imagen.' }, 400)
    if (file.size > MAX_MEDIA_BYTES)
      return json({ error: `La imagen es demasiado grande (máx. ${Math.round(MAX_MEDIA_BYTES / 1024)} KB).` }, 413)
    const buf = Buffer.from(await file.arrayBuffer())
    const mime = sniffMime(buf)
    if (!mime) return json({ error: 'Formato no válido. Usa JPG, PNG o WebP.' }, 400)
    const id = await saveMedia(buf, mime)
    return json({ id, src: `/api/media/${id}` }, 201)
  } catch (e) {
    return fail(e)
  }
}
