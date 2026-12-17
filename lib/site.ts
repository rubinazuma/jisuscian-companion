export const navLinks = [
  { label: 'Inicio', en: 'Home', href: '/' },
  { label: 'SIGILLUM', en: 'SIGILLUM', href: '/sigillum' },
  { label: 'Personajes', en: 'Characters', href: '/personajes' },
  { label: 'Noticias', en: 'News', href: '/noticias' },
  { label: 'Profesionales', en: 'Professionals', href: '/profesionales' },
  { label: 'Contacto', en: 'Contact', href: '/contacto' },
] as const

export const links = {
  youtube: 'https://www.youtube.com/@JisuscianGamesES',
  teaser: 'https://www.youtube.com/watch?v=nCghax5aI8E',
  x: 'https://x.com/jisusciangames',
  tiktok: 'https://www.tiktok.com/@jisuscian.games',
  instagram: 'https://www.instagram.com/jisusciangames/',
  reddit: 'https://www.reddit.com/user/OddLibrarian4204',
  itch: 'https://jisuciangames.itch.io/sigillumsombrasdedios',
  devlog: 'https://jisuciangames.itch.io/sigillumsombrasdedios/devlog',
  kofi: 'https://ko-fi.com/jisusciangames',
  email: 'jisusciangames7@gmail.com',
} as const

export const explainerVideo = {
  videoId: 'yFU3R7Zt5u4',
  url: 'https://www.youtube.com/watch?v=yFU3R7Zt5u4',
  title: 'SIGILLUM: Las Sombras de Dios — Vídeo explicativo',
  published: '2026-12-15',
} as const

export const teaser = {
  videoId: 'nCghax5aI8E',
  title: 'SIGILLUM: Las Sombras de Dios — Teaser',
  poster: '/images/sigillum/teaser-thumb.jpg',
} as const

export const studioFacts = [
  { term: 'Equipo', detail: '1 desarrollador y 1 colaborador' },
  { term: 'Sede', detail: 'Bilbao, Bizkaia' },
  { term: 'Motor', detail: 'Unreal Engine 5' },
  { term: 'En desarrollo', detail: 'SIGILLUM: Las Sombras de Dios' },
] as const

export const studioPrinciples = [
  {
    title: 'Ambición',
    text: 'Apuntamos alto. Preferimos un proyecto exigente que nos haga crecer a uno cómodo que no diga nada.',
  },
  {
    title: 'Pasión',
    text: 'Antes que desarrolladores somos jugadores. Hacemos los juegos a los que nos gustaría jugar.',
  },
  {
    title: 'Independencia',
    text: 'Sin grandes estructuras: decisiones rápidas, trato directo y libertad creativa total.',
  },
] as const

export const gameGenres = ['Survival horror', 'RPG', 'Histórico'] as const

export const gameFacts = [
  { term: 'Género', detail: 'Survival horror · RPG · Histórico' },
  { term: 'Ambientación', detail: 'León, 1348 — la Peste Negra' },
  { term: 'Territorio', detail: 'Ribera del Órbigo (León)' },
  { term: 'Protagonista', detail: 'Fray Sancho' },
  { term: 'Perspectiva', detail: 'Primera persona' },
  { term: 'Modo', detail: 'Un jugador' },
  { term: 'Motor', detail: 'Unreal Engine 5' },
  { term: 'Estado', detail: 'En desarrollo (pre-alfa)' },
] as const

export const gameScreenshots = [
  {
    src: '/images/sigillum/aldea-niebla.jpg',
    width: 1179,
    height: 664,
    alt: 'Vista en primera persona, espada en mano, de un puente de madera que lleva a una aldea medieval cubierta de niebla',
    caption:
      'Santiago del Molinillo entre la niebla, con los indicadores de salud, aguante, cordura y fe.',
  },
  {
    src: '/images/sigillum/dialogo-mendo.jpg',
    width: 1800,
    height: 971,
    alt: 'Un aldeano vestido de oscuro habla con el jugador frente a unos arcos de piedra',
    caption: 'Conversación con Mendo durante la misión «El descenso a la Ribera».',
  },
  {
    src: '/images/sigillum/fray-sancho.jpg',
    width: 874,
    height: 459,
    alt: 'Menú de ajustes del juego junto al retrato de un hombre con barba y capucha azul',
    caption: 'Menú de ajustes de la pre-alfa.',
  },
  {
    src: '/images/sigillum/iglesia.jpg',
    width: 936,
    height: 546,
    alt: 'Torre de piedra de una iglesia rural a contraluz, rodeada de árboles',
    caption: 'La torre de la iglesia a contraluz.',
  },
] as const

/**
 * Datos del titular (obligatorios por la LSSI para una web profesional).
 * Rellena los que correspondan; los vacíos no se muestran en el Aviso legal.
 */
export const legal: { holder: string; taxId: string; address: string } = {
  holder: '', // Nombre completo o razón social
  taxId: '', // NIF / CIF
  address: '', // Domicilio
}

/* ---------- Versiones en inglés ---------- */
export const studioFactsEn = [
  { term: 'Team', detail: '1 developer and 1 collaborator' },
  { term: 'Base', detail: 'Bilbao, Biscay' },
  { term: 'Engine', detail: 'Unreal Engine 5' },
  { term: 'In development', detail: 'SIGILLUM: Las Sombras de Dios' },
] as const

export const studioPrinciplesEn = [
  {
    title: 'Ambition',
    text: 'We aim high. We would rather take on a demanding project that makes us grow than a comfortable one that says nothing.',
  },
  {
    title: 'Passion',
    text: 'We are players before we are developers. We make the games we would like to play.',
  },
  {
    title: 'Independence',
    text: 'No big structures: quick decisions, direct contact and total creative freedom.',
  },
] as const

export const gameGenresEn = ['Survival horror', 'RPG', 'Historical'] as const

export const gameFactsEn = [
  { term: 'Genre', detail: 'Survival horror · RPG · Historical' },
  { term: 'Setting', detail: 'León, 1348 — the Black Death' },
  { term: 'Territory', detail: 'Órbigo riverbank (León, Spain)' },
  { term: 'Protagonist', detail: 'Friar Sancho' },
  { term: 'Perspective', detail: 'First person' },
  { term: 'Mode', detail: 'Single player' },
  { term: 'Engine', detail: 'Unreal Engine 5' },
  { term: 'Status', detail: 'In development (pre-alpha)' },
] as const
