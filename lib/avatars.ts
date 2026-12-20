/** Fotos de perfil disponibles y colores de fondo. Sin dependencias de servidor: se usa también en el navegador. */

export const avatars = [
  { id: 'sancho', src: '/images/avatars/sancho.webp', label: 'Fray Sancho', labelEn: 'Friar Sancho' },
  { id: 'arte', src: '/images/avatars/arte.webp', label: 'Fray Sancho · arte oficial', labelEn: 'Friar Sancho · official art' },
  { id: 'antruejo', src: '/images/avatars/antruejo.webp', label: 'Antruejo', labelEn: 'Antruejo' },
] as const

export type AvatarId = (typeof avatars)[number]['id']

export const avatarColors = [
  { hex: '#b91c1c', label: 'Rojo', labelEn: 'Red' },
  { hex: '#ea580c', label: 'Naranja', labelEn: 'Orange' },
  { hex: '#ca8a04', label: 'Dorado', labelEn: 'Gold' },
  { hex: '#15803d', label: 'Verde', labelEn: 'Green' },
  { hex: '#1d4ed8', label: 'Azul', labelEn: 'Blue' },
  { hex: '#6d28d9', label: 'Morado', labelEn: 'Purple' },
  { hex: '#be185d', label: 'Rosa', labelEn: 'Pink' },
  { hex: '#44403c', label: 'Piedra', labelEn: 'Stone' },
  { hex: '#0a0a0a', label: 'Negro', labelEn: 'Black' },
] as const

export const DEFAULT_AVATAR_COLOR = '#44403c'
export const MAX_NAME_CHANGES = 2

export const isAvatarId = (v: unknown): v is AvatarId => avatars.some((a) => a.id === v)
export const isHexColor = (v: unknown): v is string => typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v)
