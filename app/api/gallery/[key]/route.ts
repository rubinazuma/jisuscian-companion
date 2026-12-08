import { deleteMedia, mediaIdFromSrc } from '@/lib/media'
import { getGallery, isGalleryKey, parseGallery, saveGallery } from '@/lib/gallery'
import { fail, json, readJson, requireAdmin, sameOrigin } from '@/lib/http'

type Ctx = { params: Promise<{ key: string }> }

export async function GET(_req: Request, { params }: Ctx) {
  const { key } = await params
  if (!isGalleryKey(key)) return json({ error: 'Galería no encontrada.' }, 404)
  return json({ items: await getGallery(key) })
}

export async function PUT(req: Request, { params }: Ctx) {
  try {
    if (!sameOrigin(req)) return json({ error: 'Solicitud no permitida.' }, 403)
    if (!(await requireAdmin())) return json({ error: 'No autorizado.' }, 403)
    const { key } = await params
    if (!isGalleryKey(key)) return json({ error: 'Galería no encontrada.' }, 404)
    const body = await readJson(req)
    const items = parseGallery(body?.items)
    if (!items) return json({ error: 'Datos de galería no válidos.' }, 400)

    // Borra del almacenamiento las imágenes subidas que ya no están en la galería.
    const before = await getGallery(key)
    const keep = new Set(items.map((i) => i.src))
    for (const old of before) {
      const id = mediaIdFromSrc(old.src)
      if (id && !keep.has(old.src)) await deleteMedia(id)
    }
    await saveGallery(key, items)
    return json({ items })
  } catch (e) {
    return fail(e)
  }
}
