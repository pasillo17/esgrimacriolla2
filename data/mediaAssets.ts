export interface ResponsiveImageAsset {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

function makeResponsiveAsset(
  slug: string,
  width: number,
  height: number,
  widths: number[] = [480, 800, 1200]
): ResponsiveImageAsset {
  const maxWidth = widths[widths.length - 1];
  return {
    src: `/images/${slug}-${maxWidth}.webp`,
    srcSet: widths
      .map((w) => `/images/${slug}-${w}.webp ${Math.min(w, width)}w`)
      .filter((entry, idx, arr) => arr.indexOf(entry) === idx)
      .join(', '),
    width,
    height,
  };
}

export const MEDIA_ASSETS = {
  // Emblema oficial único (reutilizado en Hero, Header, Footer, Curso, Modal y Mapa)
  logo: {
    src: '/images/logo-390.webp',
    smallSrc: '/images/logo-160.webp',
    srcSet: '/images/logo-160.webp 160w, /images/logo-390.webp 390w, /images/logo-640.webp 640w',
    width: 390,
    height: 390,
  },

  // Fotos de acción / clases / Olimpiadas / Biblioteca
  visteoDuelo: makeResponsiveAsset('visteo-duelo', 1200, 801),
  arsenalGaucho: makeResponsiveAsset('arsenal-gaucho', 1054, 1054),
  momentoCultural: makeResponsiveAsset('momento-cultural', 1200, 676),
  acondicionamientoFisico: makeResponsiveAsset('acondicionamiento-fisico', 1200, 692),
  olimpiadasSantaColoma: makeResponsiveAsset('olimpiadas-santa-coloma', 1600, 1200, [480, 800, 1200, 1600]),

  // Poster video Sede Central (Home) y tarjeta Sede Central
  sedeCentralVideo: makeResponsiveAsset('sede-central-video', 1200, 675),

  // Fotos de sedes (alojadas en dominio propio)
  sedeLaPlata: makeResponsiveAsset('sede-la-plata', 1200, 800),
  sedeZonaSur: makeResponsiveAsset('sede-zona-sur', 1200, 800),
  sedeBelgrano: makeResponsiveAsset('sede-belgrano', 1200, 900),
  sedeCaballito: makeResponsiveAsset('sede-caballito', 1200, 489),
  sedeBariloche: makeResponsiveAsset('sede-bariloche', 1200, 809),

  // Curso De Cero a Visteador
  cursoShowcase: makeResponsiveAsset('curso-showcase', 1152, 2048),
  maestroJorgePrina: makeResponsiveAsset('maestro-jorge-prina', 864, 1184),

  // Esgrima Criolla Stream
  streamEquipo: makeResponsiveAsset('stream-equipo', 1200, 676),
  streamVid1: makeResponsiveAsset('stream-vid-1', 480, 270, [480, 800]),
  streamVid2: makeResponsiveAsset('stream-vid-2', 480, 270, [480, 800]),
  streamVid3: makeResponsiveAsset('stream-vid-3', 480, 270, [480, 800]),

  // Libros Digitales
  libroEsgrimaCriolla: makeResponsiveAsset('libro-esgrima-criolla', 800, 1130, [480, 800]),
  libroDuelosCriollos: makeResponsiveAsset('libro-duelos-criollos', 800, 1422, [480, 800]),
  libroBastonBonafont: makeResponsiveAsset('libro-baston-bonafont', 800, 1120, [480, 800]),

  // Tienda — Remeras Juan Moreira
  remeraAzul1: makeResponsiveAsset('remera-azul-1', 941, 1672),
  remeraAzul2: makeResponsiveAsset('remera-azul-2', 941, 1672),
  remeraAzul3: makeResponsiveAsset('remera-azul-3', 941, 1672),
  remeraRosa1: makeResponsiveAsset('remera-rosa-1', 941, 1672),
  remeraRosa2: makeResponsiveAsset('remera-rosa-2', 941, 1672),
} as const;
