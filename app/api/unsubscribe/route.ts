import crypto from 'crypto'
import { unsubToken } from '@/lib/auth'
import { setUnsubscribed, normEmail, validEmail } from '@/lib/users'

const page = (msg: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Baja de novedades</title><body style="background:#0b0a09;color:#e8e4dc;font-family:Arial,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0"><div style="max-width:420px;padding:24px;text-align:center"><h1 style="font-size:22px">${msg}</h1><p><a href="/" style="color:#c0392b">Volver a la web</a></p></div></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  )

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const email = normEmail(url.searchParams.get('e') ?? '')
    const token = url.searchParams.get('t') ?? ''
    if (!validEmail(email)) return page('Enlace no válido.', 400)
    const expected = Buffer.from(unsubToken(email))
    const given = Buffer.from(token)
    if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given))
      return page('Enlace no válido.', 400)
    await setUnsubscribed(email)
    return page('Listo: no recibirás más novedades por correo.')
  } catch {
    return page('Ha ocurrido un error. Inténtalo más tarde.', 500)
  }
}
