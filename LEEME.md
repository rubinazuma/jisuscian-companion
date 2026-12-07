# JisuscianGames — proyecto Next.js

## Local
    pnpm install
    pnpm dev        # http://localhost:3000

Las cuentas y las noticias se guardan en `.data/db.json` mientras trabajas en local.
Las variables privadas están en `.env.local` (no se sube a GitHub).

## Publicar en Vercel
1. Sube la carpeta a GitHub (sin `.env.local`; el `.gitignore` ya lo excluye) e impórtala en Vercel.
2. En Vercel → Project → **Storage** → crea/conecta una base de datos **Upstash Redis**.
   Vercel añade solo `KV_REST_API_URL` y `KV_REST_API_TOKEN`. Sin esto, registro y noticias no pueden guardar nada en producción.
3. En Project → Settings → **Environment Variables** añade:
   - `SESSION_SECRET` (cadena aleatoria larga)
   - `ADMIN_USER` = JGDev
   - `ADMIN_PASSWORD_HASH` (genera uno con `node scripts/hash-password.mjs "tu contraseña"`)
4. Vuelve a desplegar.

## Administrador
El usuario administrador entra desde "Acceder" con su nombre de usuario y contraseña (no con correo).
Verá en la sección Noticias el panel para publicar, editar, eliminar y ver/descargar los suscriptores.
La contraseña no está en el código: solo existe su hash en las variables de entorno.
Para cambiarla, genera un hash nuevo y sustituye `ADMIN_PASSWORD_HASH`.

5. (Opcional) En Settings → Domains añade tu dominio propio y define `NEXT_PUBLIC_SITE_URL` con esa dirección.
6. Rellena tus datos en `legal` de `lib/site.ts` (nombre/NIF/domicilio) para el Aviso legal.

## Pendiente
- Enviar correos a los suscriptores al publicar (requiere un servicio de envío, p. ej. Resend).
