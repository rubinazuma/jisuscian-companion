import { getMedia } from '@/lib/media'

type Ctx = { params: Promise<{ id: string }> }

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response('No encontrada', { status: 404 })
  try {
    const media = await getMedia(id)
    if (!media) return new Response('No encontrada', { status: 404 })
    return new Response(new Uint8Array(media.buf), {
      headers: {
        'Content-Type': media.mime,
        // El id es único y nunca cambia: se puede cachear para siempre.
        'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return new Response('Error', { status: 500 })
  }
}
