import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  MessageCircle,
  Package,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Swords,
  Compass,
  Wind,
  Zap,
  Dumbbell,
  Truck,
  X,
} from 'lucide-react';

// ============================================================================
// CONFIGURACIÓN EDITABLE DEL CURSO "DE CERO A VISTEADOR"
// Reemplazá estos valores con tus enlaces reales y datos del curso.
// No requiere backend ni claves privadas.
// ============================================================================
export const COURSE_COVER_IMAGE = '/logo.png';

export const COURSE_CONFIG = {
  // Imagen destacada de presentación en el Hero (glow fijo + destello en relieve sobre la silueta)
  heroShowcaseImage:
    'https://raw.githubusercontent.com/pasillo17/galeriaPasillo/main/Dise%C3%B1o%20sin%20t%C3%ADtulo.png',
  heroBackdropImage: 'https://i.imgur.com/s65N47d.jpeg',
  portadaImagen: COURSE_COVER_IMAGE,

  // Precios y Links de Pago — Argentina (Mercado Pago)
  precioBasicaArs: '$117.000',
  linkMercadoPagoBasica:
    'https://www.mercadopago.com.ar/payment-link/v1/go?link-id=6a6cc171-6e84-45bd-85ec-6a037fcdfb2d&router-request-id=baf08f57-817c-4ec2-b88b-a3d655e59233',

  precioKitArs: '$168.000',
  valorSeparadoKitArs: '$210.000',
  ahorroKitArs: '$42.000',
  linkMercadoPagoKit: 'https://mpago.li/1VGp7qY',

  // Libro Digital de Esgrima Criolla (Mercado Pago)
  precioLibroArs: '$11.712',
  linkLibroDigital: 'https://mpago.la/1yo8XMv',

  cuotasTexto: 'o hasta en 2 cuotas con Mercado Pago',

  // Precio y WhatsApp — Exterior (Jorge pasa su PayPal y habilita el acceso)
  precioUsd: 'US$ 87',
  linkWhatsappExterior:
    'https://api.whatsapp.com/send?phone=5492216246179&text=' +
    encodeURIComponent(
      '¡Buenas y Santas Maestro! Me quiero inscribir al curso online De Cero a Visteador desde el exterior (US$ 87). ¿Me pasás tu PayPal para coordinar el acceso?'
    ),

  // WhatsApp para dudas o coordinar talle y envío del Kit
  linkWhatsappSoporte:
    'https://api.whatsapp.com/send?phone=5492216246179&text=' +
    encodeURIComponent('¡Buenas y Santas! Tengo una duda sobre el curso online De Cero a Visteador.'),

  // IDs de seguimiento (Dejar vacíos hasta activar campañas)
  metaPixelId: '', // Ej: '123456789012345'
  gaMeasurementId: '', // Ej: 'G-XXXXXXXXXX'

  // Datos de prueba rápida (Sección 2)
  metricasConfianza: [
    { valor: '+1000', etiqueta: 'Alumnos formados' },
    { valor: '+12', etiqueta: 'Países entrenando' },
    { valor: '8', etiqueta: 'Sedes en Argentina' },
    { valor: '100%', etiqueta: 'Acceso de por vida' },
  ],

  // Resumen superior del temario (Sección 6)
  resumenTemario: 'Curso en video · 7 niveles progresivos · Acceso de por vida · A tu ritmo',

  // Trayectoria en 3 líneas del Maestro Jorge Prina (Sección 5)
  maestroFoto: 'https://i.imgur.com/pTL2uLq.png',
  maestroLineas: [
    'Maestro fundador de la Academia de Esgrima Criolla, con más de 20 años dedicados al rescate, la investigación y la enseñanza del combate gaucho.',
    'Dirige 8 sedes presenciales en Argentina y forma alumnos e instructores que mantienen viva la esgrima criolla dentro y fuera del país.',
    'Impulsor de los Juegos Gauchos y referente histórico en la difusión del manejo real del facón, el poncho y las destrezas criollas.',
  ],
  maestroCredenciales: [
    'Academia de Esgrima Criolla',
    'Más de 20 años de trayectoria',
    '8 Sedes en Argentina',
    'Juegos Gauchos',
    'Facón y Poncho',
  ],
} as const;

// ============================================================================
// FUNCIÓN DE SEGUIMIENTO DE CONVERSIÓN (Meta Pixel + Google Analytics 4)
// ============================================================================
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    COURSE_TRACKING_IDS?: {
      metaPixelId?: string;
      gaMeasurementId?: string;
    };
  }
}

export const trackPurchaseClick = (
  actionName: string,
  planName: string,
  value?: number,
  currency: 'ARS' | 'USD' = 'ARS'
) => {
  if (typeof window === 'undefined') return;

  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: `De Cero a Visteador - ${planName}`,
        content_category: 'Curso Online Esgrima Criolla',
        status: actionName,
        value: value ?? 117000,
        currency,
      });
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'begin_checkout', {
        event_label: `${planName} (${actionName})`,
        currency,
        value: value ?? 117000,
        items: [
          {
            item_name: `De Cero a Visteador - ${planName}`,
            price: value ?? 117000,
            quantity: 1,
          },
        ],
      });
    }
  } catch {
    // Nunca bloquear la navegación si un bloqueador intercepta el seguimiento
  }
};

// ============================================================================
// MOTIVO CRIOLLO INLINE: CRUZ PAMPA GEOMÉTRICA SUTIL
// ============================================================================
const PampaMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M12 2L15 5H18V9L22 12L18 15V19H15L12 22L9 19H6V15L2 12L6 9V5H9L12 2Z"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <rect x="10.2" y="10.2" width="3.6" height="3.6" transform="rotate(45 12 12)" fill="currentColor" />
  </svg>
);

// ============================================================================
// DATOS DEL CURSO
// ============================================================================
const PARA_QUIEN_ES = [
  'Empezás totalmente desde cero y querés un método claro, seguro y paso a paso.',
  'No tenés una academia o sede de Esgrima Criolla cerca de donde vivís.',
  'Vivís fuera de Argentina y querés aprender nuestro arte marcial criollo desde tu casa.',
  'Querés conectar de verdad con la tradición, la historia y la destreza del gaucho.',
];

const LO_QUE_VAS_A_LOGRAR = [
  {
    num: '01',
    titulo: 'Empuñe y Guardia Base',
    texto: 'Voy a poder empuñar el facón con firmeza, pararme en guardia criolla y desplazarme con equilibrio.',
    Icon: Compass,
  },
  {
    num: '02',
    titulo: 'Cortes y Combinaciones',
    texto: 'Voy a poder ejecutar tiros de punta, hacha, achures, planazos y combinaciones fluidas sin trabarme.',
    Icon: Swords,
  },
  {
    num: '03',
    titulo: 'Defensa con el Poncho',
    texto: 'Voy a poder enrollar y usar el poncho como defensa activa para cubrirme, desviar ataques y responder.',
    Icon: Wind,
  },
  {
    num: '04',
    titulo: 'Visteo y Esquives',
    texto: 'Voy a poder esquivar, medir los tiempos del duelo criollo y aplicar la táctica real de un visteo.',
    Icon: Zap,
  },
  {
    num: '05',
    titulo: 'Entrenamiento en Casa',
    texto: 'Voy a poder entrenar en mi casa con prácticas guiadas y acondicionamiento físico criollo.',
    Icon: Dumbbell,
  },
];

interface CourseModule {
  id: string;
  code: string;
  label: string;
  title: string;
  outcome: string;
  details: string;
  isBonus?: boolean;
}

const COURSE_MODULES: CourseModule[] = [
  {
    id: 'n0',
    code: '0',
    label: 'Nivel 0',
    title: 'Introducción',
    outcome: 'Vas a preparar tus elementos seguros para practicar en casa y conocer las raíces históricas de la Esgrima Criolla.',
    details: 'Bienvenida al sistema del Maestro Jorge Prina, qué elementos seguros usar sin gastar de más y contexto histórico real de nuestro arte marcial.',
  },
  {
    id: 'n1',
    code: '1',
    label: 'Nivel 1',
    title: 'Cimientos y Primeros Pasos',
    outcome: 'Vas a dominar el empuñe criollo, la guardia base, el desenvaine y el desplazamiento con compás en cruz.',
    details: 'Partes del cuchillo, agarre firme, postura de equilibrio, pasos criollos y práctica guiada paso a paso.',
  },
  {
    id: 'n2',
    code: '2',
    label: 'Nivel 2',
    title: 'La Mecánica de Filo y Punta',
    outcome: 'Vas a ejecutar con técnica limpia el tiro de punta, tiro de hacha, achure, picotazo, planazo y cintarazo.',
    details: 'Mecánica de corte y estocada correcta, ángulos de entrada y práctica guiada para ganar precisión desde el primer día.',
  },
  {
    id: 'n3',
    code: '3',
    label: 'Nivel 3',
    title: 'El Poncho y la Defensa Activa',
    outcome: 'Vas a enrollar el poncho en tu brazo y usarlo como escudo activo para defenderte, flequear, mantear y pisar.',
    details: 'Enrolle básico y medio, guardia combinada de poncho y facón, defensa activa, flecazo, manteada, enterrada y práctica guiada.',
  },
  {
    id: 'n4',
    code: '4',
    label: 'Nivel 4',
    title: 'Fluidez y Encadenamientos (Los Molinetes)',
    outcome: 'Vas a soltar la mano con molinetes, dobletes, tripletes y completar la Serie Primera y la Serie La Viborita.',
    details: 'Molinetes internos y externos, encadenamiento fluido de golpes y práctica guiada de las series tradicionales.',
  },
  {
    id: 'n5',
    code: '5',
    label: 'Nivel 5',
    title: 'El Arte del Visteo',
    outcome: 'Vas a sacar el cuerpo de la línea de ataque con esquives de tronco y cabeza, barridas, saltos criollos, topada y retirada.',
    details: 'Lectura de distancia, tiempos del duelo, movilidad defensiva, entrada en topada y salida limpia fuera de alcance.',
  },
  {
    id: 'n6',
    code: '6',
    label: 'Nivel 6',
    title: 'Módulo Extra Complementario',
    outcome:
      'Vas a incorporar saberes y herramientas complementarias clave que fortalecen tu práctica integral, tu criterio frente a la ley y el cuidado de tus elementos.',
    details:
      'Acondicionamiento físico específico para la disciplina, marco legal y la ley del cuchillo en Argentina, mantenimiento, afilado y cuidado del cuchillo, confección artesanal de boleadoras de práctica y otros tópicos formativos que aportan valor a tu camino como visteador.',
    isBonus: true,
  },
];

interface CourseFaq {
  question: string;
  answer: string;
}

const COURSE_FAQS: CourseFaq[] = [
  {
    question: '¿Necesito experiencia?',
    answer:
      'No, para nada. El curso arranca totalmente desde cero y te lleva de la mano desde cómo sostener el cuchillo de práctica hasta armar combinaciones completas y visteo.',
  },
  {
    question: '¿Qué equipo necesito?',
    answer:
      'Para empezar solo necesitás un elemento seguro sin filo (o podés elegir la opción de Curso + Kit que ya te incluye el cuchillo de entrenamiento) y un poncho, manta o tela pesada que tengas en casa.',
  },
  {
    question: '¿Cuánto tiempo por semana?',
    answer:
      'Con dedicarle entre 20 y 30 minutos, dos o tres veces por semana, ya vas a notar soltura en la mano y firmeza en el paso. Vos manejás tus días y horarios.',
  },
  {
    question: '¿Puedo hacerlo con poco espacio?',
    answer:
      'Sí. Todas las prácticas guiadas están pensadas para que puedas hacerlas en un living, habitación, garaje o patio chico (con 2 metros libres te alcanza).',
  },
  {
    question: '¿Sirve si vivo fuera de Argentina?',
    answer:
      'Sí, tenemos alumnos entrenando en más de 12 países. Si vivís en el exterior tocás el botón de WhatsApp en la sección de precios, el Maestro Jorge Prina te pasa su PayPal y apenas confirmamos el pago te habilitamos el acceso al curso.',
  },
  {
    question: '¿Cómo sé si lo estoy haciendo bien sin un maestro?',
    answer:
      'Cada nivel muestra los movimientos desde distintos ángulos, marca los errores más comunes para que los evites y cierra con una práctica guiada junto al Maestro Jorge Prina. Además, dentro de Skool tenés acceso a nuestra comunidad privada de Esgrima Criolla para preguntar tus dudas y recibir orientación.',
  },
  {
    question: '¿Cuánto dura el acceso?',
    answer:
      'El acceso es de por vida. Pagás una sola vez y podés ver y repetir todas las clases cuando quieras, sin suscripciones mensuales ni fecha de vencimiento.',
  },
  {
    question: '¿Cómo llega el kit?',
    answer:
      'Si elegís la opción completa de $168.000 ARS (Curso + Kit + Libro Digital «Esgrima Criolla y otras yerbas...»), apenas se acredita tu pago coordinamos tu talle de remera y te despachamos el cuchillo de entrenamiento y la remera con envío gratis a cualquier punto de Argentina.',
  },
  {
    question: '¿Puedo pagar en cuotas?',
    answer:
      'Sí. Desde Argentina podés abonar hasta en 2 cuotas con tarjeta de crédito a través de Mercado Pago, además de débito o dinero en cuenta.',
  },
];

interface CursoVisteadorProps {
  onBack: () => void;
}

const CursoVisteador: React.FC<CursoVisteadorProps> = ({ onBack }) => {
  const [activeLevelIndex, setActiveLevelIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isPricesVisible, setIsPricesVisible] = useState(false);

  const activeLevel = COURSE_MODULES[activeLevelIndex] ?? COURSE_MODULES[0];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const preciosRef = useRef<HTMLElement | null>(null);
  const recorridoRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Curso online de Esgrima Criolla | De Cero a Visteador';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const revealNodes = Array.from(root.querySelectorAll<HTMLElement>('[data-cv-reveal]'));
    if (revealNodes.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
      revealNodes.forEach((node) => node.setAttribute('data-cv-reveal', 'visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.95) {
            entry.target.setAttribute('data-cv-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    revealNodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        node.setAttribute('data-cv-reveal', 'visible');
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const pricesEl = preciosRef.current;
    if (!pricesEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsPricesVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(pricesEl);
    return () => observer.disconnect();
  }, []);

  const handleScrollToPrices = (sourceLabel: string) => {
    trackPurchaseClick(sourceLabel, 'Scroll a Precios', 168000, 'ARS');
    preciosRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollToRecorrido = () => {
    recorridoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      ref={rootRef}
      className="curso-visteador-page min-h-screen bg-[#000000] text-[#F1F2F6] font-sans text-base selection:bg-[#CFA052] selection:text-[#000000] relative z-20 overflow-x-hidden"
    >
      {/* ============================================================
          FRANJA SUPERIOR INSTITUCIONAL CRIOLLA (AZUL PATRIA + FILETE ORO)
         ============================================================ */}
      <div className="cv-top-bar cv-topbar-enter relative z-30 bg-[#1F4D73] border-b border-[#CFA052]/60 text-[#F5F6F8] min-h-[44px] px-4 py-2 flex items-center justify-between sm:justify-center gap-3 text-xs sm:text-sm">
        <div className="flex items-center justify-center gap-2.5 flex-wrap">
          <PampaMark className="w-4 h-4 text-[#E3B86B] shrink-0" />
          <span className="font-bold tracking-wide text-[#F5F6F8]">
            Curso online en video · Por niveles
          </span>
          <span aria-hidden="true" className="text-[#E3B86B]/70">·</span>
          <strong className="font-extrabold text-[#F5D69B] tabular-nums">
            Desde {COURSE_CONFIG.precioBasicaArs} ARS
          </strong>
          <span className="hidden md:inline text-[#DCE8F2]">
            · Acceso inmediato digital
          </span>
        </div>

        <button
          type="button"
          onClick={onBack}
          aria-label="Volver al sitio principal"
          className="sm:absolute sm:left-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#E8F1F8] hover:text-[#F5D69B] transition-colors cursor-pointer shrink-0 min-h-[36px] px-2 whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Sitio</span>
        </button>
      </div>

      <main>
        {/* ============================================================
            1. HERO CRIOLLO CON VIDEO VERTICAL 9:16 + CORTE DIAGONAL
           ============================================================ */}
        <section className="cv-hero relative bg-[#000000] overflow-hidden">
          {/* Fotografía atmosférica con veladura cálida tierra/cuero */}
          <img
            src={COURSE_CONFIG.heroBackdropImage}
            alt="Práctica de Esgrima Criolla con facón y poncho"
            width={1600}
            height={1067}
            decoding="async"
            referrerPolicy="no-referrer"
            className="cv-backdrop-enter absolute inset-0 w-full h-full object-cover object-[66%_center] opacity-18 lg:opacity-15 pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(100deg, #000000 0%, rgba(0,0,0,0.96) 50%, rgba(0,0,0,0.62) 100%), linear-gradient(0deg, #000000 0%, transparent 38%)',
            }}
          />

          {/* Luces ambientales dinámicas (oro criollo + azul patria + chispas sutiles) */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="cv-orb-gold absolute -top-24 -left-20 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full" />
            <div className="cv-orb-blue absolute top-[18%] -right-24 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full" />
            <div className="cv-light-beam absolute top-[12%] -left-1/4 w-[150%] h-[190px]" />
            <span
              className="cv-spark hidden sm:block absolute bottom-[16%] right-[18%] w-1.5 h-1.5"
              style={{ '--cv-spark-dur': '8.5s', '--cv-spark-delay': '0s' } as React.CSSProperties}
            />
            <span
              className="cv-spark hidden sm:block absolute bottom-[22%] right-[32%] w-1 h-1"
              style={{ '--cv-spark-dur': '11s', '--cv-spark-delay': '2.2s' } as React.CSSProperties}
            />
            <span
              className="cv-spark hidden sm:block absolute bottom-[12%] right-[25%] w-2 h-2"
              style={{ '--cv-spark-dur': '9.6s', '--cv-spark-delay': '4.4s' } as React.CSSProperties}
            />
            <span
              className="cv-spark hidden sm:block absolute bottom-[28%] left-[12%] w-1 h-1"
              style={{ '--cv-spark-dur': '10.4s', '--cv-spark-delay': '1.5s' } as React.CSSProperties}
            />
          </div>

          <div className="cv-section-pad relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-9 pb-20 sm:pb-24 lg:pt-14 lg:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Columna izquierda: Identidad criolla + propuesta + CTA dorado */}
            <div className="lg:col-span-6">
              <div
                className="cv-hero-stagger flex items-center gap-3.5 mb-5"
                style={{ animationDelay: '70ms' }}
              >
                <img
                  src="/logo.png"
                  onError={(e) => {
                    e.currentTarget.src = 'https://i.imgur.com/cbCrHDB.png';
                  }}
                  alt="Logo Academia de Esgrima Criolla"
                  width={48}
                  height={48}
                  decoding="async"
                  className="w-12 h-12 object-contain drop-shadow-[0_4px_14px_rgba(207,160,82,0.3)]"
                />
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#DFB264]">
                  <PampaMark className="w-3.5 h-3.5 text-[#5899CC] shrink-0" />
                  <span>Esgrima Criolla</span>
                  <span aria-hidden="true" className="text-[#CFA052]/50">·</span>
                  <span className="text-[#F5F5F2]/90">Método Maestro Jorge Prina</span>
                </div>
              </div>

              <h1
                className="cv-hero-stagger font-criolloDisplay font-bold uppercase text-[clamp(52px,14vw,96px)] leading-[0.92] tracking-tight text-[#F5F6F8]"
                style={{ textWrap: 'balance', animationDelay: '150ms' }}
              >
                DE CERO A{' '}
                <span className="font-criolloSerif italic font-semibold normal-case text-[#E2B665] tracking-normal block sm:inline">
                  Visteador
                </span>
              </h1>

              <p
                className="cv-hero-stagger font-criolloSerif text-[clamp(22px,5.2vw,30px)] font-medium leading-[1.2] text-[#ECECE8] mt-5 max-w-xl"
                style={{ animationDelay: '240ms' }}
              >
                Aprendé a manejar el facón y el poncho como un gaucho, desde tu casa.
              </p>

              <p
                className="cv-hero-stagger cv-reading-text text-base sm:text-[17px] leading-[1.65] text-[#D5D8E0] mt-4 max-w-xl"
                style={{ animationDelay: '320ms' }}
              >
                Es un <strong className="text-[#F5F6F8] font-semibold">curso online de videos divididos en niveles, desde lo más básico hasta lo más complejo</strong>. Un <strong className="text-[#E2B665] font-semibold">visteador</strong> es quien domina el arte argentino de medir la distancia, cubrirse con el poncho y manejar el hierro con templanza y precisión.
              </p>

              {/* 3 puntos directos */}
              <ul className="mt-6 mb-7 space-y-2.5 max-w-lg">
                {[
                  'Sin experiencia previa ni años de academia.',
                  'Sin necesitar equipo especial para empezar hoy.',
                  'Con prácticas guiadas paso a paso desde tu celular.',
                ].map((linea, idx) => (
                  <li
                    key={idx}
                    className="cv-hero-stagger grid grid-cols-[20px_1fr] items-start gap-2.5 text-base text-[#F1F2F6] leading-snug"
                    style={{ animationDelay: `${390 + idx * 70}ms` }}
                  >
                    <Check className="w-5 h-5 text-[#CFA052] mt-0.5 shrink-0" strokeWidth={2.5} />
                    <span>{linea}</span>
                  </li>
                ))}
              </ul>

              {/* Bloque Precio + Botón Dorado Biselado */}
              <div
                className="cv-hero-stagger grid grid-cols-1 sm:grid-cols-[auto_minmax(280px,1fr)] items-end gap-4 max-w-xl"
                style={{ animationDelay: '580ms' }}
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold tracking-wide text-[#DFB264]">
                    Único pago · Desde
                  </span>
                  <strong className="font-criolloDisplay text-[44px] font-bold leading-none text-[#F5F6F8] tabular-nums mt-0.5">
                    {COURSE_CONFIG.precioBasicaArs}{' '}
                    <small className="cv-dark-muted font-sans text-sm font-semibold text-[#A6ABB8]">
                      ARS
                    </small>
                  </strong>
                </div>

                <button
                  type="button"
                  onClick={() => handleScrollToPrices('Hero CTA')}
                  className="cv-cta group shine-effect clip-facon w-full min-h-[58px] px-6 py-4 bg-gradient-to-r from-[#C89646] via-[#DFB264] to-[#C89646] hover:brightness-105 active:scale-[0.99] text-[#000000] font-sans text-[15px] font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_12px_34px_rgba(207,160,82,0.34)] transition-all cursor-pointer"
                >
                  <span className="whitespace-nowrap">Quiero empezar ahora</span>
                  <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.4} />
                </button>
              </div>

              {/* Acción secundaria limpia */}
              <div className="cv-hero-stagger mt-3.5 max-w-xl" style={{ animationDelay: '650ms' }}>
                <button
                  type="button"
                  onClick={handleScrollToRecorrido}
                  className="w-full sm:w-auto min-h-[48px] px-5 py-2.5 bg-[#151821]/85 hover:bg-[#1E2330] border border-[#CFA052]/45 hover:border-[#E2B665] text-[#F5F5F2] hover:text-[#F5D69B] font-sans text-sm font-semibold tracking-wide transition-all cursor-pointer"
                >
                  Ver qué incluye
                </button>
              </div>

              <p
                className="cv-hero-stagger cv-reading-text cv-dark-muted text-sm text-[#A1A7B5] mt-5 max-w-xl leading-relaxed"
                style={{ animationDelay: '710ms' }}
              >
                Por <strong className="text-[#F5F6F8] font-semibold">Maestro Jorge Prina</strong>, fundador de la Academia de Esgrima Criolla · Más de 20 años de trayectoria · 8 sedes en Argentina.
              </p>
            </div>

            {/* Columna derecha: Imagen destacada con glow fijo y resplandor en relieve por arriba */}
            <div
              className="cv-hero-visual-enter lg:col-span-6 flex justify-center lg:justify-end"
              style={{ animationDelay: '220ms' }}
            >
              <div className="relative w-full max-w-[520px] sm:max-w-[590px] lg:max-w-[660px] flex items-center justify-center py-2">
                <div
                  aria-hidden="true"
                  className="cv-showcase-halo absolute inset-[12%] rounded-full pointer-events-none"
                />
                <div className="relative inline-block w-full transition-transform duration-300 hover:scale-[1.02]">
                  <img
                    src={COURSE_CONFIG.heroShowcaseImage}
                    alt="De Cero a Visteador — Curso online de Esgrima Criolla"
                    width={1024}
                    height={1024}
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-full h-auto max-h-[640px] sm:max-h-[700px] lg:max-h-[780px] object-contain drop-shadow-[0_0_24px_rgba(207,160,82,0.42)]"
                  />

                  {/* Destello especular con relieve enmascarado estrictamente sobre la silueta del PNG */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-20 pointer-events-none overflow-hidden mix-blend-screen"
                    style={{
                      WebkitMaskImage: `url("${COURSE_CONFIG.heroShowcaseImage}")`,
                      maskImage: `url("${COURSE_CONFIG.heroShowcaseImage}")`,
                      WebkitMaskSize: 'contain',
                      maskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskPosition: 'center',
                    }}
                  >
                    <div className="hero-sheen-bar absolute -inset-y-6 -inset-x-10" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Corte diagonal criollo hacia el quiebre en pergamino arena suave */}
          <div className="relative z-10 w-full overflow-hidden leading-none -mb-px pointer-events-none">
            <svg
              viewBox="0 0 1440 54"
              preserveAspectRatio="none"
              className="w-full h-8 sm:h-12 block"
              aria-hidden="true"
            >
              <polygon points="0,54 1440,0 1440,54" fill="#F5F5F2" />
              <line x1="0" y1="53" x2="1440" y2="0" stroke="#CFA052" strokeOpacity="0.65" strokeWidth="2" />
            </svg>
          </div>
        </section>

        {/* ============================================================
            2. QUIEBRE EN PERGAMINO ARENA SUAVE + PRUEBA RÁPIDA
           ============================================================ */}
        <section className="cv-section-pad relative bg-[#F5F5F2] text-[#000000] pt-12 pb-20 sm:pt-16 sm:pb-24 px-5 sm:px-8 overflow-hidden">
          <div className="max-w-[1000px] mx-auto relative z-10">
            <div className="mb-8 sm:mb-10">
              <p className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wide text-[#24557D]">
                <PampaMark className="cv-light-gold-accent w-4 h-4 text-[#A07628] shrink-0" />
                <span>Respaldo real de la academia</span>
              </p>
              <h2
                className="font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,64px)] leading-[0.96] mt-3 max-w-3xl text-[#000000]"
                style={{ textWrap: 'balance' }}
              >
                NO ES TEORÍA SUELTA. ES EL{' '}
                <em className="font-criolloSerif italic font-semibold normal-case text-[#24557D]">
                  sistema real de Esgrima Criolla.
                </em>
              </h2>
            </div>

            <div className="border-t border-[#A07628]/30 pt-7 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
              <p className="font-criolloSerif text-xl sm:text-2xl font-semibold leading-[1.3] text-[#000000]">
                No necesitás vivir cerca de una sede ni haber practicado artes marciales antes para aprender bien.
              </p>
              <p className="cv-reading-text text-base sm:text-[17px] leading-[1.68] text-[#2D313B]">
                En este curso condensamos el método oficial de nuestra academia en clases ordenadas para practicar en casa.{' '}
                <strong className="font-bold text-[#000000] underline decoration-[#B88435] decoration-2 underline-offset-4">
                  Aprendés lo que de verdad funciona, paso a paso y sin vueltas.
                </strong>
              </p>
            </div>

            {/* Guarda pampa sutil sobre pergamino */}
            <div className="guardapampa-sutil-light my-9" aria-hidden="true" />

            {/* 4 Datos de Prueba Rápida en tarjetas cálidas biseladas */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
              {COURSE_CONFIG.metricasConfianza.map((item, idx) => (
                <div
                  key={idx}
                  data-cv-reveal=""
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  className="cv-surface-light cv-card-polish clip-facon p-5 text-center sm:text-left"
                >
                  <p className="font-criolloDisplay text-4xl sm:text-5xl font-bold text-[#24557D] leading-none tabular-nums">
                    {item.valor}
                  </p>
                  <p className="text-sm font-bold text-[#2D313B] mt-2 leading-snug">
                    {item.etiqueta}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Corte diagonal de salida hacia fondo tierra oscuro */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
            <svg
              viewBox="0 0 1440 44"
              preserveAspectRatio="none"
              className="w-full h-7 sm:h-10 block"
              aria-hidden="true"
            >
              <polygon points="0,0 1440,44 0,44" fill="#000000" />
            </svg>
          </div>
        </section>

        {/* ============================================================
            3. PARA QUIÉN ES (OSCURO CÁLIDO TIERRA)
           ============================================================ */}
        <section className="cv-section-pad relative overflow-hidden bg-[#000000] py-16 sm:py-24 px-5 sm:px-8">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="cv-orb-blue absolute -top-20 -right-24 w-[320px] h-[320px] rounded-full opacity-75" />
            <div className="cv-orb-gold absolute -bottom-24 -left-24 w-[300px] h-[300px] rounded-full opacity-70" />
          </div>

          <div className="relative z-10 max-w-[960px] mx-auto">
            <div className="mb-9" data-cv-reveal="">
              <p className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#DFB264]">
                <PampaMark className="w-4 h-4 text-[#5899CC] shrink-0" />
                <span>Para quién es</span>
              </p>
              <h2
                className="font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,62px)] leading-[0.96] mt-2.5 text-[#F5F6F8]"
                style={{ textWrap: 'balance' }}
              >
                ESTE CURSO ES PARA{' '}
                <em className="font-criolloSerif italic font-semibold normal-case text-[#E2B665]">vos</em> si...
              </h2>
            </div>

            <div className="space-y-3">
              {PARA_QUIEN_ES.map((item, idx) => (
                <div
                  key={idx}
                  data-cv-reveal=""
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className="cv-surface-dark cv-card-polish clip-facon px-5 py-4 sm:px-6 sm:py-5 grid grid-cols-[34px_22px_1fr] items-start gap-3"
                >
                  <span className="font-criolloDisplay text-2xl font-bold text-[#E2B665] tabular-nums leading-snug">
                    0{idx + 1}
                  </span>
                  <Check className="w-5 h-5 text-[#75B2E3] mt-1 shrink-0" strokeWidth={2.5} />
                  <p className="cv-reading-text text-base sm:text-[17px] text-[#F1F2F6] leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-cv-reveal=""
              style={{ transitionDelay: '220ms' }}
              className="cv-surface-dark-gold mt-8 p-5 sm:p-6 clip-facon-both text-center"
            >
              <p className="font-criolloSerif text-lg sm:text-xl font-semibold text-[#F5D69B]">
                No necesitás experiencia previa ni equipo especial para arrancar.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            4. LO QUE VAS A LOGRAR (BENTO ASIMÉTRICO CRIOLLO + CTA #2)
           ============================================================ */}
        <section className="cv-section-pad relative overflow-hidden bg-[#060607] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#CFA052]/15">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="cv-orb-gold absolute top-[12%] -right-20 w-[360px] h-[360px] rounded-full opacity-80" />
            <div className="cv-orb-blue absolute bottom-[6%] -left-24 w-[360px] h-[360px] rounded-full opacity-80" />
            <div className="cv-light-beam absolute top-[45%] -left-1/4 w-[150%] h-[160px] opacity-60" />
          </div>

          <div className="relative z-10 max-w-[1140px] mx-auto">
            <div className="mb-10" data-cv-reveal="">
              <p className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#DFB264]">
                <PampaMark className="w-4 h-4 text-[#5899CC] shrink-0" />
                <span>Transformación concreta</span>
              </p>
              <h2
                className="font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,62px)] leading-[0.96] mt-2.5 text-[#F5F6F8]"
                style={{ textWrap: 'balance' }}
              >
                LO QUE VAS A{' '}
                <em className="font-criolloSerif italic font-semibold normal-case text-[#E2B665]">lograr</em>
              </h2>
            </div>

            {/* Grilla bento asimétrica con bisel de facón */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {LO_QUE_VAS_A_LOGRAR.map((item, idx) => {
                const Icon = item.Icon;
                const isWide = idx === 4;
                return (
                  <div
                    key={item.num}
                    data-cv-reveal=""
                    style={{ transitionDelay: `${idx * 65}ms` }}
                    className={`group cv-card-polish clip-facon p-6 sm:p-7 flex flex-col justify-between min-h-[216px] ${
                      isWide
                        ? 'sm:col-span-2 lg:col-span-2 cv-surface-dark-gold'
                        : 'cv-surface-dark'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 bg-[#0A0C12] border border-[#CFA052]/40 group-hover:border-[#E2B665]/80 group-hover:scale-105 transition-all flex items-center justify-center text-[#E2B665] shadow-[inset_0_1px_0_rgba(255,241,214,0.12)]">
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </div>
                      <span className="cv-num-muted font-criolloDisplay text-3xl font-bold text-[#CFA052]/45 group-hover:text-[#E2B665]/80 transition-colors tabular-nums">
                        {item.num}
                      </span>
                    </div>

                    <div className="mt-7">
                      <h3 className="font-criolloDisplay text-2xl font-bold uppercase tracking-wide leading-tight text-[#FFFFFF] mb-2">
                        {item.titulo}
                      </h3>
                      <p className="cv-reading-text text-base text-[#D7DBE4] leading-relaxed">
                        "{item.texto}"
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Franja intermedia de conversión con CTA dorado */}
            <div
              data-cv-reveal=""
              className="cv-surface-dark-gold cv-card-polish mt-10 clip-facon-lg p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[1fr_auto_minmax(280px,auto)] items-center gap-5"
            >
              <div>
                <p className="text-xs font-bold tracking-wide text-[#75B2E3]">
                  Empezá desde tu casa
                </p>
                <p className="font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase text-[#F5F6F8] leading-tight mt-1">
                  Llevate el sistema completo hoy mismo
                </p>
              </div>

              <div className="md:text-right">
                <span className="cv-dark-muted block text-xs font-semibold text-[#A6ABB8]">
                  Desde
                </span>
                <strong className="font-criolloDisplay text-4xl font-bold text-[#E2B665] leading-none tabular-nums">
                  {COURSE_CONFIG.precioBasicaArs}{' '}
                  <small className="cv-dark-muted font-sans text-xs font-semibold text-[#A6ABB8]">ARS</small>
                </strong>
              </div>

              <button
                type="button"
                onClick={() => handleScrollToPrices('Resultados CTA')}
                className="cv-cta group shine-effect clip-facon w-full min-h-[56px] px-6 py-4 bg-gradient-to-r from-[#C89646] via-[#DFB264] to-[#C89646] hover:brightness-105 active:scale-[0.99] text-[#000000] font-sans text-[15px] font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_10px_28px_rgba(207,160,82,0.28)] transition-all cursor-pointer"
              >
                <span className="whitespace-nowrap">Quiero empezar ahora</span>
                <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.4} />
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================
            5. AUTORIDAD: MAESTRO JORGE PRINA (CÁMARA OSCURA + PERGAMINO ARENA)
           ============================================================ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 bg-[#F5F5F2] text-[#000000] border-t border-[#CFA052]/25">
          {/* Retrato en cámara oscura cálida con doble filete dorado */}
          <div className="lg:col-span-5 relative overflow-hidden bg-[#000000] flex items-center justify-center p-8 sm:p-12 min-h-[340px] lg:min-h-[560px]">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="cv-orb-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full opacity-75" />
            </div>
            <div data-cv-reveal="" className="cv-surface-dark relative z-10 p-3 clip-facon-lg">
              <div className="border border-[#5899CC]/45 p-4 bg-[#0D1118]/90">
                <img
                  src={COURSE_CONFIG.maestroFoto}
                  alt="Maestro Jorge Prina — Director de la Academia de Esgrima Criolla"
                  width={620}
                  height={760}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-56 sm:w-68 lg:w-full max-w-[310px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>
          </div>

          {/* Bio editorial sobre pergamino arena suave */}
          <div data-cv-reveal="" className="cv-section-pad lg:col-span-7 px-5 sm:px-10 lg:px-14 py-14 lg:py-20 flex flex-col justify-center">
            <p className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#24557D]">
              <PampaMark className="cv-light-gold-accent w-4 h-4 text-[#A07628] shrink-0" />
              <span>Quién te enseña</span>
            </p>
            <h2 className="font-criolloDisplay font-bold uppercase text-[clamp(38px,8vw,64px)] leading-[0.94] mt-2.5 text-[#000000]">
              MAESTRO{' '}
              <em className="font-criolloSerif italic font-semibold normal-case text-[#24557D]">
                Jorge Prina
              </em>
            </h2>

            <div className="mt-6 space-y-4 max-w-2xl">
              {COURSE_CONFIG.maestroLineas.map((linea, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'cv-reading-text text-base sm:text-lg font-bold text-[#000000] leading-relaxed'
                      : 'cv-reading-text text-base text-[#2D313B] leading-relaxed'
                  }
                >
                  {linea}
                </p>
              ))}
            </div>

            {/* Credenciales como metadata editorial limpia sin cápsulas */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-7 text-sm font-bold text-[#24557D]">
              {COURSE_CONFIG.maestroCredenciales.map((cred, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#A07628]/70 text-xs">◆</span>
                  )}
                  <span>{cred}</span>
                </React.Fragment>
              ))}
            </div>

            <div className="guardapampa-sutil-light my-7 max-w-md" aria-hidden="true" />

            <blockquote className="max-w-xl">
              <p className="font-criolloSerif italic text-xl sm:text-2xl font-medium leading-snug text-[#000000]">
                "La esgrima criolla es nuestra herencia viva, un arte de honor, templanza y destreza que hoy podés entrenar desde cualquier lugar."
              </p>
            </blockquote>
          </div>
        </section>

        {/* ============================================================
            6. RECORRIDO DEL CURSO (PERGAMINO CLARO + MAPA DE NIVELES)
           ============================================================ */}
        <section
          ref={recorridoRef}
          id="recorrido-visteador"
          className="cv-section-pad relative bg-[#F5F5F2] text-[#000000] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#A07628]/30 scroll-mt-14 overflow-hidden"
        >
          <div className="max-w-[1140px] mx-auto relative z-10">
            <div className="guardapampa-sutil-light max-w-md mb-8" aria-hidden="true" />

            {/* Encabezado + Resumen en una línea */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#24557D]">
                  <PampaMark className="cv-light-gold-accent w-4 h-4 text-[#A07628] shrink-0" />
                  <span>Curso online en video · De lo más básico a lo más complejo</span>
                </p>
                <h2
                  className="font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,62px)] leading-[0.96] mt-2.5 text-[#000000]"
                  style={{ textWrap: 'balance' }}
                >
                  RECORRIDO DEL{' '}
                  <em className="font-criolloSerif italic font-semibold normal-case text-[#24557D]">
                    curso
                  </em>
                </h2>
                <p className="cv-reading-text text-base text-[#2D313B] mt-3 max-w-2xl leading-relaxed">
                  Videos grabados y divididos por niveles para que avances paso a paso: arrancás desde cero absoluto con la postura y el empuñe hasta dominar las técnicas más avanzadas del poncho y el visteo.
                </p>
              </div>

              <div className="cv-surface-light clip-facon px-4 py-3 text-sm sm:text-[15px] font-semibold text-[#000000] shrink-0">
                {COURSE_CONFIG.resumenTemario}
              </div>
            </div>

            {/* Selector rápido de Niveles (0 a 6) — Pulgar en móvil y acceso directo en escritorio */}
            <div
              role="tablist"
              aria-label="Seleccionar nivel del curso"
              className="cv-level-tabs grid grid-cols-7 gap-1.5 sm:gap-2.5 mb-7"
            >
              {COURSE_MODULES.map((mod, idx) => {
                const isSelected = idx === activeLevelIndex;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLevelIndex(idx)}
                    className={`min-h-[54px] px-1 sm:px-3 py-2 flex flex-col items-center justify-center transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#DFB264] to-[#C28F3E] text-[#000000] border-[#966C24] shadow-[0_10px_22px_rgba(140,99,41,0.3)]'
                        : 'bg-[#FFFFFF] hover:bg-[#FAF9F5] text-[#000000] border-[#A07628]/30 hover:border-[#24557D]/65 shadow-[0_4px_12px_rgba(15,23,42,0.05)]'
                    }`}
                  >
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider opacity-85 leading-none">
                      Nivel
                    </span>
                    <span className="font-criolloDisplay text-xl sm:text-2xl font-bold leading-none mt-1 tabular-nums">
                      {mod.code}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interfaz Principal: Mapa de Ruta (Izquierda) + Ficha del Nivel (Derecha) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Ficha destacada del Nivel seleccionado (Primero en móvil para foco inmediato, derecha en desktop) */}
              <div className="lg:col-span-7 lg:order-2">
                <div
                  key={activeLevel.id}
                  role="tabpanel"
                  className="cv-panel-enter cv-surface-light clip-facon-lg p-6 sm:p-8 shadow-[0_20px_46px_rgba(9,9,11,0.1)]"
                >
                  {/* Barra de progreso del camino */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-[#24557D]">
                      <PampaMark className="cv-light-gold-accent w-4 h-4 text-[#A07628] shrink-0" />
                      <span>
                        {activeLevel.label} de {COURSE_MODULES.length - 1}
                      </span>
                      {activeLevel.isBonus && (
                        <>
                          <span aria-hidden="true" className="cv-light-gold-accent text-[#A07628]">·</span>
                          <span className="cv-light-gold-accent text-[#8C6520]">Módulo extra complementario incluido</span>
                        </>
                      )}
                    </div>
                    <span className="cv-light-gold-accent font-criolloDisplay text-3xl sm:text-4xl font-bold text-[#A07628]/30 leading-none tabular-nums">
                      0{activeLevel.code}
                    </span>
                  </div>

                  {/* Línea de progreso visual */}
                  <div className="w-full h-1.5 bg-[#DCDCD6] mb-6 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#24557D] to-[#C89646] transition-all duration-300"
                      style={{
                        width: `${((activeLevelIndex + 1) / COURSE_MODULES.length) * 100}%`,
                      }}
                    />
                  </div>

                  <h3 className="font-criolloDisplay text-3xl sm:text-4xl font-bold uppercase tracking-wide text-[#000000] leading-[1.02]">
                    {activeLevel.label}:{' '}
                    <span className="font-criolloSerif italic font-semibold normal-case text-[#24557D]">
                      {activeLevel.title}
                    </span>
                  </h3>

                  <div className="mt-6 space-y-4">
                    <div className="bg-[#ECECE8] border border-[#24557D]/25 p-4 sm:p-5">
                      <p className="text-xs font-bold tracking-wide text-[#24557D] mb-1.5">
                        {activeLevel.isBonus ? 'Qué aporta este módulo complementario' : 'Al terminar este nivel'}
                      </p>
                      <p className="cv-reading-text text-base sm:text-[17px] text-[#000000] leading-relaxed font-medium">
                        {activeLevel.outcome}
                      </p>
                    </div>

                    <div className="bg-[#FFFFFF] border border-[#A07628]/25 p-4 sm:p-5">
                      <p className="cv-light-gold-accent text-xs font-bold tracking-wide text-[#8C6520] mb-1.5">
                        {activeLevel.isBonus ? 'Tópicos complementarios incluidos' : 'Qué vas a practicar'}
                      </p>
                      <p className="cv-reading-text text-base text-[#2D313B] leading-relaxed">
                        {activeLevel.details}
                      </p>
                    </div>
                  </div>

                  {/* Controles Anterior / Siguiente Nivel */}
                  <div className="cv-level-nav mt-6 pt-5 border-t border-[#A07628]/20 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={activeLevelIndex === 0}
                      onClick={() => setActiveLevelIndex((prev) => Math.max(0, prev - 1))}
                      className="min-h-[46px] px-4 py-2 border border-[#A07628]/35 hover:border-[#24557D] disabled:opacity-35 disabled:cursor-not-allowed text-sm font-bold text-[#000000] hover:text-[#24557D] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Anterior</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveLevelIndex((prev) =>
                          prev < COURSE_MODULES.length - 1 ? prev + 1 : 0
                        )
                      }
                      className="clip-facon min-h-[46px] px-5 py-2 bg-gradient-to-r from-[#C89646] via-[#DFB264] to-[#C89646] hover:brightness-105 text-[#000000] text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>
                        {activeLevelIndex < COURSE_MODULES.length - 1
                          ? 'Siguiente nivel'
                          : 'Volver al Nivel 0'}
                      </span>
                      <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Columna de Ruta Vertical Conectada (Todos los niveles visibles de un vistazo) */}
              <div className="lg:col-span-5 lg:order-1 relative">
                {/* Línea conectora vertical */}
                <div
                  className="absolute left-[23px] top-6 bottom-6 w-px bg-gradient-to-b from-[#A07628]/55 via-[#24557D]/40 to-[#A07628]/55 pointer-events-none"
                  aria-hidden="true"
                />

                <ol className="space-y-2.5 relative">
                  {COURSE_MODULES.map((mod, idx) => {
                    const isSelected = idx === activeLevelIndex;
                    const isCompleted = idx < activeLevelIndex;
                    return (
                      <li key={mod.id}>
                        <button
                          type="button"
                          onClick={() => setActiveLevelIndex(idx)}
                          className={`w-full min-h-[60px] text-left flex items-center gap-3.5 px-3 py-3 transition-all cursor-pointer border ${
                            isSelected
                              ? 'bg-[#FFFFFF] border-[#24557D] clip-facon shadow-[0_10px_26px_rgba(15,23,42,0.1)]'
                              : 'bg-[#E9E8E1]/90 hover:bg-[#FFFFFF] border-[#A07628]/28 hover:border-[#24557D]/55'
                          }`}
                        >
                          {/* Nodo rombo criollo */}
                          <span
                            className={`relative z-10 w-6 h-6 rotate-45 flex items-center justify-center shrink-0 border transition-colors ${
                              isSelected
                                ? 'bg-[#24557D] border-[#24557D] text-[#F5F6F8]'
                                : isCompleted
                                ? 'bg-[#DFB264] border-[#A07628] text-[#000000]'
                                : 'bg-[#F5F5F2] border-[#A07628]/55 text-[#000000]'
                            }`}
                          >
                            <span className="-rotate-45 font-criolloDisplay text-xs font-bold tabular-nums">
                              {mod.code}
                            </span>
                          </span>

                          <div className="min-w-0 flex-1">
                            <span
                              className={`block text-[11px] font-bold uppercase tracking-wider leading-none ${
                                isSelected ? 'text-[#24557D]' : 'cv-light-gold-accent text-[#8C6520]'
                              }`}
                            >
                              {mod.isBonus ? `${mod.label} · Extra` : mod.label}
                            </span>
                            <span
                              className={`block font-criolloDisplay text-lg sm:text-xl font-bold uppercase tracking-wide leading-tight mt-1 ${
                                isSelected ? 'text-[#000000]' : 'text-[#1D2028]'
                              }`}
                            >
                              {mod.title}
                            </span>
                          </div>

                          <ChevronRight
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isSelected
                                ? 'text-[#24557D] translate-x-0.5'
                                : 'text-[#A07628]/60'
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            7. CÓMO FUNCIONA (3 PASOS CONECTADOS)
           ============================================================ */}
        <section className="cv-section-pad relative overflow-hidden bg-[#060607] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#CFA052]/15">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="cv-orb-blue absolute -top-24 -left-20 w-[340px] h-[340px] rounded-full opacity-75" />
            <div className="cv-orb-gold absolute -bottom-24 -right-20 w-[340px] h-[340px] rounded-full opacity-70" />
          </div>

          <div className="relative z-10 max-w-[1140px] mx-auto">
            <div className="mb-10" data-cv-reveal="">
              <p className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#DFB264]">
                <PampaMark className="w-4 h-4 text-[#5899CC] shrink-0" />
                <span>Simple y automático</span>
              </p>
              <h2
                className="font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,60px)] leading-[0.96] mt-2.5 text-[#F5F6F8]"
                style={{ textWrap: 'balance' }}
              >
                CÓMO FUNCIONA EN{' '}
                <em className="font-criolloSerif italic font-semibold normal-case text-[#E2B665]">3 pasos</em>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  step: '01',
                  title: 'Pagás de forma segura',
                  text: 'Elegís tu opción con Mercado Pago desde Argentina (hasta en 2 cuotas) o coordinás PayPal por WhatsApp desde el exterior.',
                  Icon: CreditCard,
                },
                {
                  step: '02',
                  title: 'Recibís el acceso por email',
                  text: 'Apenas se acredita el pago recibís tu entrada a nuestra plataforma en Skool (y el Libro Digital exclusivo si elegiste la opción completa).',
                  Icon: Mail,
                },
                {
                  step: '03',
                  title: 'Empezás hoy desde tu celular',
                  text: 'Entrás al curso y a la comunidad privada de Esgrima Criolla en Skool para entrenar a tu ritmo, consultar dudas y ver material exclusivo de por vida.',
                  Icon: Smartphone,
                },
              ].map((paso, idx) => {
                const Icon = paso.Icon;
                return (
                  <div
                    key={paso.step}
                    data-cv-reveal=""
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    className="group cv-surface-dark cv-card-polish clip-facon p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 bg-[#0A0C12] border border-[#CFA052]/40 group-hover:border-[#E2B665]/80 group-hover:scale-105 transition-all flex items-center justify-center text-[#E2B665] shadow-[inset_0_1px_0_rgba(255,241,214,0.12)]">
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </div>
                      <span className="font-criolloDisplay text-4xl font-bold text-[#75B2E3] tabular-nums">
                        {paso.step}
                      </span>
                    </div>
                    <div className="mt-7">
                      <h3 className="font-criolloDisplay text-2xl font-bold uppercase tracking-wide text-[#FFFFFF] leading-tight mb-2">
                        {paso.title}
                      </h3>
                      <p className="cv-reading-text text-base text-[#D7DBE4] leading-relaxed">
                        {paso.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            9. INVERSIÓN / PRECIOS + 10. GARANTÍA
           ============================================================ */}
        <section
          ref={preciosRef}
          id="precios-visteador"
          className="cv-section-pad relative overflow-hidden bg-[#000000] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#CFA052]/20 scroll-mt-12"
        >
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="cv-orb-gold absolute top-[6%] left-[8%] w-[380px] h-[380px] rounded-full" />
            <div className="cv-orb-blue absolute top-[22%] right-[4%] w-[400px] h-[400px] rounded-full" />
            <div className="cv-light-beam absolute bottom-[18%] -left-1/4 w-[150%] h-[200px] opacity-65" />
          </div>

          <div className="relative z-10 max-w-[960px] mx-auto">
            <div className="text-center mb-10" data-cv-reveal="">
              <div className="guardapampa-sutil-dark max-w-xs mx-auto mb-5" aria-hidden="true" />
              <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#DFB264]">
                <PampaMark className="w-4 h-4 text-[#5899CC] shrink-0" />
                <span>Inversión única</span>
              </p>
              <h2
                className="font-criolloDisplay font-bold uppercase text-[clamp(38px,9vw,70px)] leading-[0.94] mt-2.5 text-[#F5F6F8]"
                style={{ textWrap: 'balance' }}
              >
                ELEGÍ TU OPCIÓN PARA{' '}
                <em className="font-criolloSerif italic font-semibold normal-case text-[#E2B665]">
                  empezar hoy
                </em>
              </h2>
              <p className="cv-reading-text text-base sm:text-lg text-[#D5D8E0] mt-3 max-w-xl mx-auto">
                Un solo pago, sin cuotas mensuales de plataforma y con acceso de por vida.
              </p>
            </div>

            {/* Dos tarjetas de alto impacto apiladas en móvil, lado a lado en escritorio */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
              {/* TARJETA DESTACADA: CURSO + KIT COMPLETO ($168.000 ARS — MÁS ELEGIDA) */}
              <div
                data-cv-reveal=""
                className="cv-pricing-featured cv-card-polish relative bg-gradient-to-b from-[#241D12] via-[#171513] to-[#111319] border-2 border-[#E2B665] clip-facon-lg overflow-hidden flex flex-col justify-between shadow-[0_0_54px_rgba(207,160,82,0.32),0_26px_64px_rgba(0,0,0,0.82)] ring-1 ring-[#E2B665]/40"
              >
                <div>
                  <div className="bg-gradient-to-r from-[#1F4D73] via-[#2B6592] to-[#1F4D73] border-b-2 border-[#E2B665]/75 px-5 py-3.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#FFFFFF] flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-[#F5D69B] shrink-0" />
                      <span>MÁS ELEGIDA</span>
                    </span>
                    <span className="text-xs font-extrabold text-[#F5D69B]">
                      Envío gratis en Argentina
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 pb-0">
                    <h3 className="font-criolloDisplay text-3xl sm:text-[34px] font-bold uppercase tracking-wide text-[#FFFFFF] leading-none">
                      Curso + Kit Completo
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-criolloDisplay text-[58px] sm:text-[66px] font-bold text-[#F0C778] leading-none tabular-nums drop-shadow-[0_0_22px_rgba(226,182,101,0.35)]">
                        {COURSE_CONFIG.precioKitArs}
                      </span>
                      <span className="cv-dark-muted text-base font-bold text-[#C7CCD8]">ARS</span>
                    </div>

                    <p className="text-sm font-bold text-[#98C8EE] mt-1.5">
                      {COURSE_CONFIG.cuotasTexto}
                    </p>

                    <div className="mt-4 bg-[#181208] border border-[#E2B665]/60 px-3.5 py-2.5">
                      <p className="text-sm font-bold text-[#F5D69B] tabular-nums">
                        Valor por separado:{' '}
                        <span className="line-through opacity-80">
                          {COURSE_CONFIG.valorSeparadoKitArs}
                        </span>{' '}
                        · Ahorrás {COURSE_CONFIG.ahorroKitArs}
                      </p>
                    </div>

                    <ul className="mt-6 mb-5 space-y-3 text-base text-[#F5F6F8]">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#E2B665] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Acceso completo a los 7 niveles (incluye Nivel 6: Módulo Extra Complementario)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#E2B665] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>
                          <strong className="text-[#FFFFFF] font-semibold">Plataforma Skool + Comunidad privada:</strong>{' '}
                          resolvé tus dudas y accedé a contenido exclusivo solo para miembros
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 font-semibold text-[#F5D69B]">
                        <Check className="w-5 h-5 text-[#E2B665] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Cuchillo de entrenamiento incluido</span>
                      </li>
                      <li className="flex items-start gap-2.5 font-semibold text-[#F5D69B]">
                        <Check className="w-5 h-5 text-[#E2B665] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Remera oficial de Esgrima Criolla incluida</span>
                      </li>
                      <li className="flex items-start gap-2.5 font-semibold text-[#98C8EE]">
                        <Truck className="w-5 h-5 text-[#98C8EE] shrink-0 mt-0.5" />
                        <span>Envío gratis a toda Argentina</span>
                      </li>
                    </ul>

                    {/* Bonus editorial integrado con armonía debajo de la lista */}
                    <div className="border-t border-[#E2B665]/35 pt-4 mb-6 flex items-start gap-3">
                      <BookOpen className="w-5 h-5 text-[#E2B665] shrink-0 mt-0.5" strokeWidth={1.9} />
                      <div className="min-w-0">
                        <p className="text-xs font-bold tracking-wide text-[#E8C582]">
                          Bonus incluido sin cargo · Valor {COURSE_CONFIG.precioLibroArs} ARS
                        </p>
                        <p className="font-criolloSerif italic text-lg font-semibold text-[#FFFFFF] leading-snug mt-0.5">
                          Libro Digital «Esgrima Criolla y otras yerbas...»
                        </p>
                        <p className="cv-reading-text cv-dark-muted text-sm text-[#C7CCD8] leading-snug mt-0.5">
                          Incluido de regalo con el curso completo (también disponible por separado abajo).
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  <a
                    href={COURSE_CONFIG.linkMercadoPagoKit}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackPurchaseClick('Click MP Kit', 'Curso + Kit', 168000, 'ARS')}
                    className="cv-cta group shine-effect clip-facon w-full min-h-[58px] px-6 py-4 bg-gradient-to-r from-[#CFA052] via-[#F2CA7E] to-[#CFA052] hover:brightness-105 active:scale-[0.99] text-[#000000] font-sans text-base font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_12px_34px_rgba(226,182,101,0.44)] transition-all"
                  >
                    <span className="whitespace-nowrap">Quiero el curso + kit</span>
                    <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                  </a>
                </div>
              </div>

              {/* TARJETA BÁSICA ($117.000 ARS) — ALTA PRESENCIA EN AZUL PATRIA */}
              <div
                data-cv-reveal=""
                style={{ transitionDelay: '90ms' }}
                className="cv-card-polish relative bg-gradient-to-b from-[#132538] via-[#0F1B28] to-[#0D141E] border-2 border-[#66A7DB] clip-facon-lg overflow-hidden flex flex-col justify-between shadow-[0_0_46px_rgba(43,101,146,0.34),0_24px_60px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(190,224,250,0.2)] ring-1 ring-[#89BEE8]/35"
              >
                <div>
                  <div className="bg-[#132A40] border-b-2 border-[#5899CC]/65 px-5 py-3.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.11em] text-[#DCEEFF] flex items-center gap-1.5">
                      <PampaMark className="w-4 h-4 text-[#E2B665] shrink-0" />
                      <span>Opción Básica · Solo curso online</span>
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 pb-0">
                    <h3 className="font-criolloDisplay text-3xl sm:text-[34px] font-bold uppercase tracking-wide text-[#FFFFFF] leading-none">
                      Curso Online Completo
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-criolloDisplay text-[58px] sm:text-[66px] font-bold text-[#FFFFFF] leading-none tabular-nums drop-shadow-[0_0_18px_rgba(137,190,232,0.32)]">
                        {COURSE_CONFIG.precioBasicaArs}
                      </span>
                      <span className="cv-dark-muted text-base font-bold text-[#C7CCD8]">ARS</span>
                    </div>

                    <p className="text-sm font-bold text-[#98C8EE] mt-1.5">
                      {COURSE_CONFIG.cuotasTexto}
                    </p>

                    <ul className="my-6 space-y-3 text-base text-[#EFF3F8]">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#89BEE8] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Acceso completo del Nivel 0 al Nivel 5</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#89BEE8] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>
                          Nivel 6: Módulo Extra Complementario (acondicionamiento físico, ley del cuchillo, cuidado del filo, boleadoras de práctica y más)
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#89BEE8] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>
                          <strong className="text-[#FFFFFF] font-semibold">Plataforma Skool + Comunidad privada:</strong>{' '}
                          resolvé tus dudas y accedé a contenido exclusivo solo para miembros
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#89BEE8] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Prácticas guiadas paso a paso desde tu celular</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#89BEE8] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Acceso inmediato por email y de por vida</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  <a
                    href={COURSE_CONFIG.linkMercadoPagoBasica}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackPurchaseClick('Click MP Basica', 'Opción Básica', 117000, 'ARS')}
                    className="cv-cta group shine-effect clip-facon w-full min-h-[58px] px-6 py-4 bg-gradient-to-r from-[#1F4D73] via-[#2B6592] to-[#1F4D73] hover:brightness-110 active:scale-[0.99] text-[#FFFFFF] border-2 border-[#89BEE8] font-sans text-base font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_12px_32px_rgba(43,101,146,0.46)] transition-all"
                  >
                    <span className="whitespace-nowrap">Quiero la básica</span>
                    <ArrowRight className="w-5 h-5 text-[#F5D69B] shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Opción Libro Digital de Esgrima Criolla ($11.000 ARS) */}
            <div
              data-cv-reveal=""
              className="cv-surface-dark-gold cv-card-polish mt-6 clip-facon p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                <div className="hidden sm:flex w-14 h-14 bg-[#20170A] border border-[#E2B665]/55 items-center justify-center shrink-0 mt-0.5 shadow-[inset_0_1px_0_rgba(245,214,155,0.2)]">
                  <BookOpen className="w-7 h-7 text-[#E2B665]" strokeWidth={1.9} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#E8C582] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 sm:hidden shrink-0" />
                    <span>Opción Lectura · Formato digital</span>
                  </p>
                  <h3 className="font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase text-[#FFFFFF] mt-1 leading-tight">
                    Libro Digital de Esgrima Criolla
                  </h3>
                  <p className="font-criolloSerif italic text-base text-[#F5D69B] mt-0.5">
                    «Esgrima Criolla y otras yerbas...» — Maestro Jorge Prina
                  </p>
                  <p className="cv-reading-text text-sm sm:text-base text-[#D7DBE4] mt-1.5 max-w-xl">
                    Historia, fundamentos, códigos criollos y técnica escrita de nuestra disciplina para leer desde tu celular, tablet o computadora.
                  </p>
                </div>
              </div>

              <div className="sm:text-right shrink-0 space-y-2.5 sm:min-w-[275px]">
                <div className="flex items-baseline sm:justify-end gap-2">
                  <p className="font-criolloDisplay text-4xl sm:text-[42px] font-bold text-[#F0C778] leading-none tabular-nums">
                    {COURSE_CONFIG.precioLibroArs}
                  </p>
                  <span className="cv-dark-muted text-sm font-bold text-[#C7CCD8]">ARS</span>
                </div>
                <a
                  href={COURSE_CONFIG.linkLibroDigital}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackPurchaseClick('Click MP Libro Digital', 'Libro Digital de Esgrima Criolla', 11712, 'ARS')
                  }
                  className="cv-cta group shine-effect clip-facon w-full min-h-[52px] px-5 py-3.5 bg-gradient-to-r from-[#241A0B] via-[#342610] to-[#241A0B] hover:from-[#CFA052] hover:via-[#F2CA7E] hover:to-[#CFA052] text-[#F5D69B] hover:text-[#000000] border border-[#E2B665] font-sans text-sm font-extrabold tracking-wide flex items-center justify-between gap-3 transition-all"
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Quiero el libro digital</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Tarjeta Exterior (US$ 87 — WhatsApp con mensaje prearmado -> PayPal del Maestro) */}
            <div
              data-cv-reveal=""
              className="cv-surface-dark-blue cv-card-polish mt-6 clip-facon p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div>
                <p className="text-xs font-bold tracking-wide text-[#89BEE8]">
                  Alumnos en el exterior
                </p>
                <h3 className="font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase text-[#FFFFFF] mt-1 leading-tight">
                  ¿Te inscribís desde fuera de Argentina?
                </h3>
                <p className="cv-reading-text text-base text-[#D7DBE4] mt-1">
                  Curso online completo + comunidad privada en Skool (Niveles 0 al 6) · Escribinos por WhatsApp, el Maestro Jorge Prina te pasa su PayPal y te habilitamos el acceso.
                </p>
              </div>

              <div className="sm:text-right shrink-0 space-y-2.5 sm:min-w-[275px]">
                <p className="font-criolloDisplay text-4xl font-bold text-[#E2B665] leading-none tabular-nums">
                  {COURSE_CONFIG.precioUsd}
                </p>
                <a
                  href={COURSE_CONFIG.linkWhatsappExterior}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPurchaseClick('Click WhatsApp Exterior', 'Curso Exterior USD', 87, 'USD')}
                  className="cv-cta group clip-facon w-full min-h-[52px] px-5 py-3.5 bg-[#0A111A] hover:bg-[#24557D] text-[#F5F6F8] border border-[#66A7DB] font-sans text-sm font-extrabold tracking-wide flex items-center justify-between gap-3 transition-all"
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <MessageCircle className="w-4 h-4 text-[#DFB264] group-hover:text-[#F5F6F8] shrink-0" />
                    <span>Inscribirme desde el exterior</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#DFB264] group-hover:text-[#F5F6F8] shrink-0 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* ============================================================
                10. GARANTÍA Y SEGURIDAD DE COMPRA
               ============================================================ */}
            <div
              data-cv-reveal=""
              className="cv-surface-dark mt-6 clip-facon p-5 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4"
            >
              <div className="w-14 h-14 bg-[#19334D] border border-[#66A7DB]/65 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(190,224,250,0.2)]">
                <ShieldCheck className="w-8 h-8 text-[#E2B665]" />
              </div>
              <div>
                <h3 className="font-criolloDisplay text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#F5F6F8] leading-tight">
                  Pago 100% seguro con Mercado Pago o PayPal y acceso garantizado
                </h3>
                <p className="cv-reading-text text-base text-[#D2D6DF] mt-1">
                  Tu compra está protegida. Desde Argentina recibís el acceso automáticamente por correo; desde el exterior lo coordinás directo con el Maestro Jorge Prina por WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            11. PREGUNTAS FRECUENTES (PERGAMINO CLARO NUMERADO)
           ============================================================ */}
        <section className="cv-section-pad bg-[#F5F5F2] text-[#000000] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#A07628]/30">
          <div className="max-w-[960px] mx-auto">
            <div className="mb-9">
              <p className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#24557D]">
                <PampaMark className="cv-light-gold-accent w-4 h-4 text-[#A07628] shrink-0" />
                <span>Respuestas directas</span>
              </p>
              <h2 className="font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,62px)] leading-[0.96] mt-2.5 text-[#000000]">
                PREGUNTAS{' '}
                <em className="font-criolloSerif italic font-semibold normal-case text-[#24557D]">
                  frecuentes
                </em>
              </h2>
            </div>

            <div className="space-y-3">
              {COURSE_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const num = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                return (
                  <div
                    key={idx}
                    className={`transition-all border ${
                      isOpen
                        ? 'cv-surface-light border-[#24557D]/45 shadow-[0_12px_28px_rgba(15,23,42,0.09)]'
                        : 'bg-[#ECEBE4]/80 hover:bg-[#FFFFFF] border-[#A07628]/25'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full min-h-[70px] px-4 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer group"
                    >
                      <span className="grid grid-cols-[36px_1fr] items-center gap-3">
                        <b className="font-criolloDisplay text-2xl font-bold text-[#24557D] tabular-nums">
                          {num}
                        </b>
                        <span className="font-sans text-lg sm:text-xl font-bold text-[#000000] group-hover:text-[#24557D] transition-colors leading-snug">
                          {faq.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`cv-light-gold-accent w-5 h-5 text-[#A07628] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="cv-faq-answer cv-faq-enter pb-5 pl-[56px] sm:pl-[72px] pr-5 sm:pr-6">
                        <p className="cv-reading-text text-base text-[#2D313B] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            12. CIERRE EMOCIONAL CRIOLLO CON GUARDA PAMPA Y CTA DORADO
           ============================================================ */}
        <section className="cv-section-pad relative py-20 sm:py-28 px-5 sm:px-8 text-center flex items-center justify-center min-h-[580px] overflow-hidden bg-[#000000] border-t border-[#CFA052]/25">
          <img
            src={COURSE_CONFIG.heroBackdropImage}
            alt=""
            aria-hidden="true"
            width={1600}
            height={1067}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[center_35%] opacity-14 pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.76) 50%, #000000 100%)',
            }}
          />

          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="cv-orb-gold absolute -top-16 left-[12%] w-[320px] h-[320px] rounded-full opacity-80" />
            <div className="cv-orb-blue absolute -bottom-20 right-[10%] w-[340px] h-[340px] rounded-full opacity-75" />
            <span
              className="cv-spark hidden sm:block absolute bottom-[18%] left-[20%] w-1.5 h-1.5"
              style={{ '--cv-spark-dur': '9s', '--cv-spark-delay': '0.5s' } as React.CSSProperties}
            />
            <span
              className="cv-spark hidden sm:block absolute bottom-[24%] right-[22%] w-1 h-1"
              style={{ '--cv-spark-dur': '10.8s', '--cv-spark-delay': '2.4s' } as React.CSSProperties}
            />
            <span
              className="cv-spark hidden sm:block absolute bottom-[14%] left-[48%] w-2 h-2"
              style={{ '--cv-spark-dur': '8.8s', '--cv-spark-delay': '4.1s' } as React.CSSProperties}
            />
          </div>

          <div data-cv-reveal="" className="relative z-10 max-w-[820px] mx-auto w-full">
            <img
              src="/logo.png"
              onError={(e) => {
                e.currentTarget.src = 'https://i.imgur.com/cbCrHDB.png';
              }}
              alt="Escudo Academia de Esgrima Criolla"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="w-16 h-16 mx-auto mb-4 object-contain drop-shadow-[0_6px_18px_rgba(207,160,82,0.3)]"
            />

            <div className="guardapampa-sutil-dark max-w-xs mx-auto mb-5" aria-hidden="true" />

            <p className="text-xs sm:text-sm font-bold text-[#DFB264] mb-3">
              Acceso inmediato · De por vida
            </p>

            <h2
              className="font-criolloDisplay font-bold uppercase text-[clamp(40px,9.5vw,72px)] leading-[0.94] text-[#F5F6F8]"
              style={{ textWrap: 'balance' }}
            >
              TU PRIMER PASO COMO{' '}
              <em className="font-criolloSerif italic font-semibold normal-case text-[#E2B665]">
                visteador
              </em>{' '}
              EMPIEZA HOY
            </h2>

            <p className="cv-reading-text text-base sm:text-lg text-[#DCE0E8] max-w-xl mx-auto mt-5 leading-relaxed">
              Entrená el manejo del facón y el poncho desde tu casa con el método paso a paso del Maestro Jorge Prina.
            </p>

            <strong className="block font-criolloDisplay text-5xl font-bold text-[#E2B665] mt-6 mb-5 leading-none tabular-nums">
              {COURSE_CONFIG.precioBasicaArs}{' '}
              <small className="cv-dark-muted font-sans text-sm font-semibold text-[#A6ABB8]">
                ARS (Básica) · {COURSE_CONFIG.precioKitArs} (con Kit)
              </small>
            </strong>

            <div className="max-w-[520px] mx-auto space-y-3.5">
              <button
                type="button"
                onClick={() => handleScrollToPrices('Cierre CTA')}
                className="cv-cta group shine-effect clip-facon w-full min-h-[58px] px-6 py-4 bg-gradient-to-r from-[#C89646] via-[#DFB264] to-[#C89646] hover:brightness-105 active:scale-[0.99] text-[#000000] font-sans text-base font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_12px_34px_rgba(207,160,82,0.35)] transition-all cursor-pointer"
              >
                <span className="whitespace-nowrap">Quiero empezar ahora</span>
                <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.4} />
              </button>

              <a
                href={COURSE_CONFIG.linkWhatsappSoporte}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-cta cv-surface-dark hover:border-[#E2B665] w-full min-h-[52px] px-6 py-3.5 text-[#F5F6F8] font-sans text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 transition-all"
              >
                <MessageCircle className="w-5 h-5 text-[#E2B665] shrink-0" />
                <span>Tengo una duda</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER COMPACTO */}
      <footer className="cv-footer cv-section-pad border-t border-[#CFA052]/18 bg-[#000000] px-5 py-9 pb-28 sm:pb-10">
        <div className="max-w-[1140px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <strong className="font-criolloDisplay text-2xl font-bold uppercase tracking-wide text-[#F5F6F8]">
            ACADEMIA DE ESGRIMA <span className="text-[#E2B665]">CRIOLLA</span>
          </strong>
          <p className="cv-dark-muted text-xs text-[#8F96A6]">
            © 2026 Academia de Esgrima Criolla — Maestro Jorge Prina. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* ============================================================
          BARRA DE COMPRA FIJA ABAJO (SE OCULTA AL VER PRECIOS)
         ============================================================ */}
      {!isPricesVisible && (
        <div
          className="cv-sticky-bar fixed bottom-0 left-0 right-0 z-50 border-t border-[#CFA052]/35 bg-[#000000]/95 backdrop-blur-md px-3.5 py-2.5 shadow-[0_-12px_30px_rgba(0,0,0,0.75)]"
          style={{ paddingBottom: 'max(0.6rem, env(safe-area-inset-bottom))' }}
        >
          <div className="cv-sticky-bar-inner max-w-[940px] mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="min-w-0">
              <span className="block text-[11px] font-semibold text-[#DFB264] truncate">
                Acceso de por vida · Desde
              </span>
              <strong className="cv-sticky-price block font-criolloDisplay text-2xl font-bold text-[#F5F6F8] leading-none tabular-nums truncate">
                {COURSE_CONFIG.precioBasicaArs} ARS
              </strong>
            </div>

            <button
              type="button"
              onClick={() => handleScrollToPrices('Sticky Bar CTA')}
              className="cv-sticky-cta clip-facon min-h-[48px] px-4 sm:px-5 py-2.5 bg-gradient-to-r from-[#C89646] via-[#DFB264] to-[#C89646] hover:brightness-105 active:scale-[0.98] text-[#000000] font-sans text-xs sm:text-sm font-extrabold tracking-wide inline-flex items-center justify-center gap-2 transition-all shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>Quiero empezar ahora</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// PANTALLA / MODAL DE CONFIRMACIÓN DE PAGO (?pago=aprobado)
// ============================================================================
interface PaymentApprovedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentApprovedModal: React.FC<PaymentApprovedModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-[#000000]/92 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-approved-title"
    >
      <div
        className="cv-modal-sheet relative w-full max-w-xl max-h-[92dvh] overflow-y-auto bg-gradient-to-b from-[#171A22] via-[#12151C] to-[#0D1016] border-t sm:border border-[#CFA052]/60 rounded-t-xl sm:rounded-none sm:clip-facon-lg shadow-[0_30px_80px_rgba(0,0,0,0.82)] text-[#F5F6F8] font-sans"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 bg-[#CFA052]/35 rounded-full" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar confirmación"
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A6ABB8] hover:text-[#F5F6F8] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-4 bg-[#CFA052]/15 border border-[#CFA052] flex items-center justify-center">
            <Check className="w-8 h-8 text-[#E2B665]" strokeWidth={2.5} />
          </div>

          <p className="text-xs font-bold tracking-wide text-[#DFB264] mb-2">
            Pago aprobado
          </p>

          <h2
            id="payment-approved-title"
            className="font-criolloDisplay text-3xl sm:text-4xl font-bold uppercase text-[#F5F6F8] leading-[1.02] mb-4"
            style={{ textWrap: 'balance' }}
          >
            ¡Inscripción confirmada! Bienvenido a{' '}
            <span className="font-criolloSerif italic normal-case text-[#E2B665]">
              De Cero a Visteador
            </span>
            .
          </h2>

          <p className="text-base text-[#DCE0E8] leading-relaxed mb-4">
            En los próximos 2 minutos vas a recibir un correo automático con tu acceso al curso y a nuestra comunidad privada en Skool (revisá también las carpetas de Spam o Promociones).
          </p>

          <div className="bg-[#0B0E14] border border-[#CFA052]/50 px-4 py-3 mb-4 flex items-center justify-center gap-2.5 text-left sm:text-center">
            <Mail className="w-5 h-5 text-[#E2B665] flex-shrink-0" />
            <p className="text-base font-bold text-[#F5F6F8]">
              Importante: ingresá a Skool con el mismo email con el que realizaste tu inscripción.
            </p>
          </div>

          <div className="bg-[#102030] border border-[#5899CC]/70 p-4 mb-5 text-left">
            <p className="font-criolloDisplay text-xl font-bold uppercase text-[#98C8EE] flex items-center gap-2 mb-1">
              <Package className="w-5 h-5 shrink-0 text-[#E2B665]" />
              <span>¿Elegiste la opción completa de {COURSE_CONFIG.precioKitArs} con Kit y Libro Digital?</span>
            </p>
            <p className="text-base text-[#D7DBE4] leading-relaxed">
              Escribinos por WhatsApp con tu nombre para indicarnos tu <strong className="text-[#F5F6F8]">talle de remera</strong>, los <strong className="text-[#F5F6F8]">datos de envío gratis</strong> dentro de Argentina y recibir tu copia del libro digital <strong className="text-[#E2B665]">«Esgrima Criolla y otras yerbas...»</strong>.
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href={COURSE_CONFIG.linkWhatsappSoporte}
              target="_blank"
              rel="noopener noreferrer"
              className="clip-facon w-full min-h-[54px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-[#C89646] via-[#DFB264] to-[#C89646] hover:brightness-105 text-[#000000] font-sans text-sm sm:text-base font-extrabold tracking-wide transition-all leading-snug"
            >
              <MessageCircle className="w-5 h-5 flex-shrink-0" />
              <span>Coordinar envío / talle o consultar acceso por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] py-2 text-sm font-semibold text-[#A6ABB8] hover:text-[#F5F6F8] transition-colors cursor-pointer"
            >
              Cerrar aviso
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CursoVisteador;
