import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Feather,
  History,
  Mail,
  MessageCircle,
  Monitor,
  Share2,
  Smartphone,
  Swords,
  Users,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import SiteFooter from './SiteFooter';
import { HeaderView } from './Header';
import { COURSE_CONFIG } from './CursoVisteador';
import { MEDIA_ASSETS, ResponsiveImageAsset } from '../data/mediaAssets';

interface LibroDigitalProps {
  onBack: () => void;
  onOpenVisteador: () => void;
  onNavigate: (view: HeaderView) => void;
}

/**
 * ============================================================================
 * CONFIGURACIÓN CENTRAL DEL CATÁLOGO DE 3 LIBROS (Fácil de editar)
 * ============================================================================
 * - Bastón Bonafont se descarga exclusivamente dentro de la comunidad de Skool
 *   configurada en `bastonBonafont.skoolUrl`.
 * - Para activar el cobro online de Duelos Criollos: pegá el precio en
 *   `duelosCriollos.priceArs` (ej: '$11.712') y tu link en `duelosCriollos.paymentUrl`.
 */
export const BOOKS_CONFIG = {
  bastonBonafont: {
    id: 'baston-bonafont',
    title: 'Bastón Bonafont',
    subtitle: 'El método histórico argentino de defensa con bastón en la calle',
    author: 'Arturo Bonafont',
    edition: 'Exclusivo en Comunidad de Skool · Difusión Histórica',
    skoolUrl: 'https://www.skool.com/curso-de-cero-a-visteador-5902/about',
    editions: {
      mobile: {
        id: 'mobile' as const,
        label: 'Edición Celular',
        shortDetail: '177 págs. · Formato vertical para teléfono',
      },
      desktop: {
        id: 'desktop' as const,
        label: 'Edición PC / Impresión',
        shortDetail: '105 págs. · Formato clásico A4',
      },
    },
    coverAsset: MEDIA_ASSETS.libroBastonBonafont,
    coverUrl: MEDIA_ASSETS.libroBastonBonafont.src,
    coverFallback: MEDIA_ASSETS.libroBastonBonafont.src,
  },
  esgrimaCriolla: {
    id: 'esgrima-criolla',
    title: 'Esgrima Criolla, Armas Gauchas y otras yerbas...',
    author: 'Maestro Jorge Emilio Prina',
    publisher: 'Ediciones Hespérides',
    pages: '118 páginas · Ilustrado por Matías Haag',
    isbn: '978-987-1844-47-0',
    priceArs: COURSE_CONFIG.precioLibroArs,
    paymentUrl: COURSE_CONFIG.linkLibroDigital,
    coverAsset: MEDIA_ASSETS.libroEsgrimaCriolla,
    coverPrimary: MEDIA_ASSETS.libroEsgrimaCriolla.src,
    coverFallback: MEDIA_ASSETS.libroEsgrimaCriolla.src,
    whatsappUrl:
      'https://api.whatsapp.com/send?phone=5492216246179&text=' +
      encodeURIComponent(
        '¡Buenas y Santas! Tengo una consulta sobre el Libro Digital «Esgrima Criolla, Armas Gauchas y otras yerbas...».'
      ),
  },
  duelosCriollos: {
    id: 'duelos-criollos',
    title: 'Duelos Criollos',
    subtitle: 'Crónicas, relatos y códigos de honor del combate criollo',
    author: 'Maestro Jorge Emilio Prina',
    publisher: 'Ediciones Hespérides',
    isbn: '978-987-1844-90-6',
    priceArs: '$9.127',
    paymentUrl: 'https://mpago.la/2CwobZd',
    coverAsset: MEDIA_ASSETS.libroDuelosCriollos,
    coverUrl: MEDIA_ASSETS.libroDuelosCriollos.src,
    coverFallback: MEDIA_ASSETS.libroDuelosCriollos.src,
    whatsappUrl:
      'https://api.whatsapp.com/send?phone=5492216246179&text=' +
      encodeURIComponent(
        '¡Buenas y Santas! Tengo una consulta sobre el Libro Digital «Duelos Criollos».'
      ),
  },
};

export function preloadBookCovers(): void {
  // Las tapas ahora son WebP locales con srcset y carga diferida real (sin precarga forzada).
}


const ESGRIMA_TOPICS = [
  {
    number: '01',
    icon: History,
    title: 'Orígenes e historia viva',
    description:
      'Raíces documentadas de la esgrima criolla, sus referentes, crónicas olvidadas y la evolución del arte desde el siglo XIX hasta hoy.',
  },
  {
    number: '02',
    icon: Swords,
    title: 'Armas gauchas y cuchillería',
    description:
      'Análisis del facón, daga y caronero, el poncho como defensa, boleadoras, chuza, rebenque, armas originarias y de avancarga.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Técnica, guardias y códigos',
    description:
      'Principios reales del duelo criollo con facón y poncho, desplazamientos, fundamentos del visteo y entrenamiento actual.',
  },
  {
    number: '04',
    icon: Feather,
    title: 'Ilustraciones y fotografías',
    description:
      'Ilustrado por el artista plástico Matías Haag y enriquecido con fotografías históricas y registros de duelos comentados.',
  },
];

const DUELOS_HIGHLIGHTS = [
  'Relatos documentados y leyendas de lances criollos desde la época colonial hasta el arrabal porteño.',
  'Los códigos tácitos del honor, el lenguaje del cuchillo, la pulpería y el duelo a primera sangre o a muerte.',
  'Narrativa histórica y costumbrista escrita desde la investigación directa del Maestro Jorge Prina.',
];

const BASTON_HIGHLIGHTS = [
  'Obra histórica de Arturo Bonafont, creada en el Buenos Aires de principios del siglo XX como método de defensa urbana.',
  'Empuñadura invertida, desplazamientos cortos y respuestas veloces en espacios abiertos o cerrados.',
  'Disponible para descargar en nuestra comunidad de Skool (Edición Celular y Edición PC / Impresión).',
];

interface BookCoverFrameProps {
  asset: ResponsiveImageAsset;
  alt: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2?: string;
  author: string;
  containerClassName: string;
  imgClassName?: string;
  priority?: boolean;
}

const BookCoverFrame: React.FC<BookCoverFrameProps> = ({
  asset,
  alt,
  eyebrow,
  titleLine1,
  titleLine2,
  author,
  containerClassName,
  imgClassName = 'w-full h-full object-cover',
  priority = false,
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [asset.src]);

  return (
    <div className={`relative aspect-[3/4.2] w-full rounded-sm overflow-hidden ${containerClassName}`}>
      {/* Tapa editorial de respaldo mientras carga */}
      <div
        aria-hidden={isLoaded}
        className={`absolute inset-0 p-5 flex flex-col justify-between transition-opacity duration-500 ease-out pointer-events-none ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-3 border border-[#E2B665]/30 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-[#E2B665]/12 pointer-events-none"
        />

        {!hasFailed && (
          <div
            aria-hidden="true"
            className="absolute inset-y-0 -left-1/2 w-1/2 book-cover-shimmer pointer-events-none"
          />
        )}

        <div className="relative z-10 text-center pt-3">
          <p className="text-[10px] font-display font-bold uppercase tracking-[0.24em] text-[#E2B665]/90">
            {eyebrow}
          </p>
          <div className="mt-2 mx-auto w-12 h-[1px] bg-[#E2B665]/45" />
        </div>

        <div className="relative z-10 text-center px-1">
          <BookOpen className="w-6 h-6 text-[#E2B665]/80 mx-auto mb-3" />
          <p className="font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#FFFFFF] leading-[0.96]">
            {titleLine1}
            {titleLine2 && <span className="block text-[#F2CA7E] mt-1">{titleLine2}</span>}
          </p>
        </div>

        <div className="relative z-10 text-center pb-2">
          <p className="text-[11px] font-criolloSerif italic text-[#D9C4A0]">{author}</p>
        </div>
      </div>

      {!hasFailed && (
        <img
          ref={imgRef}
          src={asset.src}
          srcSet={asset.srcSet}
          sizes="(max-width: 640px) 78vw, 310px"
          width={asset.width}
          height={asset.height}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasFailed(true)}
          className={`${imgClassName} transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};

const LibroDigital: React.FC<LibroDigitalProps> = ({ onBack, onOpenVisteador, onNavigate }) => {
  const [shareCopied, setShareCopied] = useState(false);

  const handleSharePage = async () => {
    if (typeof window === 'undefined') return;
    const shareUrl = window.location.href;
    const shareText =
      'Conocé los libros de Esgrima Criolla del Maestro Jorge Prina y descargá «Bastón Bonafont» en nuestra comunidad de Skool:';

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Libros de Esgrima Criolla y «Bastón Bonafont» en Skool',
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2600);
    } catch {
      setShareCopied(false);
    }
  };

  const duelosHasDirectPayment = Boolean(BOOKS_CONFIG.duelosCriollos.paymentUrl.trim());
  const duelosActionUrl = duelosHasDirectPayment
    ? BOOKS_CONFIG.duelosCriollos.paymentUrl.trim()
    : BOOKS_CONFIG.duelosCriollos.whatsappUrl;

  return (
    <div className="min-h-screen bg-void text-stone-200 selection:bg-gold selection:text-void paper-texture pt-20 md:pt-28 overflow-x-hidden relative z-20 book-view-enter flex flex-col">
      <div className="fixed inset-0 pointer-events-none z-50 vignette-overlay opacity-60 hidden md:block" />
      <div className="fixed inset-0 pointer-events-none z-40 bg-grain opacity-5 mix-blend-overlay" />

      <main className="relative z-20">
        {/* ============================================================
            BARRA SUPERIOR: VOLVER + COMPARTIR REGALO
           ============================================================ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] px-1 group inline-flex items-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-wide text-stone-400 hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0 group-hover:-translate-x-0.5 transition-transform" />
              <span>Volver al Inicio</span>
            </button>

            <button
              type="button"
              onClick={handleSharePage}
              className="min-h-[40px] px-4 py-2 border border-gold/35 hover:border-gold hover:bg-gold/10 text-stone-200 hover:text-gold font-display text-xs sm:text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              {shareCopied ? (
                <>
                  <Check className="w-4 h-4 text-gold shrink-0" />
                  <span>¡Enlace copiado!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-gold shrink-0" />
                  <span>Compartir catálogo</span>
                </>
              )}
            </button>
          </div>

          {/* ============================================================
              1. OBRAS DEL MAESTRO JORGE EMILIO PRINA (PRIMERO)
             ============================================================ */}
          <div className="max-w-3xl mb-10 md:mb-12">
            <p className="text-xs sm:text-sm font-display font-semibold uppercase tracking-[0.16em] text-gold mb-2">
              Biblioteca Editorial · Ediciones Hespérides
            </p>
            <h1
              className="font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,62px)] leading-[0.95] text-stone-100"
              style={{ textWrap: 'balance' }}
            >
              Obras del Maestro{' '}
              <span className="font-criolloSerif italic font-semibold normal-case text-gold block sm:inline">
                Jorge Emilio Prina
              </span>
            </h1>
            <p className="mt-4 font-sans text-stone-300 text-base sm:text-lg leading-relaxed">
              Pensados con especial cariño para todas aquellas personas que sienten la inquietud de conocer nuestra disciplina, sus armas y sus crónicas históricas, pero que por la distancia o los tiempos del día a día hoy no pueden acercarse a una sede presencial.
            </p>
          </div>

          {/* LIBRO PAGO 1: ESGRIMA CRIOLLA, ARMAS GAUCHAS Y OTRAS YERBAS... */}
          <article className="bg-card-depth border border-gold/30 rounded-lg p-6 sm:p-8 lg:p-10 shadow-2xl mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Tapa real */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-full max-w-[290px] bg-void/70 border border-gold/30 rounded-md p-3 shadow-xl">
                  <BookCoverFrame
                    asset={BOOKS_CONFIG.esgrimaCriolla.coverAsset}
                    alt="Tapa del libro Esgrima Criolla, Armas Gauchas y otras yerbas... de Jorge Prina"
                    eyebrow={BOOKS_CONFIG.esgrimaCriolla.publisher}
                    titleLine1="Esgrima Criolla"
                    titleLine2="Armas Gauchas"
                    author="Maestro Jorge Prina"
                    containerClassName="bg-gradient-to-b from-[#2A1D13] via-[#1C130C] to-[#120C08] border border-gold/25"
                    priority
                  />
                  <div className="mt-3 pt-2.5 border-t border-gold/15 flex flex-wrap items-center justify-between gap-1 text-[11px] font-display text-stone-400">
                    <span>{BOOKS_CONFIG.esgrimaCriolla.publisher}</span>
                    <span aria-hidden="true" className="text-gold/50">·</span>
                    <span>118 págs.</span>
                    <span aria-hidden="true" className="text-gold/50">·</span>
                    <span>Ilustrado</span>
                  </div>
                </div>
              </div>

              {/* Detalle + Compra directa */}
              <div className="lg:col-span-8">
                <p className="text-xs font-display font-semibold uppercase tracking-[0.16em] text-gold mb-2">
                  01 · Libro Digital Oficial · Obra de Referencia
                </p>
                <h2 className="font-criolloDisplay font-bold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[0.98] text-stone-100">
                  Esgrima Criolla, Armas Gauchas{' '}
                  <span className="font-criolloSerif italic font-semibold normal-case text-gold">
                    y otras yerbas...
                  </span>
                </h2>

                <p className="mt-4 font-sans text-sm sm:text-base text-stone-200 leading-relaxed">
                  Escrito desde más de dos décadas de investigación y práctica real del Maestro Jorge Prina, este libro digital te abre las puertas al universo del facón, el poncho, las armas gauchas y los códigos criollos para que puedas leerlo y estudiarlo a tu ritmo desde cualquier dispositivo.
                </p>

                {/* 4 ejes clave */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {ESGRIMA_TOPICS.map((topic) => {
                    const Icon = topic.icon;
                    return (
                      <div
                        key={topic.number}
                        className="p-3.5 rounded-md bg-void/45 border border-gold/15"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="w-4 h-4 text-gold shrink-0" />
                          <h3 className="font-display text-sm font-bold text-stone-100">
                            {topic.title}
                          </h3>
                        </div>
                        <p className="font-sans text-xs text-stone-300 leading-relaxed">
                          {topic.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Precio y CTAs */}
                <div className="mt-6 pt-5 border-t border-gold/20 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <div>
                    <p className="text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-gold">
                      Edición Digital Completa · ISBN {BOOKS_CONFIG.esgrimaCriolla.isbn}
                    </p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-criolloDisplay text-4xl sm:text-5xl font-bold text-stone-100 leading-none tabular-nums">
                        {BOOKS_CONFIG.esgrimaCriolla.priceArs}
                      </span>
                      <span className="text-xs sm:text-sm font-display font-bold text-stone-400">
                        ARS · Pago único
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <a
                      href={BOOKS_CONFIG.esgrimaCriolla.paymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group shine-effect min-h-[50px] px-6 py-3 bg-gold hover:bg-stone-100 text-void font-display text-sm font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2 shadow-[0_10px_26px_rgba(212,170,106,0.26)] transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>Comprar libro digital</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    <a
                      href={BOOKS_CONFIG.esgrimaCriolla.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[50px] px-4 py-3 border border-gold/40 hover:border-gold hover:bg-gold/10 text-stone-200 hover:text-gold font-display text-xs sm:text-sm font-bold tracking-wide rounded-md inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-gold shrink-0" />
                      <span>Consultar</span>
                    </a>
                  </div>
                </div>

                <p className="mt-4 flex items-start gap-2 rounded-md bg-void/45 border border-gold/20 px-3.5 py-2.5 text-xs sm:text-sm font-sans text-stone-300 leading-relaxed">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-stone-100 font-semibold">Entrega inmediata por correo electrónico:</strong> una vez acreditado el pago, recibirás el libro digital en tu casilla en menos de 5 minutos.
                  </span>
                </p>
              </div>
            </div>
          </article>

          {/* LIBRO PAGO 2: DUELOS CRIOLLOS */}
          <RevealOnScroll delay={80}>
            <article className="bg-card-depth border border-gold/30 rounded-lg p-6 sm:p-8 lg:p-10 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Portada de Duelos Criollos */}
                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-full max-w-[290px] bg-void/70 border border-gold/30 rounded-md p-3 shadow-xl">
                    <BookCoverFrame
                      asset={BOOKS_CONFIG.duelosCriollos.coverAsset}
                      alt="Tapa del libro Duelos Criollos de Jorge Prina"
                      eyebrow={BOOKS_CONFIG.duelosCriollos.publisher}
                      titleLine1="Duelos"
                      titleLine2="Criollos"
                      author="Maestro Jorge Prina"
                      containerClassName="bg-gradient-to-b from-[#2A1312] via-[#1B0D0C] to-[#100807] border border-[#E2B665]/30"
                      imgClassName="w-full h-full object-cover object-center scale-[1.06]"
                    />

                    <div className="mt-3 pt-2.5 border-t border-gold/15 flex items-center justify-between text-[11px] font-display text-stone-400">
                      <span>{BOOKS_CONFIG.duelosCriollos.publisher}</span>
                      <span>ISBN {BOOKS_CONFIG.duelosCriollos.isbn}</span>
                    </div>
                  </div>
                </div>

                {/* Descripción + Botón de compra */}
                <div className="lg:col-span-8">
                  <p className="text-xs font-display font-semibold uppercase tracking-[0.16em] text-gold mb-2">
                    02 · Libro Digital · Narrativa Histórica y Tradición
                  </p>
                  <h2 className="font-criolloDisplay font-bold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[0.98] text-stone-100">
                    Duelos{' '}
                    <span className="font-criolloSerif italic font-semibold normal-case text-gold">
                      Criollos
                    </span>
                  </h2>

                  <p className="mt-4 font-sans text-sm sm:text-base text-stone-200 leading-relaxed">
                    Una obra atrapante en formato digital donde el Maestro Jorge Prina reúne historias reales, relatos de campaña y crónicas de arrabal sobre los duelos criollos en nuestra tierra. Un viaje literario e histórico por los códigos de honor, el coraje y las costumbres que forjaron la identidad rioplatense.
                  </p>

                  <ul className="mt-5 space-y-2.5 font-sans text-sm text-stone-200">
                    {DUELOS_HIGHLIGHTS.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-gold shrink-0 mt-1" strokeWidth={2.5} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-gold/20 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                    <div>
                      <p className="text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-gold">
                        Edición Digital Completa · ISBN {BOOKS_CONFIG.duelosCriollos.isbn}
                      </p>
                      {BOOKS_CONFIG.duelosCriollos.priceArs ? (
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="font-criolloDisplay text-4xl sm:text-5xl font-bold text-stone-100 leading-none tabular-nums">
                            {BOOKS_CONFIG.duelosCriollos.priceArs}
                          </span>
                          <span className="text-xs sm:text-sm font-display font-bold text-stone-400">
                            ARS · Pago único
                          </span>
                        </div>
                      ) : (
                        <p className="mt-1.5 text-sm font-sans text-stone-300 flex items-center gap-2">
                          <Smartphone className="w-4 h-4 text-gold shrink-0" />
                          <span>Disponible por pedido directo con la Academia</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                      <a
                        href={duelosActionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group shine-effect min-h-[50px] px-6 py-3 bg-gold hover:bg-stone-100 text-void font-display text-sm font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2 shadow-[0_10px_26px_rgba(212,170,106,0.26)] transition-colors whitespace-nowrap"
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span>
                          {duelosHasDirectPayment
                            ? 'Comprar libro digital'
                            : 'Adquirir libro digital'}
                        </span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>

                      {duelosHasDirectPayment && (
                        <a
                          href={BOOKS_CONFIG.duelosCriollos.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[50px] px-4 py-3 border border-gold/40 hover:border-gold hover:bg-gold/10 text-stone-200 hover:text-gold font-display text-xs sm:text-sm font-bold tracking-wide rounded-md inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4 text-gold shrink-0" />
                          <span>Consultar</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 flex items-start gap-2 rounded-md bg-void/45 border border-gold/20 px-3.5 py-2.5 text-xs sm:text-sm font-sans text-stone-300 leading-relaxed">
                    <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-stone-100 font-semibold">Entrega inmediata por correo electrónico:</strong> una vez acreditado el pago, recibirás el libro digital en tu casilla en menos de 5 minutos.
                    </span>
                  </p>
                </div>
              </div>
            </article>
          </RevealOnScroll>
        </section>

        {/* ============================================================
            2. CONTENIDO EXTRA INDEPENDIENTE: «BASTÓN BONAFONT» (ARTURO BONAFONT)
               Claramente separado de las obras del Maestro Jorge Prina
           ============================================================ */}
        <section className="mt-16 md:mt-24 pt-16 md:pt-20 border-t border-gold/20 bg-card-depth/35 pb-4">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="max-w-3xl mb-8 md:mb-10">
                <div className="guardapampa-divider w-40 opacity-40 mb-5" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-display font-semibold uppercase tracking-[0.16em] text-gold mb-2">
                  Contenido Extra · Comunidad de Skool
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Un clásico aparte para{' '}
                  <span className="text-gold">preservar y difundir</span>
                </h2>
                <p className="mt-2.5 font-sans text-stone-300 text-sm sm:text-base leading-relaxed">
                  Además de las obras del Maestro Jorge Prina, compartimos este material histórico de <span className="text-stone-100 font-semibold">Arturo Bonafont</span> dentro de nuestra comunidad de Skool.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll>
              <div className="relative rounded-lg overflow-hidden border border-[#E2B665]/45 bg-gradient-to-br from-[#14100C] via-[#1B140E] to-[#0E0B08] shadow-[0_28px_72px_rgba(0,0,0,0.65)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#8D6935] via-[#F2CA7E] to-[#8D6935]"
                />
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(226,182,101,0.14)_0%,transparent_70%)] pointer-events-none"
                />

                <div className="relative z-10 p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Tapa editorial de Bastón Bonafont */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-full max-w-[300px] sm:max-w-[330px]">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-4 rounded-xl bg-[radial-gradient(circle_at_center,rgba(226,182,101,0.22)_0%,transparent_68%)] blur-2xl pointer-events-none"
                      />
                      <div className="relative rounded-md p-3 bg-[#0D0A07] border border-[#E2B665]/40 shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                        <BookCoverFrame
                          asset={BOOKS_CONFIG.bastonBonafont.coverAsset}
                          alt="Tapa del libro Bastón Bonafont de Arturo Bonafont"
                          eyebrow="Buenos Aires · Siglo XX"
                          titleLine1="Bastón"
                          titleLine2="Bonafont"
                          author="Arturo Bonafont"
                          containerClassName="bg-gradient-to-b from-[#1E1710] via-[#140F0A] to-[#0B0806] border border-[#E2B665]/30"
                        />

                        <div className="mt-3 pt-2.5 border-t border-[#E2B665]/20 flex items-center justify-between text-[11px] font-display text-[#C7B494]">
                          <span className="inline-flex items-center gap-1.5 text-[#F2CA7E] font-bold">
                            <Users className="w-3.5 h-3.5 shrink-0" />
                            <span>En Comunidad Skool</span>
                          </span>
                          <span>Autor: Arturo Bonafont</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Acceso a través de la comunidad de Skool */}
                  <div className="lg:col-span-7">
                    <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-[#F2CA7E] mb-3">
                      <Users className="w-4 h-4 shrink-0" />
                      <span>Contenido Extra · Comunidad de Skool</span>
                    </p>

                    <h2
                      className="font-criolloDisplay font-bold uppercase text-[clamp(32px,7vw,54px)] leading-[0.95] text-[#FFFFFF]"
                      style={{ textWrap: 'balance' }}
                    >
                      Conseguí el libro de{' '}
                      <span className="font-criolloSerif italic font-semibold normal-case text-[#F2CA7E]">
                        Bastón Bonafont
                      </span>
                    </h2>

                    <div className="mt-4 space-y-3 font-sans text-sm sm:text-base text-[#DED6CA] leading-relaxed max-w-2xl">
                      <p>
                        El <strong className="text-[#FFFFFF] font-semibold">Bastón Bonafont</strong> es una joya casi olvidada de nuestra historia marcial argentina. Lo compartimos dentro de nuestra comunidad con un propósito claro: <span className="text-[#F2CA7E] font-medium">que este sistema único nunca vuelva a perderse y llegue a quienes realmente quieren estudiarlo y mantenerlo vivo.</span>
                      </p>
                      <p className="text-[#CFC6B8] text-sm">
                        No está en descarga libre en esta web: si querés leerlo y bajarlo en PDF, entrá a nuestra comunidad en Skool y descargalo directamente desde ahí.
                      </p>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs sm:text-sm font-sans text-[#CFC6B8]">
                      {BASTON_HIGHLIGHTS.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#F2CA7E] shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Acceso exclusivo dentro de la comunidad de Skool */}
                    <div className="mt-7 rounded-md bg-[#0E0B08]/90 border border-[#E2B665]/35 p-5 sm:p-6 shadow-xl">
                      <div className="space-y-4">
                        <div>
                          <p className="font-display text-base sm:text-lg font-bold text-[#FFFFFF]">
                            Descargalo dentro de nuestra comunidad en Skool
                          </p>
                          <p className="text-xs sm:text-sm font-sans text-[#CFC6B8] mt-1">
                            Sumate a la comunidad de la Academia en Skool para acceder a la descarga completa del libro en ambos formatos.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="rounded-md p-3.5 bg-[#16110C] border border-[#E2B665]/25">
                            <div className="flex items-center gap-2">
                              <Smartphone className="w-4 h-4 text-[#F2CA7E] shrink-0" />
                              <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
                                {BOOKS_CONFIG.bastonBonafont.editions.mobile.label}
                              </h3>
                            </div>
                            <p className="text-xs font-sans text-[#B8AFA3] mt-1">
                              {BOOKS_CONFIG.bastonBonafont.editions.mobile.shortDetail}
                            </p>
                          </div>

                          <div className="rounded-md p-3.5 bg-[#16110C] border border-[#E2B665]/25">
                            <div className="flex items-center gap-2">
                              <Monitor className="w-4 h-4 text-[#F2CA7E] shrink-0" />
                              <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
                                {BOOKS_CONFIG.bastonBonafont.editions.desktop.label}
                              </h3>
                            </div>
                            <p className="text-xs font-sans text-[#B8AFA3] mt-1">
                              {BOOKS_CONFIG.bastonBonafont.editions.desktop.shortDetail}
                            </p>
                          </div>
                        </div>

                        <a
                          href={BOOKS_CONFIG.bastonBonafont.skoolUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group shine-effect w-full min-h-[50px] px-5 py-3 bg-gradient-to-r from-[#CFA052] via-[#F2CA7E] to-[#CFA052] hover:brightness-105 text-[#110D09] font-display text-xs sm:text-sm font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(226,182,101,0.24)] transition-all text-center"
                        >
                          <Users className="w-4 h-4 shrink-0" />
                          <span>Ir a la comunidad en Skool para descargarlo</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ============================================================
            3. PUENTE AL CURSO ONLINE «DE CERO A VISTEADOR»
           ============================================================ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 pb-16 md:pb-24">
          <RevealOnScroll>
            <div className="rounded-lg bg-gradient-to-r from-[#140E0A] via-[#1C140E] to-[#0D0A08] border border-[#E2B665]/45 p-6 sm:p-8 lg:p-10 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-display font-bold uppercase tracking-[0.16em] text-[#F0C778] mb-2">
                  ¿Querés también entrenar en video desde tu casa?
                </p>
                <h2 className="font-criolloDisplay text-3xl sm:text-4xl font-bold uppercase text-[#FFFFFF] leading-none">
                  Curso Online{' '}
                  <span className="font-criolloSerif italic font-semibold normal-case text-[#E8C582]">
                    De Cero a Visteador
                  </span>
                </h2>
                <p className="font-sans text-sm sm:text-base text-[#DED6CA] leading-relaxed mt-3">
                  Aprendé facón y poncho paso a paso en 7 niveles progresivos con el Maestro Jorge Prina. En EL PLAN, además de las 4 clases mensuales 1 a 1, el libro digital de Esgrima Criolla viene incluido.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenVisteador}
                className="shrink-0 min-h-[52px] px-6 py-3.5 border border-[#E2B665]/70 hover:bg-[#E2B665] text-[#F5D69B] hover:text-[#090B0E] font-display text-sm font-bold tracking-wide rounded-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Ver el curso online</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};

export default LibroDigital;
