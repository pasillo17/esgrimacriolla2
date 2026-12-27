export type SeoViewKey =
  | 'home'
  | 'sedes'
  | 'olimpiadas-gauchas'
  | 'curso-visteador'
  | 'stream'
  | 'novedades'
  | 'merch'
  | 'libro-digital';

export interface StaticRouteMeta {
  /** Clave de vista usada por App.tsx / seoService.ts (si corresponde) */
  viewKey?: SeoViewKey;
  /** Ruta pública canónica (sin barra final en rutas internas; "/" en inicio) */
  path: string;
  /** Título HTML (<title>, og:title, twitter:title) */
  title: string;
  /** Meta description, og:description y twitter:description */
  description: string;
  /** Nombre de archivo dentro de /public/og/ */
  ogImageFile: string;
  /** Descripción real de la foto usada en la placa social */
  ogImageAlt: string;
  /** Tipo Open Graph */
  ogType: 'website' | 'article';
}

export const SITE_ORIGIN = 'https://esgrimacriolla.com';
export const OG_SITE_NAME = 'Academia de Esgrima Criolla';
export const OG_LOCALE = 'es_AR';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = 'image/jpeg';

export const buildCanonicalUrl = (routePath: string): string => {
  if (!routePath || routePath === '/') {
    return `${SITE_ORIGIN}/`;
  }
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${SITE_ORIGIN}${normalized.replace(/\/+$/, '')}`;
};

export const buildOgImageUrl = (ogImageFile: string): string =>
  `${SITE_ORIGIN}/og/${ogImageFile.replace(/^\/+/, '')}`;

/**
 * Fuente única de verdad para metadatos Open Graph, Twitter Cards y canonicals.
 * Consumida tanto por el prerender de build (vite.config.ts) como por el SEO
 * dinámico en SPA (services/seoService.ts).
 */
export const PRERENDER_ROUTES: StaticRouteMeta[] = [
  {
    viewKey: 'home',
    path: '/',
    title: 'Academia de Esgrima Criolla | Buenas y Santas',
    description:
      'El arte marcial argentino. Facón y poncho. Empezá desde cero, presencial en 7 sedes de AMBA, La Plata y Bariloche, u online con el Maestro Jorge Prina.',
    ogImageFile: 'inicio.jpg',
    ogImageAlt:
      'Demostración de Esgrima Criolla con facón y vestimenta tradicional junto al logo oficial de la Academia Buenas y Santas',
    ogType: 'website',
  },
  {
    viewKey: 'sedes',
    path: '/sedes',
    title: 'Clases de Esgrima Criolla | Sedes y horarios',
    description:
      'Mapa interactivo, direcciones, horarios y reserva directa por WhatsApp en nuestras 7 sedes vigentes en AMBA, La Plata y Bariloche.',
    ogImageFile: 'sedes.jpg',
    ogImageAlt:
      'Práctica presencial de Esgrima Criolla con poncho y facón en las sedes de la Academia',
    ogType: 'website',
  },
  {
    viewKey: 'olimpiadas-gauchas',
    path: '/olimpiadas-gauchas',
    title: 'Olimpiadas Gauchas | Esgrima Criolla — Buenas y Santas',
    description:
      'Facón y poncho en la primera competencia oficial de Esgrima Criolla. Inscribite y representá a tu sede en las Olimpiadas Gauchas.',
    ogImageFile: 'olimpiadas-gauchas.jpg',
    ogImageAlt:
      'Foto grupal oficial de la Primera Edición de las Olimpiadas Gauchas en la Casa Histórica de Santa Coloma, Quilmes',
    ogType: 'website',
  },
  {
    viewKey: 'curso-visteador',
    path: '/de-cero-a-visteador',
    title: 'Curso online de Esgrima Criolla | De Cero a Visteador',
    description:
      'Curso online paso a paso con el Maestro Jorge Prina: facón, poncho y visteo criollo, a tu ritmo y desde cualquier lugar.',
    ogImageFile: 'curso.jpg',
    ogImageAlt:
      'Maestro Jorge Prina presentando el curso online De Cero a Visteador de Esgrima Criolla',
    ogType: 'website',
  },
  {
    viewKey: 'stream',
    path: '/esgrima-criolla-stream',
    title: 'Esgrima Criolla Stream | En vivo y cultura gaucha',
    description:
      'Entrená, mirá y participá en vivo con la Academia de Esgrima Criolla. Clases, charlas y cultura gaucha en streaming.',
    ogImageFile: 'stream.jpg',
    ogImageAlt:
      'Equipo de conductores de Esgrima Criolla Stream en el estudio de transmisión en vivo',
    ogType: 'website',
  },
  {
    viewKey: 'novedades',
    path: '/biblioteca',
    title: 'Biblioteca de Esgrima Criolla | Historia y armas gauchas',
    description:
      'Historia, técnica y cultura de la Esgrima Criolla: armas gauchas, facón, poncho, visteo y los maestros que forjaron el arte marcial argentino.',
    ogImageFile: 'biblioteca.jpg',
    ogImageAlt:
      'Práctica y archivo de historia, técnica y armas gauchas de la Academia de Esgrima Criolla',
    ogType: 'website',
  },
  {
    viewKey: 'merch',
    path: '/tienda',
    title: 'Tienda Oficial | Indumentaria de Esgrima Criolla',
    description:
      'Indumentaria y libros oficiales de Esgrima Criolla, con compra protegida por Mercado Libre.',
    ogImageFile: 'tienda.jpg',
    ogImageAlt:
      'Remera oficial Juan Moreira de la Academia de Esgrima Criolla, frente y dorso',
    ogType: 'website',
  },
  {
    viewKey: 'libro-digital',
    path: '/libros',
    title: 'Libros de Esgrima Criolla | Obras de Jorge Prina y Bastón Bonafont',
    description:
      'Conocé los libros oficiales del Maestro Jorge Prina (Esgrima Criolla y Duelos Criollos) y accedé a Bastón Bonafont desde nuestra comunidad en Skool.',
    ogImageFile: 'tienda.jpg',
    ogImageAlt:
      'Indumentaria y libros oficiales de la Academia de Esgrima Criolla',
    ogType: 'website',
  },
  {
    path: '/aprende-online',
    title: 'Curso online de Esgrima Criolla | De Cero a Visteador',
    description:
      'Curso online paso a paso con el Maestro Jorge Prina: facón, poncho y visteo criollo, a tu ritmo y desde cualquier lugar.',
    ogImageFile: 'curso.jpg',
    ogImageAlt:
      'Maestro Jorge Prina presentando el curso online De Cero a Visteador de Esgrima Criolla',
    ogType: 'website',
  },
];

export const ROUTE_META_BY_VIEW: Record<SeoViewKey, StaticRouteMeta> =
  PRERENDER_ROUTES.reduce((acc, route) => {
    if (route.viewKey) {
      acc[route.viewKey] = route;
    }
    return acc;
  }, {} as Record<SeoViewKey, StaticRouteMeta>);
