import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Feather,
  Gift,
  History,
  Lock,
  Mail,
  MessageCircle,
  Share2,
  ShieldCheck,
  Smartphone,
  Swords,
  User,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import { COURSE_CONFIG } from './CursoVisteador';
import BookLeadsAdminModal from './BookLeadsAdminModal';
import { submitBookLead, validateLeadInput } from '../services/bookLeadsService';

interface LibroDigitalProps {
  onBack: () => void;
  onOpenVisteador: () => void;
}

/**
 * ============================================================================
 * CONFIGURACIÓN CENTRAL DEL CATÁLOGO DE 3 LIBROS (Fácil de editar)
 * ============================================================================
 * - Para cargar el PDF definitivo de Bastón Bonafont: pegá el link directo
 *   (Google Drive, Dropbox o archivo en /public/libros/baston-bonafont.pdf)
 *   en `bastonBonafont.downloadUrl`.
 * - Para activar el cobro online de Duelos Criollos: pegá el precio en
 *   `duelosCriollos.priceArs` (ej: '$11.712') y tu link en `duelosCriollos.paymentUrl`.
 */
export const BOOKS_CONFIG = {
  bastonBonafont: {
    id: 'baston-bonafont',
    title: 'Bastón Bonafont',
    subtitle: 'El método histórico argentino de defensa con bastón en la calle',
    author: 'Arturo Bonafont · Rescate histórico del Maestro Jorge Prina',
    edition: 'Edición Digital de Regalo · Academia de Esgrima Criolla',
    downloadUrl: '',
    coverUrl: '',
    whatsappFallbackBase: 'https://api.whatsapp.com/send?phone=5492216246179&text=',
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
    coverPrimary:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLIuFvWJ_-MEktmxSmR31ULZO4I9T_XdSSrxzv5YzWB0LX-seeboSdYA2KTo5ruIgfFB4TXnxNnExYaJoxBc5rq9SUFIAO6sdR2_RUgBGFgdqWougcoSVtKYf3kTi9Lrd2rpTgs_S_kayf/s1600/Esgrima+criolla+-+tapa+SOLnnnA3.png',
    coverFallback:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgE1lwcpKkJcesVQaJBvXoqEBkgqkVK0Y6wwCAyUzG70YswPnztqpUHLR1OgiebQid1sE4-uHri_hC_izMK9VQpAL5q6k3j80WwjT9WXHQnqWfyx1_hVEj6Re-huquwCwohDBQIQWYw8q7V/s1600/Tapa+en+perspectiva+I.jpg',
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
    priceArs: '',
    paymentUrl: '',
    coverUrl: '',
    whatsappUrl:
      'https://api.whatsapp.com/send?phone=5492216246179&text=' +
      encodeURIComponent(
        '¡Buenas y Santas! Quiero adquirir el libro «Duelos Criollos» del Maestro Jorge Prina. ¿Me pasás el precio y el link de pago?'
      ),
  },
};

const UNLOCK_STORAGE_KEY = 'aec_baston_bonafont_unlocked_v1';

interface UnlockedReader {
  name: string;
  email: string;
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
  'Creado en el Buenos Aires de principios del siglo XX por Arturo Bonafont como defensa urbana.',
  'Empuñadura invertida, desplazamientos cortos y respuestas veloces en espacios abiertos o cerrados.',
  'Rescatado del olvido por el Maestro Jorge Prina a través del linaje del bastonero Ismael Bizarri.',
];

function readUnlockedReader(): UnlockedReader | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(UNLOCK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UnlockedReader>;
    if (typeof parsed.name === 'string' && typeof parsed.email === 'string') {
      return { name: parsed.name, email: parsed.email };
    }
  } catch {
    return null;
  }
  return null;
}

const LibroDigital: React.FC<LibroDigitalProps> = ({ onBack, onOpenVisteador }) => {
  const [esgrimaCoverSrc, setEsgrimaCoverSrc] = useState(BOOKS_CONFIG.esgrimaCriolla.coverPrimary);
  const [esgrimaCoverFailed, setEsgrimaCoverFailed] = useState(false);

  const [readerName, setReaderName] = useState('');
  const [readerEmail, setReaderEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [unlockedReader, setUnlockedReader] = useState<UnlockedReader | null>(() =>
    readUnlockedReader()
  );

  const [shareCopied, setShareCopied] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      'Libros de Esgrima Criolla · Descargá Gratis «Bastón Bonafont» | Academia Buenas y Santas';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const handleEsgrimaCoverError = () => {
    if (esgrimaCoverSrc === BOOKS_CONFIG.esgrimaCriolla.coverPrimary) {
      setEsgrimaCoverSrc(BOOKS_CONFIG.esgrimaCriolla.coverFallback);
    } else {
      setEsgrimaCoverFailed(true);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const validationError = validateLeadInput(readerName, readerEmail);
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      const saved = await submitBookLead({
        name: readerName,
        email: readerEmail,
        source: 'catalogo-libros',
      });
      const reader: UnlockedReader = { name: saved.name, email: saved.email };
      setUnlockedReader(reader);
      try {
        window.localStorage.setItem(UNLOCK_STORAGE_KEY, JSON.stringify(reader));
      } catch {
        // Ignore storage quota issues
      }
    } catch (err) {
      console.error(err);
      setFormError(
        'No pudimos registrar tu correo en este momento. Verificá tu conexión e intentá nuevamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSharePage = async () => {
    if (typeof window === 'undefined') return;
    const shareUrl = window.location.href;
    const shareText =
      'Descargá gratis el libro de Bastón Bonafont y conocé los libros de Esgrima Criolla del Maestro Jorge Prina:';

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Libro Gratis «Bastón Bonafont» · Catálogo de Esgrima Criolla',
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

  const bastonDownloadUrl = BOOKS_CONFIG.bastonBonafont.downloadUrl.trim();
  const bastonWhatsappUrl =
    BOOKS_CONFIG.bastonBonafont.whatsappFallbackBase +
    encodeURIComponent(
      unlockedReader
        ? `¡Buenas y Santas! Soy ${unlockedReader.name} (${unlockedReader.email}). Ya me registré en la web para recibir el libro gratuito de Bastón Bonafont.`
        : '¡Buenas y Santas! Me registré en la web para recibir el libro gratuito de Bastón Bonafont.'
    );

  const duelosHasDirectPayment = Boolean(BOOKS_CONFIG.duelosCriollos.paymentUrl.trim());
  const duelosActionUrl = duelosHasDirectPayment
    ? BOOKS_CONFIG.duelosCriollos.paymentUrl.trim()
    : BOOKS_CONFIG.duelosCriollos.whatsappUrl;

  return (
    <div className="min-h-screen bg-void text-stone-200 selection:bg-gold selection:text-void paper-texture pt-20 md:pt-28 pb-20 overflow-x-hidden relative z-20">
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
                  <span>Compartir libro gratis</span>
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
                  <div className="relative aspect-[3/4.2] w-full rounded-sm overflow-hidden bg-[#150F0A] border border-gold/20 flex items-center justify-center">
                    {!esgrimaCoverFailed ? (
                      <img
                        src={esgrimaCoverSrc}
                        alt="Tapa del libro Esgrima Criolla, Armas Gauchas y otras yerbas... de Jorge Prina"
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={handleEsgrimaCoverError}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#2A1D13] via-[#1C130C] to-[#120C08]">
                        <BookOpen className="w-9 h-9 text-gold mb-3" />
                        <p className="font-criolloDisplay text-xl uppercase text-[#FFFFFF] leading-tight">
                          Esgrima Criolla, Armas Gauchas y otras yerbas...
                        </p>
                        <p className="font-criolloSerif italic text-sm text-[#E2B665] mt-2">
                          Maestro Jorge Prina
                        </p>
                      </div>
                    )}
                  </div>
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
                    <div className="relative aspect-[3/4.2] w-full rounded-sm overflow-hidden bg-gradient-to-b from-[#2A1312] via-[#1B0D0C] to-[#100807] border border-[#E2B665]/30">
                      {BOOKS_CONFIG.duelosCriollos.coverUrl ? (
                        <img
                          src={BOOKS_CONFIG.duelosCriollos.coverUrl}
                          alt="Tapa del libro Duelos Criollos de Jorge Prina"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full p-6 flex flex-col justify-between relative">
                          <div
                            aria-hidden="true"
                            className="absolute inset-3 border border-[#E2B665]/35 pointer-events-none"
                          />
                          <div className="relative z-10 text-center pt-3">
                            <p className="text-[10px] font-display font-bold uppercase tracking-[0.24em] text-[#E2B665]">
                              Ediciones Hespérides
                            </p>
                            <div className="mt-2 mx-auto w-12 h-[1px] bg-[#E2B665]/50" />
                          </div>

                          <div className="relative z-10 text-center px-1">
                            <Swords className="w-7 h-7 text-[#E2B665] mx-auto mb-3 opacity-85" />
                            <h3 className="font-criolloDisplay text-4xl font-bold uppercase tracking-wide text-[#FFFFFF] leading-[0.94]">
                              Duelos
                              <span className="block text-[#F2CA7E] mt-1">Criollos</span>
                            </h3>
                            <p className="mt-3 text-xs font-criolloSerif italic text-[#D9CEC0]">
                              Crónicas, leyendas y lances de honor
                            </p>
                          </div>

                          <div className="relative z-10 text-center pb-2">
                            <p className="text-[11px] font-display font-semibold uppercase tracking-[0.16em] text-[#E2B665]">
                              Jorge Prina
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-gold/15 flex items-center justify-between text-[11px] font-display text-stone-400">
                      <span>{BOOKS_CONFIG.duelosCriollos.publisher}</span>
                      <span>ISBN {BOOKS_CONFIG.duelosCriollos.isbn}</span>
                    </div>
                  </div>
                </div>

                {/* Descripción + Botón de compra */}
                <div className="lg:col-span-8">
                  <p className="text-xs font-display font-semibold uppercase tracking-[0.16em] text-gold mb-2">
                    02 · Narrativa Histórica y Tradición · Obra Paga
                  </p>
                  <h2 className="font-criolloDisplay font-bold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[0.98] text-stone-100">
                    Duelos{' '}
                    <span className="font-criolloSerif italic font-semibold normal-case text-gold">
                      Criollos
                    </span>
                  </h2>

                  <p className="mt-4 font-sans text-sm sm:text-base text-stone-200 leading-relaxed">
                    Una obra atrapante donde el Maestro Jorge Prina reúne historias reales, relatos de campaña y crónicas de arrabal sobre los duelos criollos en nuestra tierra. Un viaje literario e histórico por los códigos de honor, el coraje y las costumbres que forjaron la identidad rioplatense.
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
                        Edición Oficial · {BOOKS_CONFIG.duelosCriollos.publisher}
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
                            ? 'Comprar Duelos Criollos'
                            : 'Adquirir Duelos Criollos'}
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
                </div>
              </div>
            </article>
          </RevealOnScroll>
        </section>

        {/* ============================================================
            2. REGALO DE DIFUSIÓN CULTURAL: «BASTÓN BONAFONT» (GRATIS)
               Superficie oscura explícita para máximo contraste en modo claro y oscuro
           ============================================================ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24">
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
                      <div className="relative aspect-[3/4.2] w-full rounded-sm overflow-hidden bg-gradient-to-b from-[#1E1710] via-[#140F0A] to-[#0B0806] border border-[#E2B665]/30">
                        {BOOKS_CONFIG.bastonBonafont.coverUrl ? (
                          <img
                            src={BOOKS_CONFIG.bastonBonafont.coverUrl}
                            alt="Tapa del libro Bastón Bonafont"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full p-6 flex flex-col justify-between relative">
                            <div
                              aria-hidden="true"
                              className="absolute inset-3 border border-[#E2B665]/35 pointer-events-none"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-4 border border-[#E2B665]/15 pointer-events-none"
                            />

                            <div className="relative z-10 text-center pt-3">
                              <p className="text-[10px] font-display font-bold uppercase tracking-[0.26em] text-[#E2B665]">
                                Buenos Aires · Siglo XX
                              </p>
                              <div className="mt-2 mx-auto w-14 h-[1px] bg-[#E2B665]/50" />
                            </div>

                            <div className="relative z-10 text-center px-2">
                              <p className="text-[11px] font-criolloSerif italic text-[#D5C9B8] mb-2">
                                Edición Digital de Difusión Gratuita
                              </p>
                              <h3 className="font-criolloDisplay text-4xl sm:text-[42px] font-bold uppercase tracking-wide text-[#FFFFFF] leading-[0.94]">
                                Bastón
                                <span className="block text-[#F2CA7E] mt-1">Bonafont</span>
                              </h3>
                              <div className="mt-4 mx-auto w-10 h-[2px] bg-[#E2B665]" />
                              <p className="mt-3 text-xs font-sans text-[#CFC5B6] leading-relaxed">
                                Método para defenderse con el bastón en la calle
                              </p>
                            </div>

                            <div className="relative z-10 text-center pb-2">
                              <p className="text-[10px] font-display uppercase tracking-[0.18em] text-[#B8A890]">
                                Arturo Bonafont
                              </p>
                              <p className="text-[10px] font-criolloSerif italic text-[#E2B665] mt-0.5">
                                Rescate histórico · Maestro Jorge Prina
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-[#E2B665]/20 flex items-center justify-between text-[11px] font-display text-[#C7B494]">
                        <span className="inline-flex items-center gap-1.5 text-[#F2CA7E] font-bold">
                          <Gift className="w-3.5 h-3.5 shrink-0" />
                          <span>100% Gratuito</span>
                        </span>
                        <span>Para leer y difundir</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mensaje emotivo de preservación + Formulario de captura */}
                <div className="lg:col-span-7">
                  <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-[#F2CA7E] mb-3">
                    <Gift className="w-4 h-4 shrink-0" />
                    <span>03 · Regalo de la Academia · Patrimonio para Compartir</span>
                  </p>

                  <h2
                    className="font-criolloDisplay font-bold uppercase text-[clamp(32px,7vw,54px)] leading-[0.95] text-[#FFFFFF]"
                    style={{ textWrap: 'balance' }}
                  >
                    Descargá gratis el libro de{' '}
                    <span className="font-criolloSerif italic font-semibold normal-case text-[#F2CA7E]">
                      Bastón Bonafont
                    </span>
                  </h2>

                  <div className="mt-4 space-y-3 font-sans text-sm sm:text-base text-[#DED6CA] leading-relaxed max-w-2xl">
                    <p>
                      El <strong className="text-[#FFFFFF] font-semibold">Bastón Bonafont</strong> es una joya casi olvidada de nuestra historia marcial argentina. Hoy te regalamos este libro con un propósito que nos llena el corazón: <span className="text-[#F2CA7E] font-medium">que este sistema único nunca vuelva a perderse en el tiempo y que su conocimiento se difunda lo más lejos posible.</span>
                    </p>
                    <p className="text-[#CFC6B8] text-sm">
                      Creemos que las tradiciones vivas se honran compartiéndolas. Por eso lo ponemos en tus manos de forma totalmente gratuita: para que lo leas, lo conozcas y nos ayudes a mantener encendida esta herencia porteña y criolla.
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

                  {/* Formulario o Estado Desbloqueado */}
                  <div className="mt-7 rounded-md bg-[#0E0B08]/90 border border-[#E2B665]/35 p-5 sm:p-6 shadow-xl">
                    {!unlockedReader ? (
                      <form onSubmit={handleLeadSubmit} noValidate className="space-y-4">
                        <div>
                          <p className="font-display text-sm sm:text-base font-bold text-[#FFFFFF]">
                            Dejanos tu nombre y correo para descargarlo al instante
                          </p>
                          <p className="text-xs font-sans text-[#B8AFA3] mt-0.5">
                            Sin costo ni vueltas: lo desbloqueás en segundos y nos ayudás a que esta comunidad siga creciendo.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="lead-name"
                              className="block text-xs font-display font-semibold text-[#D6C5A8] mb-1.5"
                            >
                              Tu nombre
                            </label>
                            <div className="relative">
                              <User className="w-4 h-4 text-[#9B8D7A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                id="lead-name"
                                type="text"
                                autoComplete="name"
                                required
                                maxLength={100}
                                value={readerName}
                                onChange={(e) => setReaderName(e.target.value)}
                                placeholder="Ej: Martín Fierro"
                                className="w-full min-h-[46px] pl-9 pr-3 py-2.5 rounded-md bg-[#18130E] border border-[#E2B665]/30 focus:border-[#F2CA7E] text-sm font-sans text-[#FFFFFF] placeholder:text-[#7E7467] outline-none transition-colors"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="lead-email"
                              className="block text-xs font-display font-semibold text-[#D6C5A8] mb-1.5"
                            >
                              Tu correo electrónico
                            </label>
                            <div className="relative">
                              <Mail className="w-4 h-4 text-[#9B8D7A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                id="lead-email"
                                type="email"
                                autoComplete="email"
                                required
                                maxLength={160}
                                value={readerEmail}
                                onChange={(e) => setReaderEmail(e.target.value)}
                                placeholder="tu@correo.com"
                                className="w-full min-h-[46px] pl-9 pr-3 py-2.5 rounded-md bg-[#18130E] border border-[#E2B665]/30 focus:border-[#F2CA7E] text-sm font-sans text-[#FFFFFF] placeholder:text-[#7E7467] outline-none transition-colors"
                              />
                            </div>
                          </div>
                        </div>

                        {formError && (
                          <div className="p-3 rounded-md bg-red-950/65 border border-red-400/40 text-xs font-sans text-red-200 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0 text-red-300" />
                            <span>{formError}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="group shine-effect w-full min-h-[52px] px-6 py-3.5 bg-gradient-to-r from-[#CFA052] via-[#F2CA7E] to-[#CFA052] hover:brightness-105 disabled:opacity-60 text-[#110D09] font-display text-sm sm:text-base font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2.5 shadow-[0_12px_32px_rgba(226,182,101,0.3)] transition-all cursor-pointer"
                        >
                          <Download className="w-5 h-5 shrink-0" />
                          <span>
                            {isSubmitting
                              ? 'Desbloqueando tu libro...'
                              : 'Desbloquear libro gratuito ahora'}
                          </span>
                        </button>

                        <p className="text-[11px] font-sans text-[#A69C8E] flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#E2B665] shrink-0" />
                          <span>
                            Tus datos quedan resguardados en la Academia. Cero spam, solo cultura y novedades criollas.
                          </span>
                        </p>
                      </form>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-6 h-6 text-[#F2CA7E] shrink-0 mt-0.5" />
                          <div>
                            <p className="font-display text-base sm:text-lg font-bold text-[#FFFFFF]">
                              ¡Gracias, {unlockedReader.name}! Ya tenés acceso al libro de Bastón Bonafont
                            </p>
                            <p className="text-xs sm:text-sm font-sans text-[#CFC6B8] mt-1">
                              Registramos tu correo ({unlockedReader.email}). Si te gusta, compartilo para que este arte siga vivo.
                            </p>
                          </div>
                        </div>

                        {bastonDownloadUrl ? (
                          <a
                            href={bastonDownloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shine-effect w-full min-h-[52px] px-6 py-3.5 bg-gradient-to-r from-[#CFA052] via-[#F2CA7E] to-[#CFA052] hover:brightness-105 text-[#110D09] font-display text-sm sm:text-base font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(226,182,101,0.3)]"
                          >
                            <Download className="w-5 h-5 shrink-0" />
                            <span>Descargar PDF «Bastón Bonafont»</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                          </a>
                        ) : (
                          <div className="space-y-3">
                            <a
                              href={bastonWhatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shine-effect w-full min-h-[52px] px-6 py-3.5 bg-gradient-to-r from-[#CFA052] via-[#F2CA7E] to-[#CFA052] hover:brightness-105 text-[#110D09] font-display text-sm sm:text-base font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(226,182,101,0.3)]"
                            >
                              <MessageCircle className="w-5 h-5 shrink-0" />
                              <span>Recibir el PDF de Bastón Bonafont ahora</span>
                              <ArrowUpRight className="w-4 h-4 shrink-0" />
                            </a>
                            <p className="text-[11px] font-sans text-[#B8AFA3]">
                              Tocá el botón para recibir el archivo directamente en tu teléfono mientras terminamos de subir el enlace de descarga directa.
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ============================================================
            3. PUENTE AL CURSO ONLINE «DE CERO A VISTEADOR»
           ============================================================ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20">
          <RevealOnScroll>
            <div className="rounded-lg bg-gradient-to-r from-[#0C1622] via-[#101C2A] to-[#090B0E] border border-[#E2B665]/45 p-6 sm:p-8 lg:p-10 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-display font-bold uppercase tracking-[0.16em] text-[#89BEE8] mb-2">
                  ¿Querés también entrenar en video desde tu casa?
                </p>
                <h2 className="font-criolloDisplay text-3xl sm:text-4xl font-bold uppercase text-[#FFFFFF] leading-none">
                  Curso Online{' '}
                  <span className="font-criolloSerif italic font-semibold normal-case text-[#E8C582]">
                    De Cero a Visteador
                  </span>
                </h2>
                <p className="font-sans text-sm sm:text-base text-[#D7DBE4] leading-relaxed mt-3">
                  Aprendé facón y poncho paso a paso en 7 niveles progresivos con el Maestro Jorge Prina. En la opción con Kit Completo, el libro digital de Esgrima Criolla viene incluido de regalo.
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

          {/* Pie discreto para acceso de administrador (exportar CSV) */}
          <div className="mt-14 pt-6 border-t border-gold/15 flex flex-wrap items-center justify-between gap-3 text-xs font-sans text-stone-400">
            <span>Biblioteca Digital Oficial · Academia de Esgrima Criolla</span>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-stone-400 hover:text-gold transition-colors font-display font-semibold cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Panel de suscriptores (CSV)</span>
            </button>
          </div>
        </section>
      </main>

      <BookLeadsAdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
};

export default LibroDigital;
