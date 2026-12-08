import { unsubToken } from '@/lib/auth'
import { listSubscriberEmails } from '@/lib/users'
import type { Post } from '@/lib/news'

export const siteUrl = () =>
  (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000')
  ).replace(/\/$/, '')

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export type MailResult = { sent: number; failed: number; error?: string }

function buildEmail(post: Post, email: string, base: string) {
  const unsub = `${base}/api/unsubscribe?e=${encodeURIComponent(email)}&t=${unsubToken(email)}`
  const link = post.link ? `<p><a href="${esc(post.link)}" style="color:#c0392b">Leer más</a></p>` : ''
  const img = post.image
    ? `<img src="${esc(post.image.startsWith('/') ? base + post.image : post.image)}" alt="" style="max-width:100%;border-radius:6px;margin:12px 0" />`
    : ''
  const html = `<div style="background:#0b0a09;padding:24px;font-family:Arial,sans-serif;color:#e8e4dc">
  <div style="max-width:560px;margin:auto">
    <p style="letter-spacing:2px;font-size:12px;color:#c0392b;text-transform:uppercase">${esc(post.category)} · JisuscianGames</p>
    <h1 style="font-size:24px;margin:8px 0">${esc(post.title)}</h1>
    ${img}
    <div style="line-height:1.6;white-space:pre-wrap">${esc(post.body)}</div>
    ${post.bodyEn ? `<hr style="border:0;border-top:1px solid #333;margin:20px 0" /><h2 style="font-size:18px;margin:8px 0">${esc(post.titleEn || post.title)}</h2><div style="line-height:1.6;white-space:pre-wrap">${esc(post.bodyEn)}</div>` : ''}
    ${link}
    <p style="margin-top:12px"><a href="${base}/#noticias" style="color:#c0392b">Ver en la web</a></p>
    <hr style="border:0;border-top:1px solid #333;margin:24px 0" />
    <p style="font-size:12px;color:#888">Recibes este correo porque te registraste en jisuscian-games.
    <a href="${unsub}" style="color:#888">Darme de baja</a></p>
  </div></div>`
  return {
    subject: `${post.category}: ${post.title}`,
    html,
    headers: { 'List-Unsubscribe': `<${unsub}>` },
  }
}

/** Envía la publicación a los suscriptores mediante la API REST de Resend. */
export async function sendNewsEmails(post: Post): Promise<MailResult> {
  const key = process.env.RESEND_API_KEY
  const from = process.env.MAIL_FROM
  if (!key || !from) {
    return { sent: 0, failed: 0, error: 'Falta configurar RESEND_API_KEY y MAIL_FROM en Vercel.' }
  }
  const base = siteUrl()
  const emails = await listSubscriberEmails()
  let sent = 0
  let failed = 0
  let error: string | undefined

  for (let i = 0; i < emails.length; i += 100) {
    const chunk = emails.slice(i, i + 100)
    const payload = chunk.map((to) => ({ from, to: [to], ...buildEmail(post, to, base) }))
    try {
      const res = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) sent += chunk.length
      else {
        failed += chunk.length
        const data = await res.json().catch(() => ({}))
        error = data?.message ?? `Resend respondió ${res.status}`
      }
    } catch {
      failed += chunk.length
      error = 'No se pudo contactar con Resend.'
    }
  }
  return { sent, failed, ...(failed && error ? { error } : {}) }
}
