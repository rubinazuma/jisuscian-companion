import { get, set } from '@/lib/store'
import { astorgaShots, gameScreenshots } from '@/lib/site'

export const galleryKeys = ['sigillum', 'astorga', 'fray-sancho', 'antruejo'] as const
export type GalleryKey = (typeof galleryKeys)[number]
export const galleryLabels: Record<GalleryKey, string> = {
  sigillum: 'SIGILLUM · Capturas',
  astorga: 'SIGILLUM · Astorga 1:1',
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
    alt: 'First-person view: the player, sword in hand, faces a helmeted soldier among trees and wheat ears',
    caption: 'First-person combat in the fields of the riverbank.',
  },
  {
    alt: 'Forest with rays of light cutting through the mist over golden grass',
    caption: 'The forest at dawn, with volumetric light and mist.',
  },
  {
    alt: 'Stone house with a lit lantern in the mist, surrounded by trees and tall grass',
    caption: 'A lone house and its lantern in thick fog.',
  },
  {
    alt: 'Two deer grazing in a misty forest crossed by beams of light',
    caption: 'Forest wildlife: deer in the haze.',
  },
  {
    alt: 'Conversation with a bald craftsman, with a four-option dialogue menu in old Spanish',
    caption: 'Dialogue system with a saddler of Astorga (gameplay and graphics not final).',
  },
]

const astorgaEn = [
  {
    alt: 'Aerial view of a crenellated stone tower surrounded by red-tiled houses',
    caption: 'Aerial view of a tower of Astorga among the rooftops of the town.',
  },
  {
    alt: 'Wooden porch in front of an ashlar building with banners and an entrance stair',
    caption: 'Porch and ashlar building with the banners of the kingdom.',
  },
  {
    alt: 'Corner of a square with a wooden table and benches before an arched door and a city wall',
    caption: 'A corner of the square, with the wall in the background.',
  },
  {
    alt: 'Tiled roofs and stone houses of the city seen from above, with the wall in the mist',
    caption: 'The rooftops of the city, with the wall on the horizon.',
  },
  {
    alt: 'Cobbled street with a half-timbered house, an anvil and embers in front of a smithy',
    caption: 'Smithy street, with half-timbered houses.',
  },
  {
    alt: 'Thatched-roof house with barrels, wooden troughs and hides drying in the sun',
    caption: 'Thatched house with barrels and hides drying in the sun.',
  },
]

const defaults: Record<GalleryKey, GalleryItem[]> = {
  sigillum: gameScreenshots.map((s, i) => ({
    id: `shot-${i}`,
    src: s.src,
    alt: s.alt,
    altEn: defaultsEn[i]?.alt,
    caption: s.caption,
    captionEn: defaultsEn[i]?.caption,
  })),
  astorga: astorgaShots.map((x, i) => ({
    id: `astorga-${i}`,
    src: x.src,
    alt: x.alt,
    altEn: astorgaEn[i]?.alt,
    caption: x.caption,
    captionEn: astorgaEn[i]?.caption,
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
