import { get, set } from '@/lib/store'
import { gameScreenshots } from '@/lib/site'

export const galleryKeys = ['sigillum', 'fray-sancho', 'antruejo'] as const
export type GalleryKey = (typeof galleryKeys)[number]
export const galleryLabels: Record<GalleryKey, string> = {
  sigillum: 'SIGILLUM · Capturas',
  'fray-sancho': 'Personajes · Fray Sancho',
  antruejo: 'Personajes · Antruejo',
}

export type GalleryItem = {
  id: string
  src: string
  alt: string
  altEn?: string
  caption: string
  captionEn?: string
}

const defaultsEn = [
  {
    alt: 'First-person view, sword in hand, of a wooden bridge leading to a medieval village covered in mist',
    caption: 'Santiago del Molinillo in the mist, with the health, stamina, sanity and faith indicators.',
  },
  {
    alt: 'A villager dressed in dark clothes talks to the player in front of stone arches',
    caption: 'Conversation with Mendo during the quest “El descenso a la Ribera”.',
  },
  {
    alt: 'The game settings menu next to the portrait of a bearded man in a blue hood',
    caption: 'Pre-alpha settings menu.',
  },
  {
    alt: 'Stone tower of a rural church against the light, surrounded by trees',
    caption: 'The church tower against the light.',
  },
]

const defaults: Record<GalleryKey, GalleryItem[]> = {
  sigillum: gameScreenshots.map((s, i) => ({
    id: `base-${i}`,
    src: s.src,
    alt: s.alt,
    altEn: defaultsEn[i]?.alt,
    caption: s.caption,
    captionEn: defaultsEn[i]?.caption,
  })),
  'fray-sancho': [
    {
      id: 'base-sancho',
      src: '/images/sigillum/fray-sancho-ficha.webp',
      alt: 'Ficha de Fray Sancho de Benavides, el Inquisidor, en castellano e inglés',
      altEn: 'Character sheet of Friar Sancho de Benavides, the Inquisitor, in Spanish and English',
      caption: 'Ficha del personaje.',
      captionEn: 'Character sheet.',
    },
    {
      id: 'base-portada',
      src: '/images/sigillum/portada-cementerio.webp',
      alt: 'Fray Sancho abate a un muerto viviente en un cementerio bajo la luna llena',
      altEn: 'Friar Sancho cuts down an undead creature in a graveyard under a full moon',
      caption: 'Arte principal de SIGILLUM.',
      captionEn: 'SIGILLUM key art.',
    },
  ],
  antruejo: [
    {
      id: 'base-antruejo',
      src: '/images/sigillum/antruejo-ritual.webp',
      alt: 'Antruejo ritual: figura con máscara de cuernos, ojos rojos y vestimenta de lana',
      altEn: 'Ritual Antruejo: a figure with a horned mask, red eyes and woollen garments',
      caption: 'El Antruejo ritual.',
      captionEn: 'The ritual Antruejo.',
    },
  ],
}

export const isGalleryKey = (k: string): k is GalleryKey => (galleryKeys as readonly string[]).includes(k)

/** Galería guardada por el administrador; si no hay (o falla el almacenamiento), la de por defecto. */
export async function getGallery(key: GalleryKey): Promise<GalleryItem[]> {
  try {
    const raw = await get(`gallery:${key}`)
    if (raw) return JSON.parse(raw) as GalleryItem[]
  } catch {
    /* sin almacenamiento: se usa la de por defecto */
  }
  return defaults[key]
}

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const SRC = /^(\/(?!\/)[^\s]*|https:\/\/[^\s]+)$/

export function parseGallery(input: unknown): GalleryItem[] | null {
  if (!Array.isArray(input) || input.length > 40) return null
  const out: GalleryItem[] = []
  for (const raw of input) {
    if (!raw || typeof raw !== 'object') return null
    const r = raw as Record<string, unknown>
    const src = text(r.src, 500)
    if (!SRC.test(src)) return null
    out.push({
      id: text(r.id, 60) || crypto.randomUUID(),
      src,
      alt: text(r.alt, 300),
      altEn: text(r.altEn, 300) || undefined,
      caption: text(r.caption, 300),
      captionEn: text(r.captionEn, 300) || undefined,
    })
  }
  return out
}

export async function saveGallery(key: GalleryKey, items: GalleryItem[]) {
  await set(`gallery:${key}`, JSON.stringify(items))
}
