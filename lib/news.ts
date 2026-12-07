import { del, get, sadd, set, smembers, srem } from '@/lib/store'

export const categories = ['Noticia', 'Avance', 'Devlog'] as const
export type Category = (typeof categories)[number]

export type Post = {
  id: string
  title: string
  category: Category
  body: string
  image?: string
  link?: string
  createdAt: string
  updatedAt: string
}

export type PostInput = Pick<Post, 'title' | 'category' | 'body' | 'image' | 'link'>

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export function parsePostInput(
  b: Record<string, unknown>,
): { ok: true; data: PostInput } | { ok: false; error: string } {
  const title = text(b.title)
  const body = text(b.body)
  const category = text(b.category) as Category
  const image = text(b.image)
  const link = text(b.link)

  if (title.length < 3 || title.length > 120) return { ok: false, error: 'El título debe tener entre 3 y 120 caracteres.' }
  if (!categories.includes(category)) return { ok: false, error: 'Categoría no válida.' }
  if (body.length < 1 || body.length > 5000) return { ok: false, error: 'El texto debe tener entre 1 y 5000 caracteres.' }
  if (image && (image.length > 500 || !/^(\/(?!\/)[^\s]*|https:\/\/[^\s]+)$/.test(image)))
    return { ok: false, error: 'La imagen debe ser una ruta que empiece por / o una URL https.' }
  if (link && (link.length > 500 || !/^https:\/\/[^\s]+$/.test(link)))
    return { ok: false, error: 'El enlace debe ser una URL https.' }

  return { ok: true, data: { title, category, body, image: image || undefined, link: link || undefined } }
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
  const post: Post = { ...current, ...input, image: input.image, link: input.link, updatedAt: new Date().toISOString() }
  await set(`news:${id}`, JSON.stringify(post))
  return post
}

export async function deletePost(id: string) {
  await del(`news:${id}`)
  await srem('news:index', id)
}
