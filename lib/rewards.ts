/** Recompensas de la cuenta. Se calculan a partir de la fecha de registro: no hay que guardarlas una a una. */

export type Reward = {
  id: string
  title: string
  titleEn: string
  subtitle: string
  subtitleEn: string
  description: string
  descriptionEn: string
  items: { es: string; en: string }[]
  image: string
  /** Fecha límite de registro (incluida) para obtenerla. */
  until: string
}

export const rewards: Reward[] = [
  {
    id: 'welcome-pack',
    title: 'Pack de Bienvenida: Senda del Errante',
    titleEn: 'Welcome Pack: Path of the Wanderer',
    subtitle: 'Recompensa gratuita por registro anticipado',
    subtitleEn: 'Free early registration reward',
    description: 'Vinculado a tu cuenta desde el día que te registraste y canjeable en el lanzamiento de SIGILLUM: Las Sombras de Dios.',
    descriptionEn: 'Linked to your account from the day you signed up and redeemable at the launch of SIGILLUM: Las Sombras de Dios.',
    items: [
      { es: 'Caballo exclusivo con pelaje Snowcap', en: 'Exclusive Snowcap coat horse' },
      { es: 'Espada del Errante con grabado exclusivo', en: 'Wanderer’s Sword with custom engraving' },
    ],
    image: '/images/rewards/welcome-pack.webp',
    until: '2028-12-08T23:59:59+01:00',
  },
]

/** Recompensas que corresponden a una cuenta creada en `createdAt`. */
export function rewardsFor(createdAt: string) {
  const t = Date.parse(createdAt)
  return rewards.filter((r) => Number.isFinite(t) && t <= Date.parse(r.until))
}
