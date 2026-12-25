import { OFFICIAL_INSTAGRAM_URL, SEDES_LIST } from '../data/sedesData';
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_TYPE,
  OG_IMAGE_WIDTH,
  OG_LOCALE,
  OG_SITE_NAME,
  ROUTE_META_BY_VIEW,
  SITE_ORIGIN,
  type SeoViewKey,
  buildCanonicalUrl,
  buildOgImageUrl,
} from '../data/routeSeoData';

export type { SeoViewKey };
export { SITE_ORIGIN };

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DEFAULT_ORG_LOGO = `${SITE_ORIGIN}/logo.png`;

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Academia de Esgrima Criolla — Buenas y Santas',
  url: SITE_ORIGIN,
  logo: DEFAULT_ORG_LOGO,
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
    price: '72000',
    priceCurrency: 'ARS',
    availability: 'https://schema.org/InStock',
    url: `${SITE_ORIGIN}/de-cero-a-visteador`,
  },
};

const JSON_LD_BY_VIEW: Record<SeoViewKey, Record<string, unknown> | Array<Record<string, unknown>>> = {
  home: [ORGANIZATION_SCHEMA, HOME_FAQ_SCHEMA],
  sedes: [ORGANIZATION_SCHEMA, ...SEDES_JSON_LD],
  'olimpiadas-gauchas': [ORGANIZATION_SCHEMA],
  'curso-visteador': [ORGANIZATION_SCHEMA, COURSE_VISTEADOR_SCHEMA],
  stream: [ORGANIZATION_SCHEMA],
  novedades: [ORGANIZATION_SCHEMA],
  merch: [ORGANIZATION_SCHEMA],
  'libro-digital': [ORGANIZATION_SCHEMA],
};

const toRouteSeoMetadata = (view: SeoViewKey): RouteSeoMetadata => {
  const meta = ROUTE_META_BY_VIEW[view];
  return {
    title: meta.title,
    description: meta.description,
    canonicalPath: meta.path,
    ogImage: buildOgImageUrl(meta.ogImageFile),
    ogImageAlt: meta.ogImageAlt,
    ogType: meta.ogType,
    jsonLd: JSON_LD_BY_VIEW[view],
  };
};

export const ROUTE_SEO_CONFIG: Record<SeoViewKey, RouteSeoMetadata> = {
  home: toRouteSeoMetadata('home'),
  sedes: toRouteSeoMetadata('sedes'),
  'olimpiadas-gauchas': toRouteSeoMetadata('olimpiadas-gauchas'),
  'curso-visteador': toRouteSeoMetadata('curso-visteador'),
  stream: toRouteSeoMetadata('stream'),
  novedades: toRouteSeoMetadata('novedades'),
  merch: toRouteSeoMetadata('merch'),
  'libro-digital': toRouteSeoMetadata('libro-digital'),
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

  const canonicalUrl = buildCanonicalUrl(merged.canonicalPath);
  const ogImageUrl = merged.ogImage.startsWith(`${SITE_ORIGIN}/og/`)
    ? merged.ogImage
    : base.ogImage;
  const ogImageAlt = merged.ogImageAlt || base.ogImageAlt || merged.title;

  document.title = merged.title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', merged.description);
  upsertCanonical(canonicalUrl);

  upsertMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', OG_SITE_NAME);
  upsertMetaTag('meta[property="og:locale"]', 'property', 'og:locale', OG_LOCALE);
  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', merged.ogType || 'website');
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', merged.title);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', merged.description);
  upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
  upsertMetaTag('meta[property="og:image:width"]', 'property', 'og:image:width', String(OG_IMAGE_WIDTH));
  upsertMetaTag('meta[property="og:image:height"]', 'property', 'og:image:height', String(OG_IMAGE_HEIGHT));
  upsertMetaTag('meta[property="og:image:type"]', 'property', 'og:image:type', OG_IMAGE_TYPE);
  upsertMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt);

  upsertMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', merged.title);
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', merged.description);
  upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  upsertMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', ogImageAlt);

  upsertJsonLd(merged.jsonLd);
}
