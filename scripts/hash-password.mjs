// Uso: node scripts/hash-password.mjs "tu contraseña"
// Imprime el valor para ADMIN_PASSWORD_HASH.
import crypto from 'node:crypto'

const password = process.argv[2]
if (!password) {
  console.error('Uso: node scripts/hash-password.mjs "tu contraseña"')
  process.exit(1)
}
const salt = crypto.randomBytes(16)
const hash = crypto.scryptSync(password, salt, 64)
console.log(`${salt.toString('hex')}:${hash.toString('hex')}`)
