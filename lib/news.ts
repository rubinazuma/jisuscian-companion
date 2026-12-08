import { del, get, sadd, set, smembers, srem } from '@/lib/store'

export const categories = ['Noticia', 'Avance', 'Devlog'] as const
export type Category = (typeof categories)[number]

export type Post = {
  id: string
  title: string
  titleEn?: string
  category: Category
  body: string
  bodyEn?: string
  image?: string
  link?: string
  createdAt: string
  updatedAt: string
}

export type PostInput = Pick<Post, 'title' | 'titleEn' | 'category' | 'body' | 'bodyEn' | 'image' | 'link'>

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export function parsePostInput(
  b: Record<string, unknown>,
): { ok: true; data: PostInput } | { ok: false; error: string } {
  const title = text(b.title)
  const body = text(b.body)
  const titleEn = text(b.titleEn)
  const bodyEn = text(b.bodyEn)
  const category = text(b.category) as Category
  const image = text(b.image)
  const link = text(b.link)

  if (title.length < 3 || title.length > 120) return { ok: false, error: 'El título debe tener entre 3 y 120 caracteres.' }
  if (titleEn && (titleEn.length < 3 || titleEn.length > 120)) return { ok: false, error: 'El título en inglés debe tener entre 3 y 120 caracteres.' }
  if (bodyEn.length > 5000) return { ok: false, error: 'El texto en inglés es demasiado largo.' }
  if (!categories.includes(category)) return { ok: false, error: 'Categoría no válida.' }
  if (body.length < 1 || body.length > 5000) return { ok: false, error: 'El texto debe tener entre 1 y 5000 caracteres.' }
  if (image && (image.length > 500 || !/^(\/(?!\/)[^\s]*|https:\/\/[^\s]+)$/.test(image)))
    return { ok: false, error: 'La imagen debe ser una ruta que empiece por / o una URL https.' }
  if (link && (link.length > 500 || !/^https:\/\/[^\s]+$/.test(link)))
    return { ok: false, error: 'El enlace debe ser una URL https.' }

  return { ok: true, data: { title, titleEn: titleEn || undefined, category, body, bodyEn: bodyEn || undefined, image: image || undefined, link: link || undefined } }
}

export async function listPosts() {
  const ids = await smembers('news:index')
  const posts = await Promise.all(ids.map((id) => getPost(id)))
  return posts
    .filter((p): p is Post => Boolean(p))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function getPost(id: string) {
  const raw = await get(`news:${id}`)
  return raw ? (JSON.parse(raw) as Post) : null
}

export async function createPost(input: PostInput) {
  const now = new Date().toISOString()
  const post: Post = { id: crypto.randomUUID(), ...input, createdAt: now, updatedAt: now }
  await set(`news:${post.id}`, JSON.stringify(post))
  await sadd('news:index', post.id)
  return post
}

export async function updatePost(id: string, input: PostInput) {
  const current = await getPost(id)
  if (!current) return null
  const post: Post = { ...current, ...input, titleEn: input.titleEn, bodyEn: input.bodyEn, image: input.image, link: input.link, updatedAt: new Date().toISOString() }
  await set(`news:${id}`, JSON.stringify(post))
  return post
}

export async function deletePost(id: string) {
  await del(`news:${id}`)
  await srem('news:index', id)
}
