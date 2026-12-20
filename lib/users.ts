import { get, sadd, set, setNx, smembers } from '@/lib/store'

export type StoredUser = {
  email: string
  name: string
  password: string
  createdAt: string
  consentAt: string
  avatar?: string
  avatarColor?: string
  /** Veces que ha cambiado su nombre de usuario (máximo 2). */
  nameChanges?: number
  /** Avisos emergentes que ya se le han mostrado. */
  seenAnnouncements?: string[]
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

export async function setUnsubscribed(email: string) {
  await set(`unsub:${email}`, '1')
}

/** Correos que aceptaron novedades y no se han dado de baja. */
export async function listSubscriberEmails() {
  const emails = await smembers('users:index')
  const flags = await Promise.all(emails.map((e) => get(`unsub:${e}`)))
  return emails.filter((_, i) => !flags[i])
}

export async function saveUser(user: StoredUser) {
  await set(`user:${user.email}`, JSON.stringify(user))
}
