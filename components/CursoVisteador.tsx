import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Mail,
  X,
  Play,
  Package,
  Truck,
  CreditCard,
  Smartphone,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

// ============================================================================
// CONFIGURACIÓN EDITABLE DEL CURSO "DE CERO A VISTEADOR"
// Reemplazá estos valores con tus enlaces reales, video, bio y testimonios.
// No requiere backend ni claves privadas.
// ============================================================================
export const COURSE_COVER_IMAGE = '/logo.png';

export const COURSE_CONFIG = {
  // Video vertical de presentación (9:16) en el Hero
  // Podés poner un link a un archivo .mp4 o un link embed de YouTube Shorts (ej: 'https://www.youtube.com/embed/TU_ID')
  videoPresentacionUrl: '',
  videoPosterImage: 'https://i.imgur.com/s65N47d.jpeg',
  portadaImagen: COURSE_COVER_IMAGE,

  // Precios y Links de Pago — Argentina (Mercado Pago)
  precioBasicaArs: '$116.000',
  linkMercadoPagoBasica: 'https://mpago.la/TU-LINK-BASICA-AQUI',

  precioKitArs: '$160.000',
  valorSeparadoKitArs: '$195.000',
  ahorroKitArs: '$35.000',
  linkMercadoPagoKit: 'https://mpago.la/TU-LINK-KIT-AQUI',

  cuotasTexto: 'o en cuotas con Mercado Pago',

  // Precio y Link de Pago — Exterior (PayPal / Tarjeta Internacional)
  precioUsd: 'US$ 97',
  linkPayPal: 'https://www.paypal.com/ncp/payment/TU-LINK-AQUI',

  // WhatsApp para dudas o coordinar talle y envío del Kit
  linkWhatsappSoporte:
    'https://api.whatsapp.com/send?phone=5492216246179&text=' +
    encodeURIComponent('¡Buenas y Santas! Tengo una duda sobre el curso online De Cero a Visteador.'),

  // IDs de seguimiento (Dejar vacíos hasta activar campañas)
  metaPixelId: '', // Ej: '123456789012345'
  gaMeasurementId: '', // Ej: 'G-XXXXXXXXXX'

  // Datos de prueba rápida (Sección 2)
  metricasConfianza: [
    { valor: '+500', etiqueta: 'Alumnos formados' },
    { valor: '+12 países', etiqueta: 'Alumnos en el mundo' },
    { valor: '8 sedes', etiqueta: 'En toda Argentina' },
    { valor: 'De por vida', etiqueta: 'Acceso sin vencimiento' },
  ],

  // Resumen superior del temario (Sección 6)
  resumenTemario: '36 clases en video · 8 horas de práctica · Acceso de por vida · A tu ritmo',

  // Trayectoria en 3 líneas del Maestro Jorge Prina (Sección 5 — [COMPLETAR])
  maestroFoto: 'https://i.imgur.com/pTL2uLq.png',
  maestroLineas: [
    'Maestro fundador de la Academia de Esgrima Criolla "Buenas y Santas", con décadas dedicadas al rescate, investigación y enseñanza del combate gaucho. [COMPLETAR AÑOS DE TRAYECTORIA]',
    'Forma instructores y alumnos en 8 sedes presenciales de Argentina y lidera la difusión internacional de nuestro arte marcial criollo.',
    'Impulsor de los Juegos Gauchos y autor de investigaciones históricas sobre el uso real del facón, el poncho y las armas tradicionales.',
  ],

  // Testimonios de ejemplo claramente marcados como [EDITAR] (Sección 7)
  testimonios: [
    {
      id: 't1',
      nombre: 'Martín G. [EDITAR]',
      pais: 'Córdoba, Argentina [EDITAR]',
      frase:
        '"No tenía ninguna sede cerca y con los videos del Maestro aprendí desde cómo agarrar el facón hasta usar el poncho con soltura en el patio de casa." [EDITAR]',
      imagen: 'https://i.imgur.com/tQQRD6x.jpeg',
      tipoMedia: 'Video corto · 0:38 [EDITAR]',
    },
    {
      id: 't2',
      nombre: 'Lucas R. [EDITAR]',
      pais: 'Madrid, España [EDITAR]',
      frase:
        '"Vivo afuera hace años y este curso me permitió conectar con nuestras raíces gauchas. Las prácticas guiadas son clarísimas aunque empieces de cero." [EDITAR]',
      imagen: 'https://i.imgur.com/d8AbAg9.jpeg',
      tipoMedia: 'Alumno online [EDITAR]',
    },
    {
      id: 't3',
      nombre: 'Santiago P. [EDITAR]',
      pais: 'Buenos Aires, Argentina [EDITAR]',
      frase:
        '"Pedí la opción con el cuchillo de entrenamiento y la remera. Me llegó gratis a casa y hoy entreno todas las semanas a mi propio ritmo." [EDITAR]',
      imagen: 'https://i.imgur.com/0xAYDbQ.jpeg',
      tipoMedia: 'Pack Curso + Kit [EDITAR]',
    },
  ],
} as const;

// ============================================================================
// FUNCIÓN DE SEGUIMIENTO DE CONVERSIÓN (Meta Pixel + Google Analytics 4)
// Se ejecuta en cada clic a un botón de compra o inscripción.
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
        value: value ?? 116000,
        currency,
      });
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'begin_checkout', {
        event_label: `${planName} (${actionName})`,
        currency,
        value: value ?? 116000,
        items: [
          {
            item_name: `De Cero a Visteador - ${planName}`,
            price: value ?? 116000,
            quantity: 1,
          },
        ],
      });
    }
  } catch {
    // No bloquear la compra si un bloqueador de anuncios intercepta el pixel
  }
};

// ============================================================================
// DATOS DEL CURSO (SECCIONES 3, 4, 6 Y 11)
// ============================================================================
const PARA_QUIEN_ES = [
  'Empezás totalmente desde cero y querés un método claro, seguro y paso a paso.',
  'No tenés una academia o sede de Esgrima Criolla cerca de donde vivís.',
  'Vivís fuera de Argentina y querés aprender nuestro arte marcial criollo desde tu casa.',
  'Querés conectar de verdad con la tradición, la historia y la destreza del gaucho.',
];

const LO_QUE_VAS_A_LOGRAR = [
  'Voy a poder empuñar el facón con firmeza, pararme en guardia criolla y desplazarme con equilibrio.',
  'Voy a poder ejecutar tiros de punta, hacha, achures, planazos y combinaciones fluidas sin trabarme.',
  'Voy a poder enrollar y usar el poncho como defensa activa para cubrirme, desviar ataques y responder.',
  'Voy a poder esquivar, medir los tiempos del duelo criollo y aplicar la táctica real de un visteo.',
  'Voy a poder entrenar en mi casa con prácticas guiadas y acondicionamiento físico criollo.',
];

interface CourseModule {
  id: string;
  label: string;
  title: string;
  outcome: string;
  details: string;
  isBonus?: boolean;
}

const COURSE_MODULES: CourseModule[] = [
  {
    id: 'intro',
    label: 'Introducción',
    title: 'Bienvenida, equipo de práctica en casa e historia',
    outcome: 'Vas a preparar tus elementos seguros para practicar en casa y conocer la historia real de la Esgrima Criolla.',
    details: 'Bienvenida al sistema, qué usar para entrenar seguro sin gastar de más y raíces históricas de nuestro arte marcial.',
  },
  {
    id: 'm1',
    label: 'Módulo 1',
    title: 'El Hierro, la Postura y el Paso',
    outcome: 'Vas a dominar el empuñe criollo, la guardia base, el desenvaine y el desplazamiento con compás en cruz.',
    details: 'Partes del cuchillo, agarre firme, postura de equilibrio, pasos criollos y práctica guiada paso a paso.',
  },
  {
    id: 'm2',
    label: 'Módulo 2',
    title: 'Cómo Pegar',
    outcome: 'Vas a ejecutar con técnica limpia el tiro de punta, tiro de hacha, achure, picotazo, planazo y cintarazo.',
    details: 'Mecánica de corte correcta, ángulos de entrada y práctica guiada para ganar precisión desde el primer día.',
  },
  {
    id: 'm3',
    label: 'Módulo 3',
    title: 'Fluidez de Mano y Combinaciones',
    outcome: 'Vas a soltar la mano con molinetes, dobletes, tripletes y completar la Serie Primera y la Serie La Viborita.',
    details: 'Molinetes internos y externos, encadenamiento fluido de golpes y práctica guiada de las dos series tradicionales.',
  },
  {
    id: 'm4',
    label: 'Módulo 4',
    title: 'El Poncho',
    outcome: 'Vas a enrollar el poncho en tu brazo y usarlo como escudo activo para defenderte, flequear, mantear y pisar.',
    details: 'Enrolle básico y medio, guardia combinada de poncho y facón, defensa activa, flecazo, manteada, enterrada y práctica guiada.',
  },
  {
    id: 'm5',
    label: 'Módulo 5',
    title: 'El Visteo y las Destrezas de Esquive',
    outcome: 'Vas a sacar el cuerpo de la línea de ataque con esquives de tronco y cabeza, barridas, saltos criollos, topada y retirada.',
    details: 'Lectura de distancia, movilidad defensiva, entrada en topada y salida limpia fuera de alcance.',
  },
  {
    id: 'm6',
    label: 'Módulo 6 · Teórico',
    title: 'Técnica, Táctica y Estrategia',
    outcome: 'Vas a entender la mentalidad del visteador, el manejo de los tiempos y qué errores no cometer jamás en un visteo.',
    details: 'Tipos de ataque, tiempos del duelo, el principio "cada cuchillo para cada pelea" y criterio táctico.',
  },
  {
    id: 'bonus',
    label: 'Bonus Incluido',
    title: 'Acondicionamiento, Legislación, Primeros Auxilios + Libro Digital',
    outcome: 'Vas a entrenar tu físico en casa, conocer la ley argentina vigente, saber actuar ante heridas y recibir el Libro Digital.',
    details: 'Rutina de preparación física criolla, marco legal sobre portación en Argentina, primeros auxilios y Libro Digital de regalo.',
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
      'Sí, tenemos alumnos entrenando en más de 12 países. Si vivís en el exterior podés inscribirte con la opción internacional en dólares por PayPal o tarjeta y accedés al instante.',
  },
  {
    question: '¿Cómo sé si lo estoy haciendo bien sin un maestro?',
    answer:
      'Cada módulo muestra los movimientos desde distintos ángulos, marca los errores más comunes para que los evites y cierra con una práctica guiada para que entrenes a la par del Maestro Jorge Prina.',
  },
  {
    question: '¿Cuánto dura el acceso?',
    answer:
      'El acceso es de por vida. Pagás una sola vez y podés ver y repetir todas las clases cuando quieras, sin suscripciones mensuales ni fecha de vencimiento.',
  },
  {
    question: '¿Cómo llega el kit?',
    answer:
      'Si elegís la opción de $160.000 ARS (Curso + Kit), apenas se acredita tu pago coordinamos tu talle de remera y te despachamos el cuchillo de entrenamiento y la remera con envío gratis a cualquier punto de Argentina.',
  },
  {
    question: '¿Puedo pagar en cuotas?',
    answer:
      'Sí. Desde Argentina podés abonar con todas las tarjetas de crédito en cuotas a través de Mercado Pago, además de débito o dinero en cuenta.',
  },
];

interface CursoVisteadorProps {
  onBack: () => void;
}

const CursoVisteador: React.FC<CursoVisteadorProps> = ({ onBack }) => {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [openModuleId, setOpenModuleId] = useState<string | null>('intro');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isPricesVisible, setIsPricesVisible] = useState(false);

  const preciosRef = useRef<HTMLElement | null>(null);
  const recorridoRef = useRef<HTMLElement | null>(null);
  const testimoniosScrollRef = useRef<HTMLDivElement | null>(null);

  // Actualizar título y meta descripción orientados 100% a la venta
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Curso online de Esgrima Criolla | De Cero a Visteador';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  // Ocultar la barra fija inferior cuando ya se ve la sección de precios
  useEffect(() => {
    const pricesEl = preciosRef.current;
    if (!pricesEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsPricesVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(pricesEl);
    return () => observer.disconnect();
  }, []);

  const handleScrollToPrices = (sourceLabel: string) => {
    trackPurchaseClick(sourceLabel, 'Scroll a Precios', 160000, 'ARS');
    preciosRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollToRecorrido = () => {
    recorridoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollTestimonios = (direction: 'prev' | 'next') => {
    const container = testimoniosScrollRef.current;
    if (!container) return;
    const step = container.clientWidth * 0.85;
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const hasCustomVideo = Boolean(COURSE_CONFIG.videoPresentacionUrl.trim());
  const isYoutubeEmbed =
    hasCustomVideo &&
    (COURSE_CONFIG.videoPresentacionUrl.includes('youtube.com/embed') ||
      COURSE_CONFIG.videoPresentacionUrl.includes('youtu.be'));

  return (
    <div className="min-h-screen bg-[#16120E] text-[#F2EFE9] font-sans text-base selection:bg-[#2B6592] selection:text-[#F2EFE9] pb-28 relative z-20">
      {/* ============================================================
          CABECERA MÍNIMA SIN DISTRACCIONES (SOLO LOGO + VOLVER)
         ============================================================ */}
      <header className="sticky top-0 z-40 bg-[#16120E]/95 backdrop-blur-md border-b border-[#D4AA6A]/15">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/logo.png"
              onError={(e) => {
                e.currentTarget.src = 'https://i.imgur.com/cbCrHDB.png';
              }}
              alt="Logo Academia de Esgrima Criolla Buenas y Santas"
              className="w-10 h-10 object-contain shrink-0"
            />
            <div className="truncate">
              <p className="font-display text-sm sm:text-base font-bold text-[#F2EFE9] leading-tight truncate">
                Esgrima Criolla
              </p>
              <p className="text-xs text-[#D4AA6A] leading-tight truncate">
                Maestro Jorge Prina
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#D6D0C4] hover:text-[#F2EFE9] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4AA6A]" />
            <span>Sitio principal</span>
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* ============================================================
            1. HERO (ORIENTADO AL RESULTADO + VIDEO VERTICAL 9:16)
           ============================================================ */}
        <section className="pt-7 pb-12 border-b border-[#D4AA6A]/15">
          <div className="space-y-5">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#78B7E8] uppercase">
              Curso online · Desde cero
            </p>

            <h1
              className="font-display text-[2rem] sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#F2EFE9]"
              style={{ textWrap: 'balance' }}
            >
              Aprendé a manejar el facón y el poncho como un gaucho, desde tu casa
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#E6E0D6]">
              Un <strong className="text-[#D4AA6A] font-semibold">visteador</strong> es quien domina el arte argentino de medir la distancia, cubrirse con el poncho y manejar el hierro con templanza y precisión.
            </p>

            {/* Reproductor / Espacio para Video Vertical (9:16) con Poster y Botón de Play */}
            <div className="pt-1">
              <div className="mx-auto w-full max-w-[320px] sm:max-w-[340px] rounded-2xl overflow-hidden bg-[#1C1E21] border-2 border-[#2B6592]/75 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="relative aspect-[9/16] w-full bg-[#111315]">
                  {isPlayingVideo && hasCustomVideo ? (
                    isYoutubeEmbed ? (
                      <iframe
                        src={`${COURSE_CONFIG.videoPresentacionUrl}?autoplay=1&rel=0`}
                        title="Presentación del curso De Cero a Visteador"
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        src={COURSE_CONFIG.videoPresentacionUrl}
                        poster={COURSE_CONFIG.videoPosterImage}
                        controls
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (hasCustomVideo) {
                          setIsPlayingVideo(true);
                        } else {
                          handleScrollToRecorrido();
                        }
                      }}
                      aria-label="Reproducir video de presentación del curso"
                      className="group relative w-full h-full flex flex-col items-center justify-between p-5 text-center cursor-pointer"
                    >
                      <img
                        src={COURSE_CONFIG.videoPosterImage}
                        alt="Maestro Jorge Prina enseñando Esgrima Criolla"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111315] via-[#111315]/35 to-[#111315]/60" />

                      <div className="relative z-10 w-full flex items-center justify-between text-xs font-semibold text-[#F2EFE9]/90">
                        <span className="text-[#78B7E8]">De Cero a Visteador</span>
                        <span>Maestro Jorge Prina</span>
                      </div>

                      {/* Botón de Play central */}
                      <div className="relative z-10 flex flex-col items-center gap-3">
                        <div className="w-20 h-20 rounded-full bg-[#2B6592] group-hover:bg-[#3577AA] border-2 border-[#F2EFE9]/80 flex items-center justify-center shadow-[0_0_35px_rgba(43,101,146,0.75)] group-active:scale-95 transition-all">
                          <Play className="w-9 h-9 text-[#F2EFE9] fill-current ml-1" />
                        </div>
                        <span className="font-display text-sm font-bold text-[#F2EFE9] bg-[#16120E]/85 px-3.5 py-1.5 rounded-md border border-[#D4AA6A]/40">
                          Mirar presentación
                        </span>
                      </div>

                      <div className="relative z-10 w-full text-left">
                        <p className="font-display text-lg font-bold text-[#F2EFE9] leading-snug">
                          El sistema completo paso a paso desde cero
                        </p>
                        <p className="text-sm text-[#D6D0C4] mt-0.5">
                          Entrená a tu ritmo desde el celular o la compu
                        </p>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* CTA #1: Quiero empezar ahora + Ver qué incluye */}
            <div className="pt-3 space-y-3">
              <button
                type="button"
                onClick={() => handleScrollToPrices('Hero CTA')}
                className="w-full min-h-[56px] px-6 py-4 bg-[#2B6592] hover:bg-[#3577AA] active:scale-[0.99] text-[#F2EFE9] font-display text-lg font-bold rounded-xl shadow-[0_12px_30px_rgba(43,101,146,0.4)] transition-all cursor-pointer"
              >
                Quiero empezar ahora
              </button>

              <button
                type="button"
                onClick={handleScrollToRecorrido}
                className="w-full min-h-[52px] px-6 py-3.5 bg-[#221E1A] hover:bg-[#2C2621] text-[#F2EFE9] font-display text-base font-semibold rounded-xl border border-[#D4AA6A]/35 transition-colors cursor-pointer"
              >
                Ver qué incluye
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. PRUEBA RÁPIDA (FRANJA DE 4 DATOS DE CONFIANZA)
           ============================================================ */}
        <section className="py-8 border-b border-[#D4AA6A]/15" aria-label="Datos de respaldo de la academia">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {COURSE_CONFIG.metricasConfianza.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#221E1A] border border-[#D4AA6A]/25 rounded-xl p-4 text-center"
              >
                <p className="font-display text-xl sm:text-2xl font-extrabold text-[#D4AA6A] tabular-nums">
                  {item.valor}
                </p>
                <p className="text-sm text-[#E6E0D6] mt-1 leading-snug">
                  {item.etiqueta}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            3. PARA QUIÉN ES
           ============================================================ */}
        <section className="py-12 border-b border-[#D4AA6A]/15">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9] mb-3">
            ¿Para quién es este curso?
          </h2>
          <p className="text-base text-[#DCD6CC] leading-relaxed mb-6">
            Armamos esta formación pensando en vos si te identificás con alguno de estos casos:
          </p>

          <ul className="space-y-4 mb-6">
            {PARA_QUIEN_ES.map((item, idx) => (
              <li
                key={idx}
                className="bg-[#221E1A] border border-[#2B6592]/40 rounded-xl p-4 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-6 h-6 text-[#78B7E8] shrink-0 mt-0.5" />
                <span className="text-base text-[#F2EFE9] leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="bg-[#221E1A] border border-[#D4AA6A]/45 rounded-xl p-4 text-center">
            <p className="font-display text-base sm:text-lg font-bold text-[#D4AA6A]">
              No necesitás experiencia previa ni equipo especial para empezar.
            </p>
          </div>
        </section>

        {/* ============================================================
            4. LO QUE VAS A LOGRAR (EN PRIMERA PERSONA + CTA #2)
           ============================================================ */}
        <section className="py-12 border-b border-[#D4AA6A]/15">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9] mb-3">
            Lo que vas a lograr al terminar
          </h2>
          <p className="text-base text-[#DCD6CC] leading-relaxed mb-6">
            Paso a paso, vas a pasar de no haber agarrado nunca un facón a decir con seguridad:
          </p>

          <div className="space-y-3.5 mb-8">
            {LO_QUE_VAS_A_LOGRAR.map((logro, idx) => (
              <div
                key={idx}
                className="bg-[#1C1E21] border border-[#F2EFE9]/12 rounded-xl p-4 sm:p-5 flex items-start gap-3.5"
              >
                <span className="w-7 h-7 rounded-lg bg-[#2B6592] text-[#F2EFE9] font-display text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {idx + 1}
                </span>
                <p className="text-base text-[#F2EFE9] leading-relaxed font-medium">
                  "{logro}"
                </p>
              </div>
            ))}
          </div>

          {/* CTA #2: Después de resultados */}
          <button
            type="button"
            onClick={() => handleScrollToPrices('Resultados CTA')}
            className="w-full min-h-[56px] px-6 py-4 bg-[#2B6592] hover:bg-[#3577AA] active:scale-[0.99] text-[#F2EFE9] font-display text-lg font-bold rounded-xl shadow-[0_12px_30px_rgba(43,101,146,0.38)] transition-all cursor-pointer"
          >
            Quiero empezar ahora
          </button>
        </section>

        {/* ============================================================
            5. MAESTRO JORGE PRINA
           ============================================================ */}
        <section className="py-12 border-b border-[#D4AA6A]/15">
          <p className="text-sm font-semibold text-[#D4AA6A] uppercase tracking-wider mb-2">
            Quién te guía en cada clase
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9] mb-6">
            Maestro Jorge Prina
          </h2>

          <div className="bg-[#221E1A] border border-[#D4AA6A]/35 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5 bg-[#16120E] flex items-center justify-center p-6">
                <img
                  src={COURSE_CONFIG.maestroFoto}
                  alt="Maestro Jorge Prina — Director de la Academia de Esgrima Criolla Buenas y Santas"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-44 h-44 sm:w-full sm:h-auto max-h-64 object-contain rounded-xl"
                />
              </div>

              <div className="sm:col-span-7 p-5 sm:p-7 flex flex-col justify-center space-y-3.5">
                {COURSE_CONFIG.maestroLineas.map((linea, idx) => (
                  <p key={idx} className="text-base text-[#E6E0D6] leading-relaxed">
                    {linea}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            6. RECORRIDO DEL CURSO (ACORDEÓN CON LO QUE VAS A LOGRAR)
           ============================================================ */}
        <section ref={recorridoRef} id="recorrido-visteador" className="py-12 border-b border-[#D4AA6A]/15 scroll-mt-20">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9] mb-2">
            Recorrido del curso
          </h2>
          <p className="text-base text-[#DCD6CC] leading-relaxed mb-4">
            Tocá cada módulo para ver qué vas a poder hacer al terminarlo:
          </p>

          {/* Barra superior de resumen del temario */}
          <div className="bg-[#221E1A] border border-[#2B6592]/55 rounded-xl px-4 py-3.5 mb-5">
            <p className="font-display text-sm sm:text-base font-semibold text-[#9BD0FA] text-center">
              {COURSE_CONFIG.resumenTemario}
            </p>
          </div>

          <div className="space-y-3">
            {COURSE_MODULES.map((mod) => {
              const isOpen = openModuleId === mod.id;
              const isBonus = Boolean(mod.isBonus);

              return (
                <div
                  key={mod.id}
                  className={`rounded-xl border transition-colors overflow-hidden ${
                    isBonus
                      ? isOpen
                        ? 'bg-[#25201A] border-[#D4AA6A]'
                        : 'bg-[#221E1A] border-[#6E4726]'
                      : isOpen
                        ? 'bg-[#1F2429] border-[#2B6592]'
                        : 'bg-[#1C1E21] border-[#F2EFE9]/15'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                    className="w-full min-h-[68px] px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3.5 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span
                        className={`block text-xs sm:text-sm font-bold uppercase tracking-wide mb-0.5 ${
                          isBonus ? 'text-[#D4AA6A]' : 'text-[#78B7E8]'
                        }`}
                      >
                        {mod.label}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2EFE9] leading-snug">
                        {mod.title}
                      </h3>
                      <p className="text-base text-[#DCD6CC] mt-1 leading-relaxed">
                        {mod.outcome}
                      </p>
                    </div>

                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-[#2B6592] border-[#2B6592] text-[#F2EFE9] rotate-180'
                          : 'border-[#F2EFE9]/25 text-[#D6D0C4]'
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-[#F2EFE9]/10">
                      <p className="text-base text-[#E6E0D6] leading-relaxed">
                        <strong className="text-[#F2EFE9] font-semibold">Incluye: </strong>
                        {mod.details}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            7. TESTIMONIOS (CARRUSEL DESLIZABLE — DATOS [EDITAR])
           ============================================================ */}
        <section className="py-12 border-b border-[#D4AA6A]/15">
          <div className="flex items-end justify-between gap-3 mb-5">
            <div>
              <p className="text-sm font-semibold text-[#D4AA6A] uppercase tracking-wider mb-1">
                Alumnos reales
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9]">
                Lo que dicen quienes ya entrenan
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollTestimonios('prev')}
                aria-label="Testimonio anterior"
                className="w-11 h-11 rounded-xl bg-[#221E1A] border border-[#D4AA6A]/35 text-[#D4AA6A] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTestimonios('next')}
                aria-label="Siguiente testimonio"
                className="w-11 h-11 rounded-xl bg-[#221E1A] border border-[#D4AA6A]/35 text-[#D4AA6A] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={testimoniosScrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {COURSE_CONFIG.testimonios.map((testimonio) => (
              <article
                key={testimonio.id}
                className="snap-center shrink-0 w-[86%] sm:w-[320px] bg-[#221E1A] border border-[#D4AA6A]/30 rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-[#111315] overflow-hidden">
                    <img
                      src={testimonio.imagen}
                      alt={`Testimonio de ${testimonio.nombre}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#221E1A] via-transparent to-black/30" />
                    <span className="absolute bottom-3 left-3 text-xs font-semibold text-[#D4AA6A] bg-[#16120E]/90 px-2.5 py-1 rounded-md border border-[#D4AA6A]/30">
                      {testimonio.tipoMedia}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-base text-[#F2EFE9] leading-relaxed">
                      {testimonio.frase}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#F2EFE9]/10">
                  <p className="font-display text-base font-bold text-[#F2EFE9]">
                    {testimonio.nombre}
                  </p>
                  <p className="text-sm text-[#D4AA6A]">
                    {testimonio.pais}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ============================================================
            8. CÓMO FUNCIONA (3 PASOS ILUSTRADOS)
           ============================================================ */}
        <section className="py-12 border-b border-[#D4AA6A]/15">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9] mb-3">
            ¿Cómo funciona la inscripción?
          </h2>
          <p className="text-base text-[#DCD6CC] leading-relaxed mb-6">
            Empezás en menos de 2 minutos con estos 3 pasos simples:
          </p>

          <div className="space-y-4">
            <div className="bg-[#221E1A] border border-[#2B6592]/45 rounded-xl p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#2B6592]/25 border border-[#2B6592] flex items-center justify-center shrink-0 text-[#78B7E8]">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#78B7E8]">
                  Paso 1
                </p>
                <h3 className="font-display text-lg font-bold text-[#F2EFE9] mt-0.5">
                  Pagás de forma segura
                </h3>
                <p className="text-base text-[#DCD6CC] leading-relaxed mt-1">
                  Elegís acá abajo tu opción con Mercado Pago desde Argentina o PayPal desde el exterior.
                </p>
              </div>
            </div>

            <div className="bg-[#221E1A] border border-[#D4AA6A]/40 rounded-xl p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#6E4726]/30 border border-[#D4AA6A]/60 flex items-center justify-center shrink-0 text-[#D4AA6A]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#D4AA6A]">
                  Paso 2
                </p>
                <h3 className="font-display text-lg font-bold text-[#F2EFE9] mt-0.5">
                  Recibís el acceso por email al instante
                </h3>
                <p className="text-base text-[#DCD6CC] leading-relaxed mt-1">
                  Apenas se acredita el pago, te llega un correo automático con tu entrada al aula y el Libro Digital.
                </p>
              </div>
            </div>

            <div className="bg-[#221E1A] border border-[#2B6592]/45 rounded-xl p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#2B6592]/25 border border-[#2B6592] flex items-center justify-center shrink-0 text-[#78B7E8]">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#78B7E8]">
                  Paso 3
                </p>
                <h3 className="font-display text-lg font-bold text-[#F2EFE9] mt-0.5">
                  Empezás hoy desde tu celular
                </h3>
                <p className="text-base text-[#DCD6CC] leading-relaxed mt-1">
                  Ingresás con tu cuenta de Gmail y mirás las clases a tu ritmo, sin horarios fijos y para siempre.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            9. PRECIOS (DOS TARJETAS APILADAS + TARJETA EXTERIOR)
           ============================================================ */}
        <section ref={preciosRef} id="precios-visteador" className="py-12 border-b border-[#D4AA6A]/15 scroll-mt-20">
          <div className="mb-7">
            <p className="text-sm font-semibold text-[#78B7E8] uppercase tracking-wider mb-1">
              Inscripción inmediata
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F2EFE9] mb-2">
              Elegí tu opción para empezar hoy
            </h2>
            <p className="text-base text-[#DCD6CC] leading-relaxed">
              Un solo pago con acceso de por vida. Sin mensualidades ni costos ocultos.
            </p>
          </div>

          {/* Dos tarjetas apiladas (Full-width mobile-first) */}
          <div className="space-y-6">
            {/* OPCIÓN DESTACADA: CURSO + KIT ($160.000 ARS — MÁS ELEGIDA) */}
            <div className="bg-[#1F2328] border-2 border-[#2B6592] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(43,101,146,0.28)]">
              <div className="bg-[#2B6592] px-5 py-2.5 flex items-center justify-between gap-2">
                <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#F2EFE9] flex items-center gap-1.5">
                  <Package className="w-4 h-4 shrink-0" />
                  <span>MÁS ELEGIDA · CURSO + KIT</span>
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#F5D096]">
                  Envío gratis en Argentina
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9]">
                  Curso + Cuchillo + Remera Oficial
                </h3>

                <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#F2EFE9] tabular-nums">
                    {COURSE_CONFIG.precioKitArs}
                  </span>
                  <span className="text-base font-semibold text-[#D6D0C4]">ARS</span>
                </div>

                <p className="text-sm sm:text-base text-[#9BD0FA] font-medium mt-1">
                  {COURSE_CONFIG.cuotasTexto}
                </p>

                <div className="mt-3 inline-block bg-[#16120E] border border-[#D4AA6A]/50 rounded-lg px-3.5 py-2">
                  <p className="text-sm sm:text-base font-semibold text-[#D4AA6A] tabular-nums">
                    Valor por separado: <span className="line-through opacity-80">{COURSE_CONFIG.valorSeparadoKitArs}</span> · Ahorrás {COURSE_CONFIG.ahorroKitArs}
                  </p>
                </div>

                <ul className="my-6 space-y-3.5 text-base text-[#F2EFE9]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#78B7E8] shrink-0 mt-0.5" />
                    <span>Acceso completo a los 6 módulos e Introducción paso a paso</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#78B7E8] shrink-0 mt-0.5" />
                    <span>Módulo Bonus + Libro Digital de Esgrima Criolla de regalo</span>
                  </li>
                  <li className="flex items-start gap-3 font-semibold text-[#F5D096]">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AA6A] shrink-0 mt-0.5" />
                    <span>Cuchillo de entrenamiento incluido para tus prácticas</span>
                  </li>
                  <li className="flex items-start gap-3 font-semibold text-[#F5D096]">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AA6A] shrink-0 mt-0.5" />
                    <span>Remera oficial de Esgrima Criolla incluida</span>
                  </li>
                  <li className="flex items-start gap-3 font-semibold text-[#9BD0FA]">
                    <Truck className="w-5 h-5 text-[#9BD0FA] shrink-0 mt-0.5" />
                    <span>Envío gratis a domicilio a toda Argentina</span>
                  </li>
                </ul>

                <a
                  href={COURSE_CONFIG.linkMercadoPagoKit}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPurchaseClick('Click MP Kit', 'Curso + Kit', 160000, 'ARS')}
                  className="w-full min-h-[56px] px-6 py-4 bg-[#2B6592] hover:bg-[#3577AA] active:scale-[0.99] text-[#F2EFE9] font-display text-lg font-bold rounded-xl shadow-[0_12px_30px_rgba(43,101,146,0.45)] flex items-center justify-center text-center transition-all"
                >
                  Quiero el curso + kit
                </a>
              </div>
            </div>

            {/* OPCIÓN BÁSICA ($116.000 ARS) */}
            <div className="bg-[#221E1A] border border-[#F2EFE9]/20 rounded-2xl p-5 sm:p-7 shadow-xl">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#78B7E8] mb-1">
                Opción Básica · Solo Curso Online
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9]">
                Curso Online Completo
              </h3>

              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#F2EFE9] tabular-nums">
                  {COURSE_CONFIG.precioBasicaArs}
                </span>
                <span className="text-base font-semibold text-[#D6D0C4]">ARS</span>
              </div>

              <p className="text-sm sm:text-base text-[#D6D0C4] mt-1">
                {COURSE_CONFIG.cuotasTexto}
              </p>

              <ul className="my-6 space-y-3.5 text-base text-[#E6E0D6]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#78B7E8] shrink-0 mt-0.5" />
                  <span>Acceso a los 6 módulos prácticos y teóricos e Introducción</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#78B7E8] shrink-0 mt-0.5" />
                  <span>Módulo Bonus (Acondicionamiento, Legislación y Primeros Auxilios)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#78B7E8] shrink-0 mt-0.5" />
                  <span>Libro Digital de regalo</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#78B7E8] shrink-0 mt-0.5" />
                  <span>Acceso inmediato por email y de por vida</span>
                </li>
              </ul>

              <a
                href={COURSE_CONFIG.linkMercadoPagoBasica}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPurchaseClick('Click MP Basica', 'Opción Básica', 116000, 'ARS')}
                className="w-full min-h-[56px] px-6 py-4 bg-[#16120E] hover:bg-[#2A241E] active:scale-[0.99] text-[#F2EFE9] font-display text-lg font-bold rounded-xl border-2 border-[#2B6592] flex items-center justify-center text-center transition-all"
              >
                Quiero la básica
              </a>
            </div>

            {/* TARJETA EXTERIOR (USD / PAYPAL) */}
            <div className="bg-[#221E1A] border border-[#6E4726] rounded-2xl p-5 sm:p-7">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#D4AA6A] mb-1">
                Alumnos Internacionales
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2EFE9]">
                ¿Te inscribís desde fuera de Argentina?
              </h3>
              <p className="text-base text-[#DCD6CC] leading-relaxed mt-2">
                Accedé al curso online completo (6 módulos + Introducción + Bonus + Libro Digital) desde cualquier país del mundo.
              </p>

              <div className="mt-4 mb-5 flex items-baseline gap-2">
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#D4AA6A] tabular-nums">
                  {COURSE_CONFIG.precioUsd}
                </span>
                <span className="text-sm text-[#D6D0C4]">
                  · Pago único vía PayPal o tarjeta internacional
                </span>
              </div>

              <a
                href={COURSE_CONFIG.linkPayPal}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPurchaseClick('Click PayPal Exterior', 'Curso Exterior USD', 97, 'USD')}
                className="w-full min-h-[54px] px-6 py-3.5 bg-[#16120E] hover:bg-[#2A231C] active:scale-[0.99] text-[#F2EFE9] font-display text-base sm:text-lg font-bold rounded-xl border border-[#D4AA6A]/60 flex items-center justify-center text-center transition-all"
              >
                Inscribirme desde el exterior
              </a>
            </div>
          </div>
        </section>

        {/* ============================================================
            10. GARANTÍA Y PAGO SEGURO
           ============================================================ */}
        <section className="py-10 border-b border-[#D4AA6A]/15">
          <div className="bg-[#221E1A] border border-[#2B6592]/60 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-center text-center sm:text-left gap-5">
            <div className="w-16 h-16 rounded-2xl bg-[#2B6592]/20 border border-[#2B6592] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-9 h-9 text-[#78B7E8]" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F2EFE9]">
                Pago 100% seguro con Mercado Pago o PayPal y acceso automático por email
              </h2>
              <p className="text-base text-[#DCD6CC] leading-relaxed mt-1.5">
                Tu compra está protegida. Apenas se confirma el pago, nuestro sistema te envía automáticamente el acceso al aula virtual y tu Libro Digital sin demoras.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            11. PREGUNTAS FRECUENTES (ACORDEÓN DE 9 PREGUNTAS)
           ============================================================ */}
        <section className="py-12 border-b border-[#D4AA6A]/15">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9] mb-2">
            Preguntas frecuentes
          </h2>
          <p className="text-base text-[#DCD6CC] leading-relaxed mb-6">
            Resolvé cualquier duda antes de dar el paso:
          </p>

          <div className="space-y-3">
            {COURSE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-xl border transition-colors overflow-hidden ${
                    isOpen
                      ? 'bg-[#221E1A] border-[#D4AA6A]/55'
                      : 'bg-[#1C1E21] border-[#F2EFE9]/15'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full min-h-[60px] px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3.5 cursor-pointer"
                  >
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#F2EFE9] leading-snug">
                      {faq.question}
                    </h3>
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-[#D4AA6A] border-[#D4AA6A] text-[#16120E] rotate-180'
                          : 'border-[#F2EFE9]/25 text-[#D6D0C4]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[#F2EFE9]/10">
                      <p className="text-base text-[#E6E0D6] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            12. CIERRE EMOCIONAL (CTA #4 + WHATSAPP SECUNDARIO)
           ============================================================ */}
        <section className="py-12 text-center">
          <img
            src="/logo.png"
            onError={(e) => {
              e.currentTarget.src = 'https://i.imgur.com/cbCrHDB.png';
            }}
            alt="Escudo Academia de Esgrima Criolla"
            loading="lazy"
            decoding="async"
            className="w-16 h-16 mx-auto mb-4 object-contain"
          />

          <h2
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#F2EFE9] leading-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Tu primer paso como visteador empieza hoy
          </h2>

          <p className="text-base sm:text-lg text-[#DCD6CC] max-w-xl mx-auto leading-relaxed mb-7">
            Aprendé a defenderte con el poncho y a manejar el facón desde tu casa con la guía paso a paso del Maestro Jorge Prina.
          </p>

          <div className="space-y-3.5 max-w-md mx-auto">
            <button
              type="button"
              onClick={() => handleScrollToPrices('Cierre CTA')}
              className="w-full min-h-[56px] px-6 py-4 bg-[#2B6592] hover:bg-[#3577AA] active:scale-[0.99] text-[#F2EFE9] font-display text-lg font-bold rounded-xl shadow-[0_12px_30px_rgba(43,101,146,0.45)] transition-all cursor-pointer"
            >
              Quiero empezar ahora
            </button>

            <a
              href={COURSE_CONFIG.linkWhatsappSoporte}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[52px] px-6 py-3.5 bg-[#221E1A] hover:bg-[#2C2621] text-[#F2EFE9] font-display text-base font-semibold rounded-xl border border-[#D4AA6A]/40 flex items-center justify-center gap-2.5 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-[#D4AA6A] shrink-0" />
              <span>Tengo una duda</span>
            </a>
          </div>
        </section>
      </main>

      {/* ============================================================
          BARRA DE COMPRA FIJA ABAJO (SE OCULTA AL VER PRECIOS)
         ============================================================ */}
      {!isPricesVisible && (
        <div
          className="fixed bottom-0 left-0 right-0 z-40 bg-[#16120E]/96 backdrop-blur-md border-t border-[#2B6592]/70 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.75)]"
          style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        >
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[#D6D0C4] truncate">
                Acceso de por vida
              </p>
              <p className="font-display text-base sm:text-lg font-extrabold text-[#F2EFE9] tabular-nums truncate">
                Desde {COURSE_CONFIG.precioBasicaArs} ARS
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleScrollToPrices('Sticky Bar CTA')}
              className="min-h-[48px] px-5 py-2.5 bg-[#2B6592] hover:bg-[#3577AA] active:scale-[0.98] text-[#F2EFE9] font-display text-sm sm:text-base font-bold rounded-xl shadow-[0_6px_20px_rgba(43,101,146,0.45)] transition-all shrink-0 cursor-pointer whitespace-nowrap"
            >
              Quiero empezar ahora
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
      className="fixed inset-0 z-[120] bg-[#121417]/90 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-approved-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[92dvh] overflow-y-auto bg-[#23262A] border-t sm:border border-[#2B6592]/75 rounded-t-2xl sm:rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.65)] text-[#F2EFE9] font-sans"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 bg-[#F2EFE9]/25 rounded-full" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar confirmación"
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#C8C4BC] hover:text-[#F2EFE9] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#2B6592]/20 border border-[#2B6592]/70 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-[#78B7E8]" />
          </div>

          <p className="text-sm font-semibold text-[#78B7E8] mb-1.5">
            Pago aprobado
          </p>

          <h2
            id="payment-approved-title"
            className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9] leading-tight mb-3.5"
            style={{ textWrap: 'balance' }}
          >
            ¡Inscripción confirmada! Bienvenido a De Cero a Visteador.
          </h2>

          <p className="text-base text-[#E4E0D8] leading-relaxed mb-4">
            En los próximos 2 minutos vas a recibir un correo automático con tu acceso al aula y el Libro Digital (revisá también las carpetas de Spam o Promociones).
          </p>

          <div className="bg-[#1C1E21] border border-[#6E4726] rounded-xl px-4 py-3 mb-4 flex items-center justify-center gap-2.5 text-left sm:text-center">
            <Mail className="w-5 h-5 text-[#D4AA6A] flex-shrink-0" />
            <p className="text-base font-semibold text-[#F2EFE9]">
              Importante: ingresá al aula desde una cuenta de Gmail.
            </p>
          </div>

          {/* Aviso para quienes compraron la Opción Curso + Kit ($160.000) */}
          <div className="bg-[#1C1E21] border border-[#2B6592]/60 rounded-xl p-4 mb-5 text-left">
            <p className="font-display text-base font-bold text-[#9BD0FA] flex items-center gap-2 mb-1">
              <Package className="w-5 h-5 shrink-0" />
              <span>¿Elegiste la opción de {COURSE_CONFIG.precioKitArs} con Cuchillo y Remera?</span>
            </p>
            <p className="text-sm sm:text-base text-[#DCD8D0] leading-relaxed">
              Escribinos por WhatsApp con tu nombre para indicarnos tu <strong className="text-[#F2EFE9]">talle de remera</strong> y los <strong className="text-[#F2EFE9]">datos de envío gratis</strong> dentro de Argentina.
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href={COURSE_CONFIG.linkWhatsappSoporte}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[54px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#2B6592] hover:bg-[#3577AA] text-[#F2EFE9] font-display text-base font-bold rounded-xl transition-colors leading-snug"
            >
              <MessageCircle className="w-5 h-5 flex-shrink-0" />
              <span>Coordinar envío / talle o consultar acceso por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] py-2 text-base font-medium text-[#C8C4BC] hover:text-[#F2EFE9] transition-colors cursor-pointer"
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
