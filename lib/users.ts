import { get, sadd, setNx, smembers } from '@/lib/store'

export type StoredUser = {
  email: string
  name: string
  password: string
  createdAt: string
  consentAt: string
}

export const normEmail = (e: string) => e.trim().toLowerCase()
export const validEmail = (e: string) =>
  e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)

export async function createUser(user: StoredUser) {
  const created = await setNx(`user:${user.email}`, JSON.stringify(user))
  if (!created) return false
  await sadd('users:index', user.email)
  return true
}

export async function findUser(email: string) {
  const raw = await get(`user:${email}`)
  return raw ? (JSON.parse(raw) as StoredUser) : null
}

export async function listUsers() {
  const emails = await smembers('users:index')
  const users = await Promise.all(emails.map(findUser))
  return users
    .filter((u): u is StoredUser => Boolean(u))
    .map(({ email, name, createdAt }) => ({ email, name, createdAt }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}
