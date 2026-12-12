export const ALTRA_CONTACT = {
  brandName: 'Altra Viajes',
  shortName: 'ALTRA',
  subtitle: 'TRAVEL EXPERTS',
  slogan: 'El mundo en tus manos',
  whatsappDisplay: '+54 9 362 401-7058',
  whatsappNumber: '5493624017058',
  email: 'altraviajes@gmail.com',
  instagramHandle: '@altra.viajes',
  instagramUrl: 'https://www.instagram.com/altra.viajes/',
  facebookName: 'Altra Viajes',
  facebookSearchUrl: 'https://www.facebook.com/search/top/?q=Altra%20Viajes',
  addressShort: 'Pellegrini 345, Resistencia, Chaco',
  addressFull: 'Pellegrini 345, Resistencia, Chaco, Argentina',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Pellegrini+345%2C+Resistencia%2C+Chaco%2C+Argentina',
} as const

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${ALTRA_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'quienes-somos', label: 'Quiénes somos', href: '#quienes-somos' },
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'destinos', label: 'Destinos', href: '#destinos' },
  { id: 'formas-de-pago', label: 'Pagos', href: '#formas-de-pago' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
] as const

export interface HeroSlide {
  id: string
  destination: string
  country: string
  travelStyle: 'En pareja' | 'En familia' | 'Con amigos' | 'Viajando solo'
  image: string
  alt: string
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'playa-pareja',
    destination: 'Playas del Caribe',
    country: 'Sol & Mar',
    travelStyle: 'En pareja',
    image: './images/carousel/01-playa-pareja.jpg',
    alt: 'Pareja tomando sol y brindando en reposeras de madera frente a un mar turquesa en playa de arena blanca',
  },
  {
    id: 'santorini-pareja',
    destination: 'Santorini',
    country: 'Grecia',
    travelStyle: 'En pareja',
    image: './images/carousel/02-santorini-pareja.jpg',
    alt: 'Pareja contemplando el atardecer sobre el mar Egeo desde una terraza de piedra en Santorini',
  },
  {
    id: 'paris-pareja',
    destination: 'París',
    country: 'Francia',
    travelStyle: 'En pareja',
    image: './images/carousel/03-paris-pareja.jpg',
    alt: 'Pareja desayunando en un balcón parisino con vista a los tejados y la Torre Eiffel',
  },
  {
    id: 'maldivas-pareja',
    destination: 'Islas Maldivas',
    country: 'Océano Índico',
    travelStyle: 'En pareja',
    image: './images/carousel/04-maldivas-pareja.jpg',
    alt: 'Pareja caminando de la mano por un muelle de madera sobre aguas cristalinas en Maldivas',
  },
  {
    id: 'capadocia-pareja',
    destination: 'Capadocia',
    country: 'Turquía',
    travelStyle: 'En pareja',
    image: './images/carousel/05-capadocia.jpg',
    alt: 'Globos aerostáticos elevándose al amanecer sobre los valles de Capadocia en Turquía',
  },
  {
    id: 'riviera-maya-familia',
    destination: 'Riviera Maya',
    country: 'México',
    travelStyle: 'En familia',
    image: './images/carousel/06-riviera-maya-familia.jpg',
    alt: 'Familia caminando descalza por la orilla de una playa caribeña rodeada de palmeras en Riviera Maya',
  },
  {
    id: 'patagonia-familia',
    destination: 'Bariloche & Patagonia',
    country: 'Argentina',
    travelStyle: 'En familia',
    image: './images/carousel/07-patagonia-familia.jpg',
    alt: 'Familia observando las montañas nevadas y el lago cristalino desde un muelle de madera en la Patagonia',
  },
  {
    id: 'roma-familia',
    destination: 'Roma',
    country: 'Italia',
    travelStyle: 'En familia',
    image: './images/carousel/08-roma-familia.jpg',
    alt: 'Familia paseando al atardecer por una plaza histórica de piedra travertino en Roma',
  },
  {
    id: 'amalfi-familia',
    destination: 'Costa Amalfitana',
    country: 'Italia',
    travelStyle: 'En familia',
    image: './images/carousel/09-amalfi.jpg',
    alt: 'Pueblo costero sobre los acantilados de la Costa Amalfitana frente al mar Mediterráneo',
  },
  {
    id: 'iguazu-familia',
    destination: 'Cataratas del Iguazú',
    country: 'Argentina',
    travelStyle: 'En familia',
    image: './images/carousel/10-iguazu.jpg',
    alt: 'Vista panorámica de los saltos de las Cataratas del Iguazú rodeados de selva misionera',
  },
  {
    id: 'buzios-amigos',
    destination: 'Búzios',
    country: 'Brasil',
    travelStyle: 'Con amigos',
    image: './images/carousel/11-buzios-amigos.jpg',
    alt: 'Grupo de amigos riendo a bordo de un velero de madera en una bahía esmeralda de Búzios',
  },
  {
    id: 'mallorca-amigos',
    destination: 'Mallorca',
    country: 'España',
    travelStyle: 'Con amigos',
    image: './images/carousel/12-mallorca-amigos.jpg',
    alt: 'Cuatro amigos compartiendo una tarde de sol junto a una cala turquesa en Mallorca',
  },
  {
    id: 'kioto-amigos',
    destination: 'Kioto',
    country: 'Japón',
    travelStyle: 'Con amigos',
    image: './images/carousel/13-kioto-amigos.jpg',
    alt: 'Amigos caminando al anochecer por una calle tradicional iluminada con faroles en Kioto',
  },
  {
    id: 'machu-picchu-amigos',
    destination: 'Machu Picchu',
    country: 'Perú',
    travelStyle: 'Con amigos',
    image: './images/carousel/14-machu-picchu.jpg',
    alt: 'Ciudadela de Machu Picchu y cumbres andinas verdes antes del amanecer en Perú',
  },
  {
    id: 'lisboa-amigos',
    destination: 'Lisboa',
    country: 'Portugal',
    travelStyle: 'Con amigos',
    image: './images/carousel/15-lisboa.jpg',
    alt: 'Tejados rojizos y vista dorada al atardecer sobre el río Tajo en Lisboa, Portugal',
  },
  {
    id: 'bali-solo',
    destination: 'Ubud, Bali',
    country: 'Indonesia',
    travelStyle: 'Viajando solo',
    image: './images/carousel/16-bali-solo.jpg',
    alt: 'Viajero solo recorriendo un sendero de piedra junto a terrazas de arroz verdes en Bali al amanecer',
  },
  {
    id: 'suiza-solo',
    destination: 'Alpes Suizos',
    country: 'Suiza',
    travelStyle: 'Viajando solo',
    image: './images/carousel/17-suiza-solo.jpg',
    alt: 'Viajero solo contemplando un lago glaciar y los picos nevados de los Alpes Suizos desde un mirador',
  },
  {
    id: 'nueva-york-solo',
    destination: 'Nueva York',
    country: 'Estados Unidos',
    travelStyle: 'Viajando solo',
    image: './images/carousel/18-nueva-york-solo.jpg',
    alt: 'Viajera sola mirando el skyline de Manhattan al atardecer desde una terraza ajardinada en Nueva York',
  },
  {
    id: 'islandia-solo',
    destination: 'Islandia',
    country: 'Círculo Dorado',
    travelStyle: 'Viajando solo',
    image: './images/carousel/19-islandia-solo.jpg',
    alt: 'Viajero solo frente a una cascada entre columnas de basalto negro y musgo verde en Islandia',
  },
  {
    id: 'sahara-solo',
    destination: 'Desierto del Sahara',
    country: 'Marruecos',
    travelStyle: 'Viajando solo',
    image: './images/carousel/20-sahara.jpg',
    alt: 'Dunas doradas esculpidas por el viento bajo la luz cálida del atardecer en el Sahara marroquí',
  },
] as const

export const ABOUT_PARAGRAPHS = [
  'Altra nace de la pasión por viajar y descubrir nuevos destinos.',
  'Después de recorrer gran parte del mundo, descubrimos cuánto nos gusta organizar viajes, buscar vuelos, encontrar alojamientos y diseñar itinerarios.',
  'Fue así como decidimos crear nuestra propia agencia de viajes, para compartir toda esta experiencia y ponerla al servicio de quienes quieran descubrir nuevos lugares.',
  'Somos apasionados por viajar y queremos organizar tu viaje como si fuera el nuestro, cuidando cada detalle y buscando siempre las mejores alternativas para que vivas una experiencia inolvidable.',
  'Asesoramos desde el conocimiento y la experiencia propia para ayudarte a planificar cada viaje de la mejor manera.',
] as const

export const BRAND_PILLARS = [
  'Confianza',
  'Transparencia',
  'Asesoría',
  'Adaptabilidad',
  'Personalización',
  'Servicio 360°',
] as const

export interface ServiceItem {
  id: string
  title: string
  description: string
  iconPath?: string
  lucideIcon?: 'shield' | 'file-check' | 'compass'
  whatsappPrompt: string
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'vuelos',
    title: 'Vuelos',
    description: 'Búsqueda y reserva de pasajes nacionales e internacionales.',
    iconPath: './brand/icon-avion.png',
    whatsappPrompt:
      'Hola Altra Viajes, quiero consultar por búsqueda y reserva de vuelos.',
  },
  {
    id: 'hoteles',
    title: 'Hoteles',
    description: 'Opciones de alojamiento en distintos destinos y categorías.',
    iconPath: './brand/icon-alojamiento.png',
    whatsappPrompt:
      'Hola Altra Viajes, quiero consultar por opciones de hoteles y alojamiento.',
  },
  {
    id: 'paquetes',
    title: 'Paquetes turísticos',
    description: 'Propuestas de viajes nacionales e internacionales.',
    iconPath: './brand/icon-palmera.png',
    whatsappPrompt:
      'Hola Altra Viajes, quiero consultar por paquetes turísticos disponibles.',
  },
  {
    id: 'traslados',
    title: 'Traslados',
    description:
      'Coordinación de traslados desde y hacia aeropuertos y otros puntos.',
    iconPath: './brand/icon-transporte.png',
    whatsappPrompt:
      'Hola Altra Viajes, quiero consultar por coordinación de traslados.',
  },
  {
    id: 'asistencia',
    title: 'Asistencia al viajero',
    description: 'Opciones de cobertura para viajar con tranquilidad.',
    lucideIcon: 'shield',
    whatsappPrompt:
      'Hola Altra Viajes, quiero consultar por asistencia al viajero para mi próximo viaje.',
  },
  {
    id: 'documentacion',
    title: 'Documentación',
    description:
      'Asesoramiento sobre requisitos y documentación necesaria para viajar.',
    lucideIcon: 'file-check',
    whatsappPrompt:
      'Hola Altra Viajes, necesito asesoramiento sobre documentación y requisitos de viaje.',
  },
  {
    id: 'itinerarios',
    title: 'Itinerarios personalizados',
    description:
      'Planificación de viajes adaptados a los intereses y necesidades de cada pasajero.',
    iconPath: './brand/icon-montana.png',
    whatsappPrompt:
      'Hola Altra Viajes, quiero diseñar un itinerario personalizado a medida.',
  },
] as const

export interface DestinationCollection {
  id: string
  region: string
  title: string
  summary: string
  image: string
  alt: string
  whatsappPrompt: string
}

export const DESTINATION_COLLECTIONS: readonly DestinationCollection[] = [
  {
    id: 'caribe',
    region: 'Sol & Mar',
    title: 'Caribe & Playas',
    summary:
      'Descanso frente al mar turquesa, resorts seleccionados y vuelos combinados a medida.',
    image: './images/dest-caribe.jpg',
    alt: 'Bahía caribeña de arena blanca, palmeras y agua cristalina',
    whatsappPrompt:
      'Hola Altra Viajes, me gustaría armar una propuesta de viaje al Caribe y playas.',
  },
  {
    id: 'brasil',
    region: 'Escapadas & Costa',
    title: 'Brasil Tropical',
    summary:
      'Posadas con encanto, playas serenas y conexiones prácticas desde Argentina.',
    image: './images/dest-brasil.jpg',
    alt: 'Costa tropical brasileña con morros verdes y playas doradas al atardecer',
    whatsappPrompt:
      'Hola Altra Viajes, quiero consultar opciones de viaje a Brasil.',
  },
  {
    id: 'patagonia',
    region: 'Argentina Aventura',
    title: 'Patagonia & Sur',
    summary:
      'Glaciares, lagos cristalinos y alojamientos curados para vivir el sur sin apuros.',
    image: './images/dest-patagonia.jpg',
    alt: 'Lago turquesa y cumbres nevadas en la Patagonia argentina al amanecer',
    whatsappPrompt:
      'Hola Altra Viajes, quiero consultar por un viaje a la Patagonia argentina.',
  },
  {
    id: 'europa',
    region: 'Cultura & Mediterráneo',
    title: 'Europa a Medida',
    summary:
      'Rutas pensadas paso a paso entre ciudades históricas, costa mediterránea y traslados.',
    image: './images/dest-europa.jpg',
    alt: 'Pueblo costero europeo de piedra clara sobre el mar Mediterráneo al atardecer',
    whatsappPrompt:
      'Hola Altra Viajes, me gustaría planificar un itinerario por Europa.',
  },
] as const

export const PLANNING_STEPS = [
  {
    step: '01',
    title: 'Nos contás tu idea',
    description:
      'Escribinos por WhatsApp o acercate a Pellegrini 345 con tus fechas tentativas, presupuesto y ganas de viajar.',
  },
  {
    step: '02',
    title: 'Buscamos alternativas reales',
    description:
      'Comparamos vuelos, categorías de alojamiento y conexiones cuidando cada tramo como si fuera nuestro viaje.',
  },
  {
    step: '03',
    title: 'Ajustamos cada detalle',
    description:
      'Sumamos traslados, asistencia al viajero y revisamos requisitos de documentación hasta dejar el plan listo.',
  },
  {
    step: '04',
    title: 'Viajás tranquilo',
    description:
      'Salís con tu itinerario ordenado y nuestro acompañamiento cercano antes, durante y después de volver.',
  },
] as const

export const PAYMENT_METHODS = [
  {
    title: 'Dólares en efectivo',
    detail: 'Operación presencial con total transparencia en nuestra oficina de Resistencia.',
  },
  {
    title: 'Pesos argentinos en efectivo',
    detail: 'Opción práctica en moneda local al momento de confirmar tu reserva.',
  },
  {
    title: 'Transferencia bancaria en pesos o dólares',
    detail: 'Coordinación ágil a distancia desde cualquier punto de la región o del país.',
  },
] as const
