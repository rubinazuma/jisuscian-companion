import crypto from 'crypto'
import { cookies } from 'next/headers'

const COOKIE = 'jg_session'
const MAX_AGE = 60 * 60 * 24 * 7 // 7 días

export type Session = {
  role: 'admin' | 'user'
  name: string
  email?: string
  exp: number
}

function secret() {
  const s = process.env.SESSION_SECRET
  if (s) return s
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Falta la variable de entorno SESSION_SECRET')
  }
  return 'solo-desarrollo-cambiar-en-produccion'
}

const b64 = (b: Buffer | string) => Buffer.from(b).toString('base64url')
const sign = (payload: string) =>
  crypto.createHmac('sha256', secret()).update(payload).digest('base64url')

/** Token firmado para el enlace de baja de un correo. */
export const unsubToken = (email: string) => sign(`unsub:${email.trim().toLowerCase()}`)

/** Formato: salt:hash (hex), scrypt. */
export function hashPassword(password: string) {
  const salt = crypto.randomBytes(16)
  const hash = crypto.scryptSync(password, salt, 64)
  return `${salt.toString('hex')}:${hash.toString('hex')}`
}

export function verifyPassword(password: string, stored: string) {
  const [saltHex, hashHex] = stored.split(':')
  if (!saltHex || !hashHex) return false
  const expected = Buffer.from(hashHex, 'hex')
  const actual = crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), expected.length)
  return crypto.timingSafeEqual(actual, expected)
}

/** El administrador vive en variables de entorno, nunca en el código. */
export function checkAdmin(identifier: string, password: string) {
  const adminUser = (process.env.ADMIN_USER ?? 'JGDev').toLowerCase()
  const hash = process.env.ADMIN_PASSWORD_HASH
  if (!hash) return false
  const passwordOk = verifyPassword(password, hash)
  return passwordOk && identifier.trim().toLowerCase() === adminUser
}

export function adminName() {
  return process.env.ADMIN_USER ?? 'JGDev'
}

export async function setSession(data: Omit<Session, 'exp'>) {
  const session: Session = { ...data, exp: Date.now() + MAX_AGE * 1000 }
  const payload = b64(JSON.stringify(session))
  const jar = await cookies()
  jar.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE,
  })
}

export async function clearSession() {
  const jar = await cookies()
  jar.delete(COOKIE)
}

export async function getSession(): Promise<Session | null> {
  const jar = await cookies()
  const raw = jar.get(COOKIE)?.value
  if (!raw) return null
  const [payload, sig] = raw.split('.')
  if (!payload || !sig) return null
  const expected = sign(payload)
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString()) as Session
    return session.exp > Date.now() ? session : null
  } catch {
    return null
  }
}
