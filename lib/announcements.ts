/** Avisos emergentes. `audience`: guest = sin sesión, member = con cuenta, all = ambos. */

export type Announcement = {
  id: string
  audience: 'guest' | 'member' | 'all'
  /** Ventana en la que se muestra (ISO). */
  from: string
  until: string
  title: string
  titleEn: string
  body: string
  bodyEn: string
  image?: string
  /** Muestra las tres fotos de perfil con colores. */
  avatars?: boolean
  cta: { label: string; labelEn: string; href?: string; external?: boolean; action?: 'register' }
}

export const announcements: Announcement[] = [
  {
    id: 'pack-senda-errante',
    audience: 'guest',
    from: '2026-12-08T00:00:00+01:00',
    until: '2028-12-08T23:59:59+01:00',
    title: 'Regístrate y consigue el Pack de Bienvenida',
    titleEn: 'Sign up and get the Welcome Pack',
    body: 'Crea tu cuenta gratuita (disponible hasta el 8 de diciembre de 2028) y se vincula automáticamente a tu perfil: caballo exclusivo con pelaje Snowcap y Espada del Errante con grabado exclusivo. Canjeable en el lanzamiento.',
    bodyEn:
      'Create your free account (available until 8 December 2028) and it is linked to your profile automatically: an exclusive Snowcap coat horse and the Wanderer’s Sword with custom engraving. Redeemable at launch.',
    image: '/images/rewards/welcome-pack.webp',
    cta: { label: 'Crear cuenta gratis', labelEn: 'Create free account', action: 'register' },
  },
  {
    id: 'novedad-avatares',
    audience: 'member',
    from: '2026-12-20T00:00:00+01:00',
    until: '2027-12-31T23:59:59+01:00',
    title: 'Novedad: personaliza tu perfil',
    titleEn: 'New: customise your profile',
    body: 'Ya puedes elegir entre 3 fotos de perfil (Fray Sancho, el arte oficial y Antruejo), ponerles el color de fondo que quieras y cambiar tu nombre de usuario hasta 2 veces. Lo encuentras en «Mi perfil».',
    bodyEn:
      'You can now pick one of 3 profile pictures (Friar Sancho, the official art and Antruejo), give it any background colour you like and change your username up to 2 times. Find it in “My profile”.',
    avatars: true,
    cta: { label: 'Editar mi perfil', labelEn: 'Edit my profile', href: '/perfil' },
  },
  {
    id: 'prensa-diario-de-leon',
    audience: 'all',
    from: '2026-12-20T00:00:00+01:00',
    until: '2027-01-20T23:59:59+01:00',
    title: '¡SIGILLUM, en el Diario de León!',
    titleEn: 'SIGILLUM is in Diario de León!',
    body: 'El periódico ha publicado un artículo sobre nuestro primer vídeo de juego: «Cuando la peste llegó al Órbigo, pero en 4K». Gracias por acompañarnos desde el principio.',
    bodyEn:
      'The newspaper has published an article about our first gameplay video: “Cuando la peste llegó al Órbigo, pero en 4K”. Thank you for being with us from the start.',
    cta: {
      label: 'Leer el artículo',
      labelEn: 'Read the article',
      href: 'https://www.diariodeleon.es/cultura/261218/2106395/peste-llego-orbigo-4k_amp.html',
      external: true,
    },
  },
]

export function activeFor(kind: 'guest' | 'member', now = Date.now()) {
  return announcements.filter(
    (a) => (a.audience === 'all' || a.audience === kind) && now >= Date.parse(a.from) && now <= Date.parse(a.until),
  )
}
