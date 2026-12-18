import { OFFICIAL_INSTAGRAM_URL, SEDES_LIST } from '../data/sedesData';

export type SeoViewKey =
  | 'home'
  | 'sedes'
  | 'academia-online'
  | 'curso-visteador'
  | 'stream'
  | 'novedades'
  | 'merch'
  | 'libro-digital';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export const SITE_ORIGIN = 'https://esgrimacriolla.com';

const DEFAULT_OG_IMAGE = 'https://esgrimacriolla.com/logo.png';

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Academia de Esgrima Criolla — Buenas y Santas',
  url: SITE_ORIGIN,
  logo: DEFAULT_OG_IMAGE,
  description:
    'Academia dedicada a la enseñanza, investigación y difusión de la Esgrima Criolla Argentina con facón, poncho y bastón. Dirigida por el Maestro Jorge Prina.',
  sameAs: [
    OFFICIAL_INSTAGRAM_URL,
    'https://www.youtube.com/c/esgrimacriolla',
    'https://www.tiktok.com/@esgrimacriolla',
    'https://www.facebook.com/esgrimacriolla',
  ],
};

const HOME_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Necesito experiencia previa en artes marciales o buen estado físico para empezar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. El método de Buenas y Santas está diseñado para iniciarse desde cero, sin importar edad ni condición física actual.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Tengo que comprar facón, poncho o equipo para entrenar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No tenés que comprar nada. En todas las clases la academia te entrega poncho y cuchillos de entrenamiento sin filo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Es peligroso el entrenamiento? ¿Cómo se cuida la integridad física?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Jamás se entrena con armas de filo real durante las prácticas formativas. Se utilizan simuladores seguros, progresión técnica controlada y supervisión docente.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué pasa si vivo lejos de las sedes presenciales o en otra provincia o país?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Podés formarte desde cualquier lugar del mundo con el curso De Cero a Visteador, Clases Personalizadas por Zoom, el Curso de Monitor y el Curso de Cultura Gaucha avalado por la UNCA.',
      },
    },
  ],
};

const SEDES_JSON_LD = SEDES_LIST.map((sede) => ({
  '@context': 'https://schema.org',
  '@type': 'SportsActivityLocation',
  name: `Academia de Esgrima Criolla — ${sede.name} (${sede.city})`,
  description: `Clases presenciales de Esgrima Criolla en ${sede.city}. ${sede.address}. Horarios: ${sede.schedule}. Dictada por ${sede.instructor}.`,
  url: `${SITE_ORIGIN}/sedes`,
  image: sede.image,
  address: {
    '@type': 'PostalAddress',
    streetAddress: sede.address,
    addressLocality: sede.city,
    addressCountry: 'AR',
  },
  ...(sede.coordsVerified && sede.coords
    ? {
        geo: {
          '@type': 'GeoCoordinates',
          latitude: sede.coords.lat,
          longitude: sede.coords.lng,
        },
      }
    : {}),
  parentOrganization: {
    '@type': 'Organization',
    name: 'Academia de Esgrima Criolla — Buenas y Santas',
  },
}));

const COURSE_VISTEADOR_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'De Cero a Visteador — Curso Online de Esgrima Criolla',
  description:
    'Curso online en video dividido en 7 niveles progresivos para aprender el manejo real del facón y el poncho desde casa con el Maestro Jorge Prina.',
  provider: {
    '@type': 'EducationalOrganization',
    name: 'Academia de Esgrima Criolla — Buenas y Santas',
    url: SITE_ORIGIN,
  },
  instructor: {
    '@type': 'Person',
    name: 'Jorge Emilio Prina',
  },
  inLanguage: 'es-AR',
  offers: {
    '@type': 'Offer',
    price: '69900',
    priceCurrency: 'ARS',
    availability: 'https://schema.org/InStock',
    url: `${SITE_ORIGIN}/de-cero-a-visteador`,
  },
};

const ONLINE_COURSES_SCHEMA = [
  COURSE_VISTEADOR_SCHEMA,
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Clases Personalizadas Online de Esgrima Criolla (Zoom)',
    description:
      'Clases individuales en vivo por Zoom con seguimiento evolutivo, corrección por video y bibliografía digital.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Academia de Esgrima Criolla — Buenas y Santas',
      url: SITE_ORIGIN,
    },
    inLanguage: 'es-AR',
  },
];

export const ROUTE_SEO_CONFIG: Record<SeoViewKey, RouteSeoMetadata> = {
  home: {
    title: 'Academia de Esgrima Criolla | Buenas y Santas — Arte Marcial Argentino',
    description:
      'El arte marcial argentino. Facón y poncho. Empezá desde cero en nuestras 7 sedes presenciales en AMBA, La Plata y Bariloche, o de manera online con el Maestro Jorge Prina.',
    canonicalPath: '/',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, HOME_FAQ_SCHEMA],
  },
  sedes: {
    title: 'Clases de Esgrima Criolla | Sedes y horarios',
    description:
      'Encontrá nuestras 7 sedes presenciales en Congreso (CABA), La Plata, Lanús, Belgrano, Caballito y Bariloche. Mapa interactivo, horarios y reserva de primera clase.',
    canonicalPath: '/sedes',
    ogImage: 'https://i.ytimg.com/vi/p_MVjDzK4v8/maxresdefault.jpg',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, ...SEDES_JSON_LD],
  },
  'academia-online': {
    title: 'Aprendé Esgrima Criolla online | Curso y clases por Zoom',
    description:
      'Formate en Esgrima Criolla desde cualquier país: curso grabado De Cero a Visteador, clases personalizadas por Zoom, Curso de Monitor y Cultura Gaucha (UNCA).',
    canonicalPath: '/aprende-online',
    ogImage: 'https://i.ytimg.com/vi/p_MVjDzK4v8/maxresdefault.jpg',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, ...ONLINE_COURSES_SCHEMA],
  },
  'curso-visteador': {
    title: 'Curso online de Esgrima Criolla | De Cero a Visteador',
    description:
      'Aprendé a manejar el facón y el poncho desde tu casa con el Maestro Jorge Prina. 7 niveles progresivos en video, acceso de por vida y libro digital incluido.',
    canonicalPath: '/de-cero-a-visteador',
    ogImage: 'https://i.imgur.com/pTL2uLq.png',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, COURSE_VISTEADOR_SCHEMA],
  },
  stream: {
    title: 'Esgrima Criolla Stream | Transmisión en vivo y cultura gaucha',
    description:
      'Charlas en vivo sobre esgrima criolla, historia del combate gaucho, técnica tradicional y cultura de nuestra tierra junto al equipo de Buenas y Santas.',
    canonicalPath: '/esgrima-criolla-stream',
    ogImage: `${SITE_ORIGIN}/assets/aistudio/20260926_200638_64d6755e.jpg`,
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA],
  },
  novedades: {
    title: 'Biblioteca de Esgrima Criolla | Historia, armas gauchas y visteo',
    description:
      'Archivo histórico y cultural con los artículos del Maestro Jorge Prina sobre facón, poncho, visteo, duelos criollos y tradición rioplatense.',
    canonicalPath: '/biblioteca',
    ogImage: 'https://i.imgur.com/s65N47d.jpeg',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA],
  },
  merch: {
    title: 'Tienda Oficial | Indumentaria de Esgrima Criolla',
    description:
      'Remeras oficiales Juan Moreira en algodón peinado premium con envío a todo el país y Compra Protegida por Mercado Libre.',
    canonicalPath: '/tienda',
    ogImage: 'https://i.imgur.com/02WkVzL.jpeg',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA],
  },
  'libro-digital': {
    title: 'Libros de Esgrima Criolla | Obras de Jorge Prina y Bastón Bonafont gratis',
    description:
      'Descargá gratis Bastón Bonafont en PDF y conocé los libros oficiales del Maestro Jorge Prina: Esgrima Criolla y Duelos Criollos.',
    canonicalPath: '/libros',
    ogImage:
      'https://raw.githubusercontent.com/pasillo17/galeriaPasillo/main/Esgrima%20criolla%20-%20interior%20FINAL%20(1).pdf.png',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA],
  },
};

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data?: Record<string, unknown> | Array<Record<string, unknown>>) {
  const existing = document.getElementById('dynamic-route-jsonld');
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'dynamic-route-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyRouteSeo(
  view: SeoViewKey,
  override?: Partial<RouteSeoMetadata>
) {
  if (typeof document === 'undefined') return;
  const base = ROUTE_SEO_CONFIG[view];
  const merged: RouteSeoMetadata = {
    ...base,
    ...override,
  };

  const canonicalUrl = `${SITE_ORIGIN}${merged.canonicalPath === '/' ? '/' : merged.canonicalPath}`;

  document.title = merged.title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', merged.description);
  upsertCanonical(canonicalUrl);

  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', merged.ogType || 'website');
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', merged.title);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', merged.description);
  upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', merged.ogImage);

  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', merged.title);
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', merged.description);
  upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', merged.ogImage);

  upsertJsonLd(merged.jsonLd);
}
