import { promises as fs } from 'fs'
import path from 'path'

/**
 * Almacenamiento clave-valor mínimo.
 * - Producción (Vercel): Upstash Redis por REST (Vercel Marketplace → Upstash Redis).
 *   Variables: KV_REST_API_URL + KV_REST_API_TOKEN (o UPSTASH_REDIS_REST_URL/TOKEN).
 * - Local: archivo JSON en .data/db.json (no apto para Vercel: el disco es de solo lectura).
 */

const REST_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
const REST_TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN

export class StoreNotConfiguredError extends Error {
  constructor() {
    super(
      'El almacenamiento no está configurado. Conecta una base de datos Upstash Redis al proyecto en Vercel (ver LEEME.md).',
    )
  }
}

async function redis(command: (string | number)[]) {
  const res = await fetch(REST_URL!, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REST_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
    cache: 'no-store',
  })
  const data = await res.json()
  if (!res.ok || data.error) throw new Error(data.error ?? 'Error de almacenamiento')
  return data.result
}

// ---------- Driver de archivo (desarrollo local) ----------
type Db = { kv: Record<string, string>; sets: Record<string, string[]> }
const DB_FILE = path.join(process.cwd(), '.data', 'db.json')
let queue: Promise<unknown> = Promise.resolve()

async function readDb(): Promise<Db> {
  try {
    return JSON.parse(await fs.readFile(DB_FILE, 'utf8')) as Db
  } catch {
    return { kv: {}, sets: {} }
  }
}

function withDb<T>(fn: (db: Db) => T | Promise<T>, write: boolean): Promise<T> {
  const run = queue.then(async () => {
    const db = await readDb()
    const result = await fn(db)
    if (write) {
      await fs.mkdir(path.dirname(DB_FILE), { recursive: true })
      await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2))
    }
    return result
  })
  queue = run.catch(() => undefined)
  return run
}

function useRedis() {
  if (REST_URL && REST_TOKEN) return true
  if (process.env.VERCEL) throw new StoreNotConfiguredError()
  return false
}

export async function get(key: string): Promise<string | null> {
  if (useRedis()) return (await redis(['GET', key])) ?? null
  return withDb((db) => db.kv[key] ?? null, false)
}

export async function set(key: string, value: string): Promise<void> {
  if (useRedis()) {
    await redis(['SET', key, value])
    return
  }
  await withDb((db) => {
    db.kv[key] = value
  }, true)
}

/** Guarda solo si la clave no existe. Devuelve true si se ha guardado. */
export async function setNx(key: string, value: string): Promise<boolean> {
  if (useRedis()) return (await redis(['SET', key, value, 'NX'])) === 'OK'
  return withDb((db) => {
    if (key in db.kv) return false
    db.kv[key] = value
    return true
  }, true)
}

export async function del(key: string): Promise<void> {
  if (useRedis()) {
    await redis(['DEL', key])
    return
  }
  await withDb((db) => {
    delete db.kv[key]
  }, true)
}

export async function sadd(setKey: string, member: string): Promise<void> {
  if (useRedis()) {
    await redis(['SADD', setKey, member])
    return
  }
  await withDb((db) => {
    const s = new Set(db.sets[setKey] ?? [])
    s.add(member)
    db.sets[setKey] = [...s]
  }, true)
}

export async function srem(setKey: string, member: string): Promise<void> {
  if (useRedis()) {
    await redis(['SREM', setKey, member])
    return
  }
  await withDb((db) => {
    db.sets[setKey] = (db.sets[setKey] ?? []).filter((m) => m !== member)
  }, true)
}

export async function smembers(setKey: string): Promise<string[]> {
  if (useRedis()) return ((await redis(['SMEMBERS', setKey])) as string[]) ?? []
  return withDb((db) => db.sets[setKey] ?? [], false)
}
