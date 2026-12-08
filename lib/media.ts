import { del, get, set } from '@/lib/store'

/** Límite por imagen. Upstash (plan gratuito) admite peticiones de ~1 MB y el base64 pesa un 33 % más. */
export const MAX_MEDIA_BYTES = 640 * 1024

type Stored = { mime: string; data: string }

export function sniffMime(buf: Buffer): string | null {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg'
  if (buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return 'image/png'
  if (buf.length > 12 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP')
    return 'image/webp'
  return null
}

export async function saveMedia(buf: Buffer, mime: string) {
  const id = crypto.randomUUID()
  const value: Stored = { mime, data: buf.toString('base64') }
  await set(`media:${id}`, JSON.stringify(value))
  return id
}

export async function getMedia(id: string) {
  const raw = await get(`media:${id}`)
  if (!raw) return null
  const v = JSON.parse(raw) as Stored
  return { mime: v.mime, buf: Buffer.from(v.data, 'base64') }
}

export async function deleteMedia(id: string) {
  await del(`media:${id}`)
}

/** Si una ruta apunta a una imagen subida, devuelve su id. */
export const mediaIdFromSrc = (src: string) => /^\/api\/media\/([0-9a-f-]{36})$/.exec(src)?.[1] ?? null
