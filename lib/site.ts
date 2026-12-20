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

/** Menciones en prensa. */
export const press = [
  {
    outlet: 'Diario de León',
    url: 'https://www.diariodeleon.es/cultura/261218/2106395/peste-llego-orbigo-4k_amp.html',
    title: 'Cuando la peste llegó al Órbigo, pero en 4K',
    author: 'María M. Peña',
    date: '2026-12-18',
    section: 'Cultura · Videojuegos',
    summary:
      'El periódico recoge el primer vídeo de juego de SIGILLUM: Las Sombras de Dios y explica cómo se vive en primera persona la llegada de la Peste Negra al valle del Órbigo en 1348.',
    summaryEn:
      'The newspaper covers the first gameplay video of SIGILLUM: Las Sombras de Dios and explains how the arrival of the Black Death in the Órbigo valley in 1348 is experienced in first person.',
  },
] as const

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
    src: '/images/sigillum/combate.webp',
    alt: 'Vista en primera persona: el jugador, con espada en mano, se enfrenta a un soldado con casco entre árboles y espigas',
    caption: 'Combate en primera persona en los campos de la ribera.',
  },
  {
    src: '/images/sigillum/bosque-rayos.webp',
    alt: 'Bosque con rayos de luz que atraviesan la niebla sobre hierbas doradas',
    caption: 'El bosque al amanecer, con luz volumétrica y niebla.',
  },
  {
    src: '/images/sigillum/casa-niebla.webp',
    alt: 'Casa de piedra con un farol encendido entre la niebla, rodeada de árboles y hierba alta',
    caption: 'Una casa aislada y su farol en plena niebla.',
  },
  {
    src: '/images/sigillum/ciervos-bosque.webp',
    alt: 'Dos ciervos pastando en un bosque neblinoso atravesado por haces de luz',
    caption: 'Fauna del bosque: ciervos entre la bruma.',
  },
  {
    src: '/images/sigillum/dialogo-taller.webp',
    alt: 'Conversación con un artesano calvo, con un menú de cuatro opciones de diálogo en castellano antiguo',
    caption: 'Sistema de diálogo con un talabartero de Astorga (gameplay y gráficos no definitivos).',
  },
] as const

export const astorgaShots = [
  {
    src: '/images/sigillum/astorga-torre-aerea.webp',
    alt: 'Vista aérea de una torre almenada de piedra rodeada de casas con tejados de teja roja',
    caption: 'Vista aérea de una torre de Astorga entre los tejados del casco urbano.',
  },
  {
    src: '/images/sigillum/astorga-soportal.webp',
    alt: 'Soportal de madera ante un edificio de sillería con estandartes y una escalera de entrada',
    caption: 'Soportal y edificio de sillería con los estandartes del reino.',
  },
  {
    src: '/images/sigillum/astorga-plaza.webp',
    alt: 'Rincón de una plaza con mesa y bancos de madera ante una puerta en arco y una muralla',
    caption: 'Una esquina de la plaza, con la muralla al fondo.',
  },
  {
    src: '/images/sigillum/astorga-tejados.webp',
    alt: 'Tejados de teja y casas de piedra de la ciudad vistos desde lo alto, con la muralla en la niebla',
    caption: 'Los tejados de la ciudad, con la muralla en el horizonte.',
  },
  {
    src: '/images/sigillum/astorga-herreria.webp',
    alt: 'Calle empedrada con una casa de entramado de madera, un yunque y brasas ante una herrería',
    caption: 'Calle de la herrería, con casas de entramado.',
  },
  {
    src: '/images/sigillum/astorga-casa-paja.webp',
    alt: 'Casa con tejado de paja, barriles, cubas de madera y pieles puestas a secar',
    caption: 'Casa de techumbre de paja con barriles y pieles al sol.',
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
