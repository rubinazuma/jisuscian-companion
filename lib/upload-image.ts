/** Utilidades del navegador para subir imágenes desde el ordenador del administrador. */

const MAX_SIDE = 1600
const MAX_BYTES = 560 * 1024 // por debajo del límite del servidor (640 KB)

function toBlob(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
}

/** Reduce y comprime la imagen (JPEG) hasta que cabe en el límite. */
export async function compressImage(file: File): Promise<Blob> {
  if (!file.type.startsWith('image/')) throw new Error('El archivo no es una imagen.')
  const bitmap = await createImageBitmap(file).catch(() => null)
  if (!bitmap) throw new Error('No se ha podido leer la imagen.')

  let scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  for (let attempt = 0; attempt < 6; attempt++) {
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Tu navegador no puede procesar imágenes.')
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    for (const q of [0.88, 0.8, 0.7, 0.6, 0.5]) {
      const blob = await toBlob(canvas, q)
      if (blob && blob.size <= MAX_BYTES) {
        bitmap.close()
        return blob
      }
    }
    scale *= 0.8
  }
  bitmap.close()
  throw new Error('No se ha podido reducir la imagen lo suficiente. Prueba con otra más pequeña.')
}

/** Comprime la imagen y la sube al servidor. Devuelve la ruta pública (/api/media/…). */
export async function uploadImage(file: File): Promise<string> {
  const blob = await compressImage(file)
  const form = new FormData()
  form.append('file', blob, 'imagen.jpg')
  const res = await fetch('/api/media', { method: 'POST', body: form })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? 'No se ha podido subir la imagen.')
  return data.src as string
}
