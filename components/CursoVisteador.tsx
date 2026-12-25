import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gift,
  GraduationCap,
  Mail,
  MessageCircle,
  Moon,
  Package,
  ShieldCheck,
  Smartphone,
  Snowflake,
  CreditCard,
  Sun,
  Swords,
  Compass,
  Video,
  Wind,
  Zap,
  Dumbbell,
  TreePine,
  Truck,
  X,
} from 'lucide-react';
import { useTheme } from '../services/themeService';
import { MEDIA_ASSETS } from '../data/mediaAssets';

// ============================================================================
// CONFIGURACIÓN EDITABLE DEL CURSO "DE CERO A VISTEADOR"
// Reemplazá estos valores con tus enlaces reales y datos del curso.
// No requiere backend ni claves privadas.
// ============================================================================
export const COURSE_COVER_IMAGE = MEDIA_ASSETS.logo.smallSrc;

export const COURSE_CONFIG = {
  // Imagen destacada de presentación en el Hero (glow fijo + destello en relieve sobre la silueta)
  heroShowcaseImage: MEDIA_ASSETS.cursoShowcase.src,
  heroBackdropImage: MEDIA_ASSETS.visteoDuelo.src,
  portadaImagen: COURSE_COVER_IMAGE,

  // Precios y Links de Pago — Argentina (Mercado Pago)
  // Especial Navidad en Plan Básico: 38,5% OFF ($117.000 → $72.000, ahorro $45.000)
  precioBasicaListaArs: '$117.000',
  precioBasicaArs: '$72.000',
  ahorroBasicaNavidadArs: '$45.000',
  promoNavidadPorcentaje: '38,5% OFF',
  linkMercadoPagoBasica: 'https://mpago.la/29SCCXn',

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

  // WhatsApp para consultar cupo en EL PLAN (pago mensual con Jorge Prina)
  linkWhatsappElPlan:
    'https://api.whatsapp.com/send?phone=5492216246179&text=' +
    encodeURIComponent(
      '¡Buenas y Santas Maestro! Quiero consultar cupo y valor mensual de EL PLAN con Jorge Prina (curso completo, kit, libro incluido y 4 clases personalizadas online por mes).'
    ),

  // IDs de seguimiento (Dejar vacíos hasta activar campañas)
  metaPixelId: '', // Ej: '123456789012345'
  gaMeasurementId: '', // Ej: 'G-XXXXXXXXXX'

  // Datos de prueba rápida (Sección 2)
  metricasConfianza: [
    { valor: '+1000', etiqueta: 'Alumnos formados' },
    { valor: '+12', etiqueta: 'Países entrenando' },
    { valor: '7', etiqueta: 'Sedes en Argentina' },
    { valor: '100%', etiqueta: 'Acceso de por vida' },
  ],

  // Resumen superior del temario (Sección 6)
  resumenTemario: 'Curso en video · 7 niveles progresivos · Acceso de por vida · A tu ritmo',

  // Trayectoria en 3 líneas del Maestro Jorge Prina (Sección 5)
  maestroFoto: MEDIA_ASSETS.maestroJorgePrina.src,
  maestroLineas: [
    'Maestro fundador de la Academia de Esgrima Criolla, con más de 20 años dedicados al rescate, la investigación y la enseñanza del combate gaucho.',
    'Dirige 7 sedes presenciales en Argentina y forma alumnos e instructores que mantienen viva la esgrima criolla dentro y fuera del país.',
    'Impulsor de los Juegos Gauchos y referente histórico en la difusión del manejo real del facón, el poncho y las destrezas criollas.',
  ],
  maestroCredenciales: [
    'Academia de Esgrima Criolla',
    'Más de 20 años de trayectoria',
    '7 Sedes en Argentina',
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
        value: value ?? 72000,
        currency,
      });
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'begin_checkout', {
        event_label: `${planName} (${actionName})`,
        currency,
        value: value ?? 72000,
        items: [
          {
            item_name: `De Cero a Visteador - ${planName}`,
            price: value ?? 72000,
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
// MOTIVOS NAVIDEÑOS INLINE (MUÉRDAGO, GUIRNALDA DE LUCES Y ESFERA DE DESCUENTO)
// ============================================================================
const HollyAccent: React.FC<{ className?: string }> = ({ className = 'w-6 h-5' }) => (
  <svg viewBox="0 0 36 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M17 13C13 6 6 5 2 8C5 11 4 14 2 16C7 17 13 17 17 13Z"
      fill="#1B6B3F"
      stroke="#E8C272"
      strokeWidth="0.9"
    />
    <path
      d="M19 13C23 6 30 5 34 8C31 11 32 14 34 16C29 17 23 17 19 13Z"
      fill="#165334"
      stroke="#E8C272"
      strokeWidth="0.9"
    />
    <circle cx="18" cy="11.5" r="2.7" fill="#DC2626" stroke="#FCE7C8" strokeWidth="0.7" />
    <circle cx="15.3" cy="14.6" r="2.3" fill="#B91C1C" stroke="#FCE7C8" strokeWidth="0.6" />
    <circle cx="20.7" cy="14.6" r="2.3" fill="#B91C1C" stroke="#FCE7C8" strokeWidth="0.6" />
  </svg>
);

const ChristmasLightsGarland: React.FC<{ className?: string; dense?: boolean }> = ({
  className = 'w-full h-7',
  dense = false,
}) => {
  const bulbs = dense
    ? [
        { cx: 28, cy: 13, fill: '#FDE68A', glow: '#F59E0B', delay: '0s', dur: '2.6s' },
        { cx: 76, cy: 20, fill: '#FCA5A5', glow: '#EF4444', delay: '0.5s', dur: '3.1s' },
        { cx: 124, cy: 12, fill: '#86EFAC', glow: '#22C55E', delay: '1.1s', dur: '2.8s' },
        { cx: 172, cy: 21, fill: '#FDE68A', glow: '#F59E0B', delay: '0.3s', dur: '2.9s' },
        { cx: 220, cy: 12, fill: '#FCA5A5', glow: '#EF4444', delay: '1.4s', dur: '3.3s' },
        { cx: 268, cy: 20, fill: '#FDE68A', glow: '#F59E0B', delay: '0.8s', dur: '2.7s' },
        { cx: 316, cy: 13, fill: '#86EFAC', glow: '#22C55E', delay: '0.2s', dur: '3.0s' },
        { cx: 364, cy: 20, fill: '#FCA5A5', glow: '#EF4444', delay: '1.2s', dur: '2.5s' },
      ]
    : [
        { cx: 60, cy: 16, fill: '#FDE68A', glow: '#F59E0B', delay: '0s', dur: '2.8s' },
        { cx: 180, cy: 24, fill: '#FCA5A5', glow: '#EF4444', delay: '0.6s', dur: '3.2s' },
        { cx: 300, cy: 14, fill: '#86EFAC', glow: '#22C55E', delay: '1.1s', dur: '2.7s' },
        { cx: 420, cy: 24, fill: '#FDE68A', glow: '#F59E0B', delay: '0.3s', dur: '3.0s' },
        { cx: 540, cy: 15, fill: '#FCA5A5', glow: '#EF4444', delay: '1.4s', dur: '2.6s' },
        { cx: 660, cy: 24, fill: '#FDE68A', glow: '#F59E0B', delay: '0.8s', dur: '3.3s' },
        { cx: 780, cy: 14, fill: '#86EFAC', glow: '#22C55E', delay: '0.2s', dur: '2.9s' },
        { cx: 900, cy: 24, fill: '#FCA5A5', glow: '#EF4444', delay: '1.0s', dur: '3.1s' },
        { cx: 1020, cy: 15, fill: '#FDE68A', glow: '#F59E0B', delay: '0.5s', dur: '2.7s' },
        { cx: 1140, cy: 24, fill: '#86EFAC', glow: '#22C55E', delay: '1.3s', dur: '3.0s' },
        { cx: 1260, cy: 15, fill: '#FDE68A', glow: '#F59E0B', delay: '0.4s', dur: '2.8s' },
        { cx: 1380, cy: 23, fill: '#FCA5A5', glow: '#EF4444', delay: '0.9s', dur: '3.2s' },
      ];

  return (
    <svg
      viewBox={dense ? '0 0 392 30' : '0 0 1440 34'}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={
          dense
            ? 'M0 4 Q 49 22 98 6 T 196 6 T 294 6 T 392 4'
            : 'M0 5 Q 120 26 240 6 T 480 6 T 720 6 T 960 6 T 1200 6 T 1440 5'
        }
        stroke="#1C5B38"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d={
          dense
            ? 'M0 4 Q 49 22 98 6 T 196 6 T 294 6 T 392 4'
            : 'M0 5 Q 120 26 240 6 T 480 6 T 720 6 T 960 6 T 1200 6 T 1440 5'
        }
        stroke="#E8C272"
        strokeOpacity="0.48"
        strokeWidth="0.9"
        strokeDasharray="4 6"
      />
      {bulbs.map((b, i) => (
        <g
          key={i}
          className="cv-xmas-bulb"
          style={
            {
              '--cv-bulb-delay': b.delay,
              '--cv-bulb-dur': b.dur,
            } as React.CSSProperties
          }
        >
          <circle cx={b.cx} cy={b.cy} r={dense ? 6 : 7.5} fill={b.glow} fillOpacity="0.28" />
          <circle cx={b.cx} cy={b.cy} r={dense ? 2.8 : 3.4} fill={b.fill} stroke="#FFFDF7" strokeWidth="0.6" />
        </g>
      ))}
    </svg>
  );
};

const ChristmasOrnamentStamp: React.FC<{ label: string }> = ({ label }) => (
  <div
    aria-label={`Descuento navideño ${label}`}
    className="relative flex flex-col items-center shrink-0 select-none"
  >
    <span aria-hidden="true" className="w-[1.5px] h-3 bg-gradient-to-b from-[#E8C272] to-[#B88635]" />
    <span
      aria-hidden="true"
      className="w-3.5 h-1.5 rounded-t-sm bg-gradient-to-r from-[#B88635] via-[#F7DC94] to-[#B88635] border border-[#7A4E1D]/60 -mb-0.5"
    />
    <div className="w-[62px] h-[62px] rounded-full bg-gradient-to-br from-[#D92D34] via-[#A61B21] to-[#6E1015] border-2 border-[#F0C778] shadow-[0_8px_20px_rgba(127,22,27,0.5),inset_0_2px_6px_rgba(255,245,220,0.45)] flex flex-col items-center justify-center text-center leading-none">
      <span className="font-criolloDisplay text-[17px] font-bold text-[#FFFDF7] tabular-nums tracking-tight">
        {label}
      </span>
      <span className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#F7DC94] mt-0.5">
        NAVIDAD
      </span>
    </div>
  </div>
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
      'Si elegís el Plan Intermedio ($168.000 ARS: Curso completo + cuchillo de entrenamiento + remera) o EL PLAN con Jorge Prina, apenas se acredita tu inscripción coordinamos tu talle de remera y te despachamos el kit con envío gratis a cualquier punto de Argentina.',
  },
  {
    question: '¿Puedo pagar en cuotas?',
    answer:
      'Sí. En el Plan Intermedio desde Argentina podés abonar hasta en 2 cuotas con tarjeta de crédito a través de Mercado Pago, además de débito o dinero en cuenta. La Promo Navidad del Plan Básico ($72.000 ARS) es pago único con Mercado Pago, y EL PLAN funciona con modalidad mensual y cupos limitados.',
  },
];

const SECONDARY_FORMACION = [
  {
    id: 'monitor',
    kicker: 'Certificación docente · 8 meses · 64 módulos',
    title: 'Curso de Monitor en Esgrima Criolla',
    description:
      'Formación integral orientada a futuros instructores. Un recorrido profundo por la técnica, pedagogía y filosofía de la esgrima criolla con seguimiento cercano.',
    highlights: [
      '64 módulos progresivos online',
      'Pedagogía y metodología docente',
      'Acompañamiento de respuesta rápida',
      'Exámenes parciales y certificación',
    ],
    ctaLabel: 'Consultar formación de Monitor',
    href:
      'https://api.whatsapp.com/send?phone=5492216246179&text=' +
      encodeURIComponent(
        '¡Buenas y Santas! Quiero consultar por el Curso de Monitor en Esgrima Criolla (8 meses / 64 módulos).'
      ),
    isExternalInstitution: false,
  },
  {
    id: 'cultura-gaucha-unca',
    kicker: 'Aval Universitario · 2 meses · 8 módulos',
    title: 'Curso de Cultura Gaucha — UNCA',
    description:
      'Inmersión en la historia, las costumbres y la cultura material rioplatense. Dictado con certificación oficial de la Universidad Nacional de Catamarca.',
    highlights: [
      '8 módulos en vivo por videollamada',
      'Historia y tradición gaucha rioplatense',
      'Bibliografía y fuentes históricas',
      'Certificado oficial UNCA',
    ],
    ctaLabel: 'Ver inscripción en UNCA',
    href: 'https://www.unca.edu.ar/cursosextension',
    isExternalInstitution: true,
  },
];

interface CursoVisteadorProps {
  onBack: () => void;
}

const CursoVisteador: React.FC<CursoVisteadorProps> = ({ onBack }) => {
  const { isLightMode, toggleTheme } = useTheme();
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
      className={`curso-visteador-page min-h-screen font-sans text-base selection:bg-[#CFA052] selection:text-[#000000] relative z-20 overflow-x-hidden transition-colors duration-200 ${
        isLightMode ? 'bg-[#EFE7D8] text-[#1C140E]' : 'bg-[#000000] text-[#F1F2F6]'
      }`}
    >
      {/* ============================================================
          FRANJA SUPERIOR NAVIDEÑA CON SELECTOR CLARO/OSCURO
         ============================================================ */}
      <div aria-hidden="true" className="cv-xmas-ribbon-trim h-[4px] w-full relative z-30" />
      <div className="cv-top-bar cv-topbar-enter relative z-30 border-b border-[#E8C272]/75 min-h-[48px] px-3 sm:px-5 py-2 flex items-center justify-between gap-2 text-xs sm:text-sm bg-gradient-to-r from-[#6B1015] via-[#9E1920] to-[#113B24] text-[#FCF8F2] shadow-[0_6px_22px_rgba(127,22,27,0.4)]">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver al sitio principal"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#FCF8F2] hover:text-[#F0C778] transition-colors cursor-pointer shrink-0 min-h-[38px] px-2 rounded whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Inicio</span>
        </button>

        <div className="flex items-center justify-center gap-2 min-w-0 truncate">
          <TreePine className="w-4 h-4 text-[#86EFAC] shrink-0 hidden sm:inline" />
          <Gift className="w-4 h-4 text-[#F0C778] shrink-0" />
          <span className="font-extrabold tracking-wide text-[#FCF8F2] truncate">
            Especial Navidad · {COURSE_CONFIG.promoNavidadPorcentaje} Plan Básico
          </span>
          <span aria-hidden="true" className="text-[#F0C778]/75 hidden md:inline">
            ·
          </span>
          <strong className="font-extrabold text-[#F7DC94] tabular-nums hidden md:inline whitespace-nowrap">
            {COURSE_CONFIG.precioBasicaArs} ARS{' '}
            <span className="line-through font-normal text-[#FCF8F2]/70 ml-1">
              {COURSE_CONFIG.precioBasicaListaArs}
            </span>
          </strong>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isLightMode ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
          title={isLightMode ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#FCF8F2] hover:text-[#F0C778] border border-[#F0C778]/45 bg-[#140E0A]/50 hover:bg-[#140E0A]/80 transition-colors cursor-pointer shrink-0 min-h-[38px] px-2.5 rounded whitespace-nowrap"
        >
          {isLightMode ? (
            <>
              <Moon className="w-4 h-4 shrink-0 text-[#F0C778]" />
              <span className="hidden sm:inline">Oscuro</span>
            </>
          ) : (
            <>
              <Sun className="w-4 h-4 shrink-0 text-[#F0C778]" />
              <span className="hidden sm:inline">Claro</span>
            </>
          )}
        </button>
      </div>

      <main>
        {/* ============================================================
            1. HERO CRIOLLO CON AMBIENTACIÓN NAVIDEÑA + CORTE DIAGONAL
           ============================================================ */}
        <section className="cv-hero relative bg-[#070B08] overflow-hidden">
          {/* Guirnalda de luces navideñas colgando desde el borde superior */}
          <div aria-hidden="true" className="absolute top-0 left-0 right-0 z-20 pointer-events-none">
            <ChristmasLightsGarland className="w-full h-7 sm:h-9" />
          </div>

          {/* Fotografía atmosférica con veladura festiva carmesí / pino / noche */}
          <img
            src={MEDIA_ASSETS.visteoDuelo.src}
            srcSet={MEDIA_ASSETS.visteoDuelo.srcSet}
            sizes="100vw"
            alt="Práctica de Esgrima Criolla con facón y poncho"
            width={MEDIA_ASSETS.visteoDuelo.width}
            height={MEDIA_ASSETS.visteoDuelo.height}
            loading="eager"
            decoding="async"
            className="cv-backdrop-enter absolute inset-0 w-full h-full object-cover object-[66%_center] opacity-18 lg:opacity-15 pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(105deg, rgba(14,7,8,0.97) 0%, rgba(9,20,14,0.92) 52%, rgba(10,10,12,0.68) 100%), linear-gradient(0deg, #070B08 0%, transparent 40%)',
            }}
          />

          {/* Luces ambientales navideñas (carmesí + verde pino + oro criollo + nieve suave) */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="cv-orb-xmas-crimson absolute -top-24 -left-20 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full" />
            <div className="cv-orb-xmas-pine absolute top-[18%] -right-24 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full" />
            <div className="cv-orb-gold absolute bottom-[6%] left-[34%] w-[260px] h-[260px] rounded-full opacity-75" />
            <div className="cv-light-beam absolute top-[12%] -left-1/4 w-[150%] h-[190px]" />
            {[
              { left: '8%', size: 'w-1.5 h-1.5', dur: '11s', delay: '0s', drift: '18px', dist: '520px' },
              { left: '19%', size: 'w-1 h-1', dur: '13.5s', delay: '2.1s', drift: '-14px', dist: '580px' },
              { left: '31%', size: 'w-2 h-2', dur: '10.5s', delay: '4.2s', drift: '22px', dist: '540px' },
              { left: '46%', size: 'w-1.5 h-1.5', dur: '12.5s', delay: '1.2s', drift: '-16px', dist: '600px' },
              { left: '62%', size: 'w-1 h-1', dur: '14s', delay: '3.6s', drift: '15px', dist: '560px' },
              { left: '75%', size: 'w-2 h-2', dur: '11.8s', delay: '0.8s', drift: '-20px', dist: '520px' },
              { left: '88%', size: 'w-1.5 h-1.5', dur: '13s', delay: '5s', drift: '14px', dist: '580px' },
            ].map((flake, i) => (
              <span
                key={i}
                className={`cv-snowflake absolute top-0 ${flake.size}`}
                style={
                  {
                    left: flake.left,
                    '--cv-snow-dur': flake.dur,
                    '--cv-snow-delay': flake.delay,
                    '--cv-snow-drift': flake.drift,
                    '--cv-snow-dist': flake.dist,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className="cv-section-pad relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-9 pb-20 sm:pb-24 lg:pt-14 lg:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Columna izquierda: Identidad criolla + propuesta + CTA dorado */}
            <div className="lg:col-span-6">
              <div
                className="cv-hero-stagger flex items-center gap-3.5 mb-5"
                style={{ animationDelay: '70ms' }}
              >
                <img
                  src={MEDIA_ASSETS.logo.smallSrc}
                  alt="Logo Academia de Esgrima Criolla"
                  width={48}
                  height={48}
                  loading="eager"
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

              {/* Bloque Precio Navideño + Botón Festivo */}
              <div
                className="cv-hero-stagger max-w-xl p-4 sm:p-5 bg-gradient-to-br from-[#2B0C10]/90 via-[#15281C]/90 to-[#111512]/95 border border-[#E8C272]/55 shadow-[0_14px_38px_rgba(127,22,27,0.34)]"
                style={{ animationDelay: '580ms' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#E8C272]/25">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.11em] text-[#F7DC94]">
                    <HollyAccent className="w-6 h-4 shrink-0" />
                    <span>Especial Navidad · {COURSE_CONFIG.promoNavidadPorcentaje}</span>
                  </span>
                  <span className="text-xs font-bold text-[#86EFAC] inline-flex items-center gap-1 whitespace-nowrap">
                    <Snowflake className="w-3.5 h-3.5 shrink-0" />
                    <span>Ahorrás {COURSE_CONFIG.ahorroBasicaNavidadArs}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-[auto_minmax(240px,1fr)] items-center gap-4">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#D6DDD8] line-through tabular-nums">
                      Plan Básico antes {COURSE_CONFIG.precioBasicaListaArs}
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <strong className="font-criolloDisplay text-[46px] font-bold leading-none text-[#FFFDF7] tabular-nums">
                        {COURSE_CONFIG.precioBasicaArs}{' '}
                        <small className="font-sans text-sm font-bold text-[#F0C778]">
                          ARS
                        </small>
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleScrollToPrices('Hero CTA Navidad')}
                    className="cv-cta group shine-effect clip-facon w-full min-h-[56px] px-5 py-3.5 bg-gradient-to-r from-[#8F1B20] via-[#C4252C] to-[#8F1B20] hover:brightness-110 active:scale-[0.99] text-[#FFFDF7] border border-[#F0C778]/85 font-sans text-[15px] font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_12px_32px_rgba(180,35,42,0.45)] transition-all cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      <Gift className="w-4 h-4 text-[#F7DC94] shrink-0" />
                      <span>Ver Promo Navidad</span>
                    </span>
                    <ArrowRight className="w-5 h-5 text-[#F7DC94] shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.4} />
                  </button>
                </div>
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
                Por <strong className="text-[#F5F6F8] font-semibold">Maestro Jorge Prina</strong>, fundador de la Academia de Esgrima Criolla · Más de 20 años de trayectoria · 7 sedes en Argentina.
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
                    src={MEDIA_ASSETS.cursoShowcase.src}
                    srcSet={MEDIA_ASSETS.cursoShowcase.srcSet}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 590px, 660px"
                    alt="De Cero a Visteador — Curso online de Esgrima Criolla"
                    width={MEDIA_ASSETS.cursoShowcase.width}
                    height={MEDIA_ASSETS.cursoShowcase.height}
                    decoding="async"
                    loading="eager"
                    fetchPriority="high"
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

          {/* Corte diagonal de salida hacia la sección Para quién es */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
            <svg
              viewBox="0 0 1440 44"
              preserveAspectRatio="none"
              className="w-full h-7 sm:h-10 block"
              aria-hidden="true"
            >
              <polygon points="0,0 1440,44 0,44" fill={isLightMode ? '#EFE7D8' : '#000000'} />
            </svg>
          </div>
        </section>

        {/* ============================================================
            3. PARA QUIÉN ES
           ============================================================ */}
        <section
          className={`cv-section-pad relative overflow-hidden py-16 sm:py-24 px-5 sm:px-8 ${
            isLightMode ? 'bg-[#EFE7D8] text-[#1C140E]' : 'bg-[#000000] text-[#F1F2F6]'
          }`}
        >
          {!isLightMode && (
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="cv-orb-blue absolute -top-20 -right-24 w-[320px] h-[320px] rounded-full opacity-75" />
              <div className="cv-orb-gold absolute -bottom-24 -left-24 w-[300px] h-[300px] rounded-full opacity-70" />
            </div>
          )}

          <div className="relative z-10 max-w-[960px] mx-auto">
            <div className="mb-9" data-cv-reveal="">
              <p
                className={`flex items-center gap-2 text-xs sm:text-sm font-bold ${
                  isLightMode ? 'text-[#7A4E1D]' : 'text-[#DFB264]'
                }`}
              >
                <PampaMark
                  className={`w-4 h-4 shrink-0 ${isLightMode ? 'text-[#1B476B]' : 'text-[#5899CC]'}`}
                />
                <span>Para quién es</span>
              </p>
              <h2
                className={`font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,62px)] leading-[0.96] mt-2.5 ${
                  isLightMode ? 'text-[#1C140E]' : 'text-[#F5F6F8]'
                }`}
                style={{ textWrap: 'balance' }}
              >
                ESTE CURSO ES PARA{' '}
                <em
                  className={`font-criolloSerif italic font-semibold normal-case ${
                    isLightMode ? 'text-[#7A4E1D]' : 'text-[#E2B665]'
                  }`}
                >
                  vos
                </em>{' '}
                si...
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
                  <span
                    className={`font-criolloDisplay text-2xl font-bold tabular-nums leading-snug ${
                      isLightMode ? 'text-[#7A4E1D]' : 'text-[#E2B665]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <Check
                    className={`w-5 h-5 mt-1 shrink-0 ${
                      isLightMode ? 'text-[#1B476B]' : 'text-[#75B2E3]'
                    }`}
                    strokeWidth={2.5}
                  />
                  <p
                    className={`cv-reading-text text-base sm:text-[17px] leading-relaxed ${
                      isLightMode ? 'text-[#2C1E14]' : 'text-[#F1F2F6]'
                    }`}
                  >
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
              <p
                className={`font-criolloSerif text-lg sm:text-xl font-semibold ${
                  isLightMode ? 'text-[#5A3612]' : 'text-[#F5D69B]'
                }`}
              >
                No necesitás experiencia previa ni equipo especial para arrancar.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            4. LO QUE VAS A LOGRAR (BENTO ASIMÉTRICO CRIOLLO + CTA #2)
           ============================================================ */}
        <section
          className={`cv-section-pad relative overflow-hidden py-16 sm:py-24 px-5 sm:px-8 border-t ${
            isLightMode
              ? 'bg-[#F5EFE4] text-[#1C140E] border-[#7A4E1D]/20'
              : 'bg-[#060607] text-[#F1F2F6] border-[#CFA052]/15'
          }`}
        >
          {!isLightMode && (
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="cv-orb-gold absolute top-[12%] -right-20 w-[360px] h-[360px] rounded-full opacity-80" />
              <div className="cv-orb-blue absolute bottom-[6%] -left-24 w-[360px] h-[360px] rounded-full opacity-80" />
              <div className="cv-light-beam absolute top-[45%] -left-1/4 w-[150%] h-[160px] opacity-60" />
            </div>
          )}

          <div className="relative z-10 max-w-[1140px] mx-auto">
            <div className="mb-10" data-cv-reveal="">
              <p
                className={`flex items-center gap-2 text-xs sm:text-sm font-bold ${
                  isLightMode ? 'text-[#7A4E1D]' : 'text-[#DFB264]'
                }`}
              >
                <PampaMark
                  className={`w-4 h-4 shrink-0 ${isLightMode ? 'text-[#1B476B]' : 'text-[#5899CC]'}`}
                />
                <span>Transformación concreta</span>
              </p>
              <h2
                className={`font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,62px)] leading-[0.96] mt-2.5 ${
                  isLightMode ? 'text-[#1C140E]' : 'text-[#F5F6F8]'
                }`}
                style={{ textWrap: 'balance' }}
              >
                LO QUE VAS A{' '}
                <em
                  className={`font-criolloSerif italic font-semibold normal-case ${
                    isLightMode ? 'text-[#7A4E1D]' : 'text-[#E2B665]'
                  }`}
                >
                  lograr
                </em>
              </h2>
            </div>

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
                      <div
                        className={`w-11 h-11 border transition-all flex items-center justify-center ${
                          isLightMode
                            ? 'bg-[#EFE7D8] border-[#7A4E1D]/40 text-[#7A4E1D]'
                            : 'bg-[#0A0C12] border-[#CFA052]/40 group-hover:border-[#E2B665]/80 text-[#E2B665] shadow-[inset_0_1px_0_rgba(255,241,214,0.12)]'
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </div>
                      <span
                        className={`font-criolloDisplay text-3xl font-bold transition-colors tabular-nums ${
                          isLightMode
                            ? 'text-[#7A4E1D]/45'
                            : 'cv-num-muted text-[#CFA052]/45 group-hover:text-[#E2B665]/80'
                        }`}
                      >
                        {item.num}
                      </span>
                    </div>

                    <div className="mt-7">
                      <h3
                        className={`font-criolloDisplay text-2xl font-bold uppercase tracking-wide leading-tight mb-2 ${
                          isLightMode ? 'text-[#1C140E]' : 'text-[#FFFFFF]'
                        }`}
                      >
                        {item.titulo}
                      </h3>
                      <p
                        className={`cv-reading-text text-base leading-relaxed ${
                          isLightMode ? 'text-[#36281C]' : 'text-[#D7DBE4]'
                        }`}
                      >
                        "{item.texto}"
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              data-cv-reveal=""
              className="cv-surface-dark-gold cv-card-polish mt-10 clip-facon-lg p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[1fr_auto_minmax(280px,auto)] items-center gap-5"
            >
              <div>
                <p
                  className={`text-xs font-bold tracking-wide ${
                    isLightMode ? 'text-[#1B476B]' : 'text-[#DFB264]'
                  }`}
                >
                  Empezá desde tu casa
                </p>
                <p
                  className={`font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase leading-tight mt-1 ${
                    isLightMode ? 'text-[#1C140E]' : 'text-[#F5F6F8]'
                  }`}
                >
                  Llevate el sistema completo hoy mismo
                </p>
              </div>

              <div className="md:text-right">
                <span
                  className={`block text-xs font-semibold ${
                    isLightMode ? 'text-[#5A4636]' : 'cv-dark-muted text-[#A6ABB8]'
                  }`}
                >
                  Desde
                </span>
                <strong
                  className={`font-criolloDisplay text-4xl font-bold leading-none tabular-nums ${
                    isLightMode ? 'text-[#7A4E1D]' : 'text-[#E2B665]'
                  }`}
                >
                  {COURSE_CONFIG.precioBasicaArs}{' '}
                  <small
                    className={`font-sans text-xs font-semibold ${
                      isLightMode ? 'text-[#5A4636]' : 'cv-dark-muted text-[#A6ABB8]'
                    }`}
                  >
                    ARS
                  </small>
                </strong>
              </div>

              <button
                type="button"
                onClick={() => handleScrollToPrices('Resultados CTA')}
                className="cv-cta group shine-effect clip-facon w-full min-h-[56px] px-6 py-4 bg-gradient-to-r from-[#C89646] via-[#DFB264] to-[#C89646] hover:brightness-105 active:scale-[0.99] text-[#000000] font-sans text-[15px] font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_10px_28px_rgba(207,160,82,0.28)] transition-all cursor-pointer"
              >
                <span className="whitespace-nowrap">Ver los 3 planes</span>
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
                  src={MEDIA_ASSETS.maestroJorgePrina.src}
                  srcSet={MEDIA_ASSETS.maestroJorgePrina.srcSet}
                  sizes="(max-width: 640px) 224px, 310px"
                  alt="Maestro Jorge Prina — Director de la Academia de Esgrima Criolla"
                  width={MEDIA_ASSETS.maestroJorgePrina.width}
                  height={MEDIA_ASSETS.maestroJorgePrina.height}
                  loading="lazy"
                  decoding="async"
                  className="w-56 sm:w-68 lg:w-full max-w-[310px] h-auto object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.65)]"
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
        <section
          className={`cv-section-pad relative overflow-hidden py-16 sm:py-24 px-5 sm:px-8 border-t ${
            isLightMode
              ? 'bg-[#EFE7D8] text-[#1C140E] border-[#7A4E1D]/20'
              : 'bg-[#060607] text-[#F1F2F6] border-[#CFA052]/15'
          }`}
        >
          {!isLightMode && (
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="cv-orb-blue absolute -top-24 -left-20 w-[340px] h-[340px] rounded-full opacity-75" />
              <div className="cv-orb-gold absolute -bottom-24 -right-20 w-[340px] h-[340px] rounded-full opacity-70" />
            </div>
          )}

          <div className="relative z-10 max-w-[1140px] mx-auto">
            <div className="mb-10" data-cv-reveal="">
              <p
                className={`flex items-center gap-2 text-xs sm:text-sm font-bold ${
                  isLightMode ? 'text-[#7A4E1D]' : 'text-[#DFB264]'
                }`}
              >
                <PampaMark
                  className={`w-4 h-4 shrink-0 ${isLightMode ? 'text-[#1B476B]' : 'text-[#5899CC]'}`}
                />
                <span>Simple y automático</span>
              </p>
              <h2
                className={`font-criolloDisplay font-bold uppercase text-[clamp(36px,8vw,60px)] leading-[0.96] mt-2.5 ${
                  isLightMode ? 'text-[#1C140E]' : 'text-[#F5F6F8]'
                }`}
                style={{ textWrap: 'balance' }}
              >
                CÓMO FUNCIONA EN{' '}
                <em
                  className={`font-criolloSerif italic font-semibold normal-case ${
                    isLightMode ? 'text-[#7A4E1D]' : 'text-[#E2B665]'
                  }`}
                >
                  3 pasos
                </em>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  step: '01',
                  title: 'Elegís tu plan',
                  text: 'Abonás la Promo Navidad (Plan Básico) o el Plan Intermedio con Mercado Pago, PayPal desde el exterior o consultás cupo mensual para EL PLAN.',
                  Icon: CreditCard,
                },
                {
                  step: '02',
                  title: 'Recibís tu acceso',
                  text: 'Apenas se confirma tu inscripción recibís el acceso a nuestra plataforma en Skool (y coordinamos envío del kit o agenda con Jorge Prina según tu plan).',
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
                      <div
                        className={`w-11 h-11 border flex items-center justify-center ${
                          isLightMode
                            ? 'bg-[#EFE7D8] border-[#7A4E1D]/40 text-[#7A4E1D]'
                            : 'bg-[#0A0C12] border-[#CFA052]/40 text-[#E2B665] shadow-[inset_0_1px_0_rgba(255,241,214,0.12)]'
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </div>
                      <span
                        className={`font-criolloDisplay text-4xl font-bold tabular-nums ${
                          isLightMode ? 'text-[#1B476B]' : 'text-[#DFB264]'
                        }`}
                      >
                        {paso.step}
                      </span>
                    </div>
                    <div className="mt-7">
                      <h3
                        className={`font-criolloDisplay text-2xl font-bold uppercase tracking-wide leading-tight mb-2 ${
                          isLightMode ? 'text-[#1C140E]' : 'text-[#FFFFFF]'
                        }`}
                      >
                        {paso.title}
                      </h3>
                      <p
                        className={`cv-reading-text text-base leading-relaxed ${
                          isLightMode ? 'text-[#36281C]' : 'text-[#D7DBE4]'
                        }`}
                      >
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
            9. TRES PLANES CLAROS: BÁSICO · INTERMEDIO · EL PLAN
           ============================================================ */}
        <section
          ref={preciosRef}
          id="precios-visteador"
          className={`cv-section-pad relative overflow-hidden py-16 sm:py-24 px-5 sm:px-8 border-t scroll-mt-12 ${
            isLightMode
              ? 'bg-[#F5EFE4] text-[#1C140E] border-[#7A4E1D]/25'
              : 'bg-[#000000] text-[#F1F2F6] border-[#CFA052]/20'
          }`}
        >
          {!isLightMode && (
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="cv-orb-gold absolute top-[6%] left-[8%] w-[380px] h-[380px] rounded-full" />
              <div className="cv-orb-blue absolute top-[22%] right-[4%] w-[400px] h-[400px] rounded-full" />
            </div>
          )}

          <div className="relative z-10 max-w-[1160px] mx-auto">
            <div className="text-center mb-10 sm:mb-12" data-cv-reveal="">
              <div
                className={`${isLightMode ? 'guardapampa-sutil-light' : 'guardapampa-sutil-dark'} max-w-xs mx-auto mb-5`}
                aria-hidden="true"
              />
              <p
                className={`inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold ${
                  isLightMode ? 'text-[#7A4E1D]' : 'text-[#DFB264]'
                }`}
              >
                <PampaMark
                  className={`w-4 h-4 shrink-0 ${isLightMode ? 'text-[#1B476B]' : 'text-[#DFB264]'}`}
                />
                <span>Tres caminos para entrenar</span>
              </p>
              <h2
                className={`font-criolloDisplay font-bold uppercase text-[clamp(36px,8.5vw,68px)] leading-[0.94] mt-2.5 ${
                  isLightMode ? 'text-[#1C140E]' : 'text-[#F5F6F8]'
                }`}
                style={{ textWrap: 'balance' }}
              >
                ELEGÍ TU PLAN PARA{' '}
                <em
                  className={`font-criolloSerif italic font-semibold normal-case ${
                    isLightMode ? 'text-[#7A4E1D]' : 'text-[#E2B665]'
                  }`}
                >
                  empezar hoy
                </em>
              </h2>
              <p
                className={`cv-reading-text text-base sm:text-lg mt-3 max-w-2xl mx-auto ${
                  isLightMode ? 'text-[#36281C]' : 'text-[#D5D8E0]'
                }`}
              >
                Compará las tres opciones de un vistazo: curso online puro, curso con kit de práctica o acompañamiento mensual mano a mano con Jorge Prina.
              </p>
            </div>

            {/* 3 PLANES EN UN PANTALLAZO — EL PLAN ES LA TARJETA MÁS GRANDE Y DORADA */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.04fr_1.18fr] gap-6 items-stretch">
              {/* PLAN 1 — BÁSICO ESPECIAL NAVIDAD (38,5% OFF: $117.000 → $72.000) */}
              <article
                data-cv-reveal=""
                className={`cv-card-polish cv-xmas-card-glow relative clip-facon-lg overflow-hidden flex flex-col justify-between border-2 ${
                  isLightMode
                    ? 'bg-gradient-to-b from-[#FFFDF7] via-[#FCF7EC] to-[#F7F1E4] border-[#A31C22]'
                    : 'bg-gradient-to-b from-[#133522] via-[#0D2418] to-[#120C0D] border-[#D12E34]'
                }`}
              >
                {/* Nieve navideña sutil cayendo dentro de la tarjeta */}
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  {[
                    { left: '14%', size: 'w-1.5 h-1.5', dur: '10s', delay: '0s', drift: '12px', dist: '480px' },
                    { left: '42%', size: 'w-1 h-1', dur: '12s', delay: '2.5s', drift: '-10px', dist: '500px' },
                    { left: '68%', size: 'w-1.5 h-1.5', dur: '11s', delay: '1.2s', drift: '14px', dist: '480px' },
                    { left: '86%', size: 'w-1 h-1', dur: '13s', delay: '3.8s', drift: '-12px', dist: '490px' },
                  ].map((flake, idx) => (
                    <span
                      key={idx}
                      className={`cv-snowflake absolute top-14 ${flake.size} ${
                        isLightMode ? 'opacity-40' : 'opacity-75'
                      }`}
                      style={
                        {
                          left: flake.left,
                          '--cv-snow-dur': flake.dur,
                          '--cv-snow-delay': flake.delay,
                          '--cv-snow-drift': flake.drift,
                          '--cv-snow-dist': flake.dist,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>

                <div className="relative z-10">
                  {/* Cinta trenzada navideña rojo/oro/verde pino */}
                  <div aria-hidden="true" className="cv-xmas-ribbon-trim h-[5px] w-full" />

                  {/* Franja cabecera rojo navideño intenso */}
                  <div className="px-5 py-3 bg-gradient-to-r from-[#761116] via-[#B41E25] to-[#761116] border-b border-[#F0C778]/70 text-[#FFFDF7] flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.1em] inline-flex items-center gap-1.5">
                      <Gift className="w-4 h-4 text-[#F7DC94] shrink-0" />
                      <span>ESPECIAL NAVIDAD</span>
                    </span>
                    <span className="text-xs font-bold text-[#F7DC94] inline-flex items-center gap-1 whitespace-nowrap">
                      <TreePine className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />
                      <span>Plan Básico</span>
                    </span>
                  </div>

                  {/* Guirnalda de pino y luces colgando bajo el encabezado */}
                  <div
                    aria-hidden="true"
                    className={`w-full -mt-0.5 ${
                      isLightMode ? 'bg-[#144329]/10' : 'bg-[#081A10]/60'
                    }`}
                  >
                    <ChristmasLightsGarland dense className="w-full h-6" />
                  </div>

                  <div className="px-6 pt-3 pb-0">
                    {/* Título con muérdago + esfera navideña colgante de descuento */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <HollyAccent className="w-7 h-5 shrink-0" />
                          <h3
                            className={`font-criolloDisplay text-3xl font-bold uppercase tracking-wide leading-none ${
                              isLightMode ? 'text-[#8B151B]' : 'text-[#FFFDF7]'
                            }`}
                          >
                            Básico · Navidad
                          </h3>
                        </div>
                        <p
                          className={`text-sm font-medium mt-2 ${
                            isLightMode ? 'text-[#1D4B32]' : 'text-[#BCE3CC]'
                          }`}
                        >
                          Curso completo De Cero a Visteador
                        </p>
                      </div>

                      <ChristmasOrnamentStamp label="-38,5%" />
                    </div>

                    {/* Bloque de precio navideño con contraste alto */}
                    <div
                      className={`mt-4 p-4 border ${
                        isLightMode
                          ? 'bg-[#FFF7EA] border-[#B41E25]/30'
                          : 'bg-[#0A1E13]/85 border-[#E8C272]/40'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span
                          className={`text-sm font-semibold line-through tabular-nums ${
                            isLightMode ? 'text-[#7A5E54]' : 'text-[#9AB7A6]'
                          }`}
                        >
                          Antes {COURSE_CONFIG.precioBasicaListaArs}
                        </span>
                        <span
                          className={`text-xs font-extrabold uppercase tracking-wider ${
                            isLightMode ? 'text-[#A31C22]' : 'text-[#F7DC94]'
                          }`}
                        >
                          · {COURSE_CONFIG.promoNavidadPorcentaje}
                        </span>
                      </div>

                      <div className="mt-1 flex items-baseline gap-2">
                        <span
                          className={`font-criolloDisplay text-[54px] sm:text-[58px] font-bold leading-none tabular-nums ${
                            isLightMode ? 'text-[#9B161C]' : 'text-[#FFFDF7]'
                          }`}
                        >
                          {COURSE_CONFIG.precioBasicaArs}
                        </span>
                        <span
                          className={`text-sm font-extrabold ${
                            isLightMode ? 'text-[#165334]' : 'text-[#F0C778]'
                          }`}
                        >
                          ARS
                        </span>
                      </div>

                      <p
                        className={`text-xs font-extrabold mt-2 flex items-center gap-1.5 ${
                          isLightMode ? 'text-[#165334]' : 'text-[#7CE8AD]'
                        }`}
                      >
                        <Snowflake className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          Ahorrás {COURSE_CONFIG.ahorroBasicaNavidadArs} · Pago único con Mercado Pago
                        </span>
                      </p>
                    </div>

                    <p
                      className={`text-xs font-semibold mt-3 italic ${
                        isLightMode ? 'text-[#6B3B2B]' : 'text-[#F0D59E]'
                      }`}
                    >
                      Ideal para regalarte o regalar Esgrima Criolla en estas fiestas.
                    </p>

                    <ul
                      className={`my-5 space-y-2.5 text-sm sm:text-[15px] ${
                        isLightMode ? 'text-[#1C2A21]' : 'text-[#EEF7F2]'
                      }`}
                    >
                      <li className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isLightMode ? 'text-[#165334]' : 'text-[#7CE8AD]'
                          }`}
                          strokeWidth={2.6}
                        />
                        <span>Curso completo De Cero a Visteador (Niveles 0 al 6)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isLightMode ? 'text-[#165334]' : 'text-[#7CE8AD]'
                          }`}
                          strokeWidth={2.6}
                        />
                        <span>Plataforma Skool + Comunidad privada</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isLightMode ? 'text-[#165334]' : 'text-[#7CE8AD]'
                          }`}
                          strokeWidth={2.6}
                        />
                        <span>Prácticas guiadas paso a paso desde tu celular</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isLightMode ? 'text-[#165334]' : 'text-[#7CE8AD]'
                          }`}
                          strokeWidth={2.6}
                        />
                        <span>Acceso inmediato por email y de por vida</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="px-6 pb-6">
                    <a
                      href={COURSE_CONFIG.linkMercadoPagoBasica}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackPurchaseClick('Click MP Basica Navidad', 'Plan Básico Especial Navidad 38,5% OFF', 72000, 'ARS')
                      }
                      className="cv-cta group shine-effect clip-facon w-full min-h-[54px] px-5 py-3.5 bg-gradient-to-r from-[#87161B] via-[#C2232A] to-[#87161B] hover:brightness-110 active:scale-[0.99] text-[#FFFDF7] border border-[#F0C778]/90 font-sans text-sm sm:text-[15px] font-extrabold tracking-wide flex items-center justify-between gap-2 transition-all shadow-[0_12px_28px_rgba(155,28,28,0.45)]"
                    >
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        <Gift className="w-4 h-4 text-[#F7DC94] shrink-0" />
                        <span>Aprovechar Promo · {COURSE_CONFIG.precioBasicaArs}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#F7DC94] shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                    </a>
                  </div>
                  <div aria-hidden="true" className="cv-xmas-ribbon-trim h-[4px] w-full" />
                </div>
              </article>

              {/* PLAN 2 — INTERMEDIO ($168.000 — DESTACADO COMO RECOMENDADO) */}
              <article
                data-cv-reveal=""
                style={{ transitionDelay: '70ms' }}
                className={`cv-card-polish relative clip-facon-lg overflow-hidden flex flex-col justify-between border-2 ${
                  isLightMode
                    ? 'bg-[#FFFFFF] border-[#1B476B] shadow-xl'
                    : 'bg-[#131B26] border-[#4E8BC0] shadow-[0_18px_46px_rgba(0,0,0,0.7)]'
                }`}
              >
                <div>
                  <div
                    className={`px-5 py-3 border-b flex items-center justify-between gap-2 ${
                      isLightMode
                        ? 'bg-[#1B476B] border-[#1B476B] text-[#FCF8F2]'
                        : 'bg-[#1B476B] border-[#4E8BC0]/60 text-[#FFFFFF]'
                    }`}
                  >
                    <span className="text-xs font-extrabold uppercase tracking-[0.11em] inline-flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-[#F0C778] shrink-0" />
                      <span>RECOMENDADO</span>
                    </span>
                    <span className="text-xs font-bold text-[#F0C778] whitespace-nowrap">
                      Envío gratis AR
                    </span>
                  </div>

                  <div className="p-6 pb-0">
                    <h3
                      className={`font-criolloDisplay text-3xl font-bold uppercase tracking-wide leading-none ${
                        isLightMode ? 'text-[#1C140E]' : 'text-[#FFFFFF]'
                      }`}
                    >
                      Intermedio
                    </h3>
                    <p
                      className={`text-sm font-medium mt-1.5 ${
                        isLightMode ? 'text-[#36281C]' : 'text-[#D7DBE4]'
                      }`}
                    >
                      Curso completo + cuchillo + remera
                    </p>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span
                        className={`font-criolloDisplay text-[52px] sm:text-[56px] font-bold leading-none tabular-nums ${
                          isLightMode ? 'text-[#1B476B]' : 'text-[#F0C778]'
                        }`}
                      >
                        {COURSE_CONFIG.precioKitArs}
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          isLightMode ? 'text-[#5A4636]' : 'text-[#C7CCD8]'
                        }`}
                      >
                        ARS
                      </span>
                    </div>

                    <p
                      className={`text-xs font-bold mt-1.5 ${
                        isLightMode ? 'text-[#1B476B]' : 'text-[#DFB264]'
                      }`}
                    >
                      {COURSE_CONFIG.cuotasTexto}
                    </p>

                    <ul
                      className={`my-6 space-y-2.5 text-sm sm:text-[15px] ${
                        isLightMode ? 'text-[#1C140E]' : 'text-[#F5F6F8]'
                      }`}
                    >
                      <li className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isLightMode ? 'text-[#1B476B]' : 'text-[#E2B665]'
                          }`}
                          strokeWidth={2.6}
                        />
                        <span>Todo el curso completo De Cero a Visteador (Niveles 0 al 6 + Skool)</span>
                      </li>
                      <li className="flex items-start gap-2.5 font-semibold">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isLightMode ? 'text-[#1B476B]' : 'text-[#E2B665]'
                          }`}
                          strokeWidth={2.6}
                        />
                        <span>Cuchillo de entrenamiento incluido</span>
                      </li>
                      <li className="flex items-start gap-2.5 font-semibold">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isLightMode ? 'text-[#1B476B]' : 'text-[#E2B665]'
                          }`}
                          strokeWidth={2.6}
                        />
                        <span>Remera oficial de Esgrima Criolla incluida</span>
                      </li>
                      <li className="flex items-start gap-2.5 font-semibold">
                        <Truck
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isLightMode ? 'text-[#1B476B]' : 'text-[#E2B665]'
                          }`}
                        />
                        <span>Envío gratis a cualquier punto de Argentina</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={COURSE_CONFIG.linkMercadoPagoKit}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackPurchaseClick('Click MP Kit', 'Plan Intermedio', 168000, 'ARS')}
                    className="cv-cta group shine-effect clip-facon w-full min-h-[54px] px-5 py-3.5 bg-[#1B476B] hover:bg-[#163A59] text-[#FCF8F2] border border-[#F0C778]/50 font-sans text-sm sm:text-[15px] font-extrabold tracking-wide flex items-center justify-between gap-2 transition-all shadow-lg"
                  >
                    <span className="whitespace-nowrap">Elegir Plan Intermedio</span>
                    <ArrowRight className="w-4 h-4 text-[#F0C778] shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                  </a>
                </div>
              </article>

              {/* PLAN 3 — EL PLAN (TARJETA MÁS GRANDE Y DORADA + SELLO "CON JORGE PRINA") */}
              <article
                data-cv-reveal=""
                style={{ transitionDelay: '130ms' }}
                className={`cv-pricing-featured cv-card-polish relative clip-facon-lg overflow-hidden flex flex-col justify-between border-2 lg:-my-3 ${
                  isLightMode
                    ? 'bg-gradient-to-b from-[#2A1D0E] via-[#1C130D] to-[#140E0A] border-[#B6822F] text-[#FCF8F2] shadow-[0_22px_54px_rgba(28,19,13,0.34)]'
                    : 'bg-gradient-to-b from-[#2C2010] via-[#1B140C] to-[#110D08] border-[#E8C272] text-[#FCF8F2] shadow-[0_0_54px_rgba(212,170,106,0.34),0_26px_64px_rgba(0,0,0,0.85)]'
                }`}
              >
                <div>
                  {/* Cabecera dorada con sello "con Jorge Prina" */}
                  <div className="bg-gradient-to-r from-[#C6923D] via-[#E8C272] to-[#C6923D] border-b border-[#140E0A]/25 px-5 py-3.5 flex items-center justify-between gap-2 text-[#140E0A]">
                    <span className="text-xs font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5">
                      <Award className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                      <span>EL PLAN</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#140E0A] text-[#F0C778] text-[11px] font-extrabold tracking-wide whitespace-nowrap border border-[#F0C778]/50">
                      <span>con Jorge Prina</span>
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-criolloDisplay text-4xl sm:text-[42px] font-bold uppercase tracking-wide text-[#F5D69B] leading-none">
                          EL PLAN
                        </h3>
                        <p className="font-criolloSerif italic text-base text-[#FCF8F2] mt-1">
                          Acompañamiento directo con Jorge Prina
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#E2B665]/30">
                      <p className="font-criolloDisplay text-3xl sm:text-[34px] font-bold uppercase text-[#FCF8F2] leading-none">
                        Precio por consulta
                      </p>
                      <p className="text-sm font-bold text-[#F0C778] mt-1.5">
                        Pago mensual · Cupos limitados por agenda del maestro
                      </p>
                    </div>

                    <ul className="my-6 space-y-3 text-sm sm:text-[15px] text-[#FCF8F2]">
                      <li className="flex items-start gap-2.5 font-semibold text-[#F5D69B]">
                        <Check className="w-5 h-5 text-[#F0C778] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Todo lo del Plan Intermedio (curso completo + cuchillo + remera)</span>
                      </li>
                      <li className="flex items-start gap-2.5 font-semibold text-[#F5D69B]">
                        <BookOpen className="w-5 h-5 text-[#F0C778] shrink-0 mt-0.5" strokeWidth={2.2} />
                        <span>Libro digital incluido («Esgrima Criolla y otras yerbas...»)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Video className="w-5 h-5 text-[#F0C778] shrink-0 mt-0.5" strokeWidth={2.2} />
                        <span>
                          <strong className="text-[#FFFFFF] font-bold">
                            4 clases personalizadas online por mes con Jorge Prina
                          </strong>{' '}
                          (1 hora cada una, en horario a acordar)
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#F0C778] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Acompañamiento directo en tu evolución técnica</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-[#F0C778] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>Prioridad en consultas y cupos</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  <p className="text-xs font-semibold text-[#E8C582] mb-3 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>Cupos limitados según disponibilidad mensual del maestro</span>
                  </p>
                  <a
                    href={COURSE_CONFIG.linkWhatsappElPlan}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackPurchaseClick('Click WhatsApp El Plan', 'EL PLAN', 0, 'ARS')}
                    className="cv-cta group shine-effect clip-facon w-full min-h-[58px] px-6 py-4 bg-gradient-to-r from-[#CFA052] via-[#F2CA7E] to-[#CFA052] hover:brightness-105 active:scale-[0.99] text-[#140E0A] font-sans text-base font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_12px_34px_rgba(226,182,101,0.44)] transition-all"
                  >
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      <MessageCircle className="w-5 h-5 shrink-0" />
                      <span>Consultar cupo</span>
                    </span>
                    <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                  </a>
                </div>
              </article>
            </div>

            {/* Opción Libro Digital individual ($11.712 ARS) */}
            <div
              data-cv-reveal=""
              className="cv-surface-dark-gold cv-card-polish mt-8 clip-facon p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`hidden sm:flex w-14 h-14 border items-center justify-center shrink-0 mt-0.5 ${
                    isLightMode
                      ? 'bg-[#EFE7D8] border-[#7A4E1D]/45 text-[#7A4E1D]'
                      : 'bg-[#20170A] border-[#E2B665]/55 text-[#E2B665]'
                  }`}
                >
                  <BookOpen className="w-7 h-7" strokeWidth={1.9} />
                </div>
                <div>
                  <p
                    className={`text-xs font-bold tracking-wide flex items-center gap-1.5 ${
                      isLightMode ? 'text-[#7A4E1D]' : 'text-[#E8C582]'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 sm:hidden shrink-0" />
                    <span>Opción Lectura · Formato digital (incluido en EL PLAN)</span>
                  </p>
                  <h3
                    className={`font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase mt-1 leading-tight ${
                      isLightMode ? 'text-[#1C140E]' : 'text-[#FFFFFF]'
                    }`}
                  >
                    Libro Digital de Esgrima Criolla
                  </h3>
                  <p
                    className={`font-criolloSerif italic text-base mt-0.5 ${
                      isLightMode ? 'text-[#7A4E1D]' : 'text-[#F5D69B]'
                    }`}
                  >
                    «Esgrima Criolla y otras yerbas...» — Maestro Jorge Prina
                  </p>
                  <p
                    className={`cv-reading-text text-sm sm:text-base mt-1.5 max-w-xl ${
                      isLightMode ? 'text-[#36281C]' : 'text-[#D7DBE4]'
                    }`}
                  >
                    Historia, fundamentos, códigos criollos y técnica escrita de nuestra disciplina para leer desde tu celular, tablet o computadora.
                  </p>
                </div>
              </div>

              <div className="sm:text-right shrink-0 space-y-2.5 sm:min-w-[275px]">
                <div className="flex items-baseline sm:justify-end gap-2">
                  <p
                    className={`font-criolloDisplay text-4xl sm:text-[42px] font-bold leading-none tabular-nums ${
                      isLightMode ? 'text-[#7A4E1D]' : 'text-[#F0C778]'
                    }`}
                  >
                    {COURSE_CONFIG.precioLibroArs}
                  </p>
                  <span
                    className={`text-sm font-bold ${
                      isLightMode ? 'text-[#5A4636]' : 'text-[#C7CCD8]'
                    }`}
                  >
                    ARS
                  </span>
                </div>
                <a
                  href={COURSE_CONFIG.linkLibroDigital}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackPurchaseClick('Click MP Libro Digital', 'Libro Digital de Esgrima Criolla', 11712, 'ARS')
                  }
                  className={`cv-cta group clip-facon w-full min-h-[52px] px-5 py-3.5 border font-sans text-sm font-extrabold tracking-wide flex items-center justify-between gap-3 transition-all ${
                    isLightMode
                      ? 'bg-[#1C130D] hover:bg-[#7A4E1D] text-[#FCF8F2] border-[#1C130D]'
                      : 'bg-[#241A0B] hover:bg-[#CFA052] text-[#F5D69B] hover:text-[#000000] border-[#E2B665]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Quiero el libro digital</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Tarjeta Exterior (US$ 87 — WhatsApp -> PayPal del Maestro) */}
            <div
              data-cv-reveal=""
              className="cv-surface-dark-blue cv-card-polish mt-6 clip-facon p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div>
                <p
                  className={`text-xs font-bold tracking-wide ${
                    isLightMode ? 'text-[#1B476B]' : 'text-[#DFB264]'
                  }`}
                >
                  Alumnos en el exterior
                </p>
                <h3
                  className={`font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase mt-1 leading-tight ${
                    isLightMode ? 'text-[#1C140E]' : 'text-[#FFFFFF]'
                  }`}
                >
                  ¿Te inscribís desde fuera de Argentina?
                </h3>
                <p
                  className={`cv-reading-text text-base mt-1 ${
                    isLightMode ? 'text-[#36281C]' : 'text-[#D7DBE4]'
                  }`}
                >
                  Curso online completo + comunidad privada en Skool (Niveles 0 al 6) · Escribinos por WhatsApp, el Maestro Jorge Prina te pasa su PayPal y te habilitamos el acceso.
                </p>
              </div>

              <div className="sm:text-right shrink-0 space-y-2.5 sm:min-w-[275px]">
                <p
                  className={`font-criolloDisplay text-4xl font-bold leading-none tabular-nums ${
                    isLightMode ? 'text-[#1B476B]' : 'text-[#E2B665]'
                  }`}
                >
                  {COURSE_CONFIG.precioUsd}
                </p>
                <a
                  href={COURSE_CONFIG.linkWhatsappExterior}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPurchaseClick('Click WhatsApp Exterior', 'Curso Exterior USD', 87, 'USD')}
                  className={`cv-cta group clip-facon w-full min-h-[52px] px-5 py-3.5 border font-sans text-sm font-extrabold tracking-wide flex items-center justify-between gap-3 transition-all ${
                    isLightMode
                      ? 'bg-[#1B476B] hover:bg-[#163A59] text-[#FCF8F2] border-[#1B476B]'
                      : 'bg-[#0A111A] hover:bg-[#24557D] text-[#F5F6F8] border-[#66A7DB]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <MessageCircle className="w-4 h-4 text-[#F0C778] shrink-0" />
                    <span>Inscribirme desde el exterior</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#F0C778] shrink-0 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Garantía y seguridad de compra */}
            <div
              data-cv-reveal=""
              className="cv-surface-dark mt-6 clip-facon p-5 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4"
            >
              <div
                className={`w-14 h-14 border flex items-center justify-center shrink-0 ${
                  isLightMode
                    ? 'bg-[#EFE7D8] border-[#7A4E1D]/45 text-[#7A4E1D]'
                    : 'bg-[#19334D] border-[#66A7DB]/65 text-[#E2B665]'
                }`}
              >
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h3
                  className={`font-criolloDisplay text-xl sm:text-2xl font-bold uppercase tracking-wide leading-tight ${
                    isLightMode ? 'text-[#1C140E]' : 'text-[#F5F6F8]'
                  }`}
                >
                  Pago 100% seguro con Mercado Pago o PayPal y acceso garantizado
                </h3>
                <p
                  className={`cv-reading-text text-base mt-1 ${
                    isLightMode ? 'text-[#36281C]' : 'text-[#D2D6DF]'
                  }`}
                >
                  Tu compra está protegida. Desde Argentina recibís el acceso automáticamente por correo; desde el exterior o para EL PLAN lo coordinás directo con el Maestro Jorge Prina por WhatsApp.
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
            11.5 BLOQUE SECUNDARIO: MONITOR Y CULTURA GAUCHA (UNCA)
           ============================================================ */}
        <section
          aria-labelledby="formacion-complementaria-heading"
          className={`cv-section-pad py-14 sm:py-20 px-5 sm:px-8 border-t ${
            isLightMode
              ? 'bg-[#EFE7D8] text-[#1C140E] border-[#7A4E1D]/25'
              : 'bg-[#0B0A09] text-[#F1F2F6] border-[#CFA052]/20'
          }`}
        >
          <div className="max-w-[1040px] mx-auto">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p
                  className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold ${
                    isLightMode ? 'text-[#7A4E1D]' : 'text-[#DFB264]'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>Otras formaciones de la Academia</span>
                </p>
                <h2
                  id="formacion-complementaria-heading"
                  className={`font-criolloDisplay font-bold uppercase text-[clamp(30px,7vw,48px)] leading-[0.98] mt-2 ${
                    isLightMode ? 'text-[#1C140E]' : 'text-[#F5F6F8]'
                  }`}
                >
                  Monitor y Cultura Gaucha{' '}
                  <em
                    className={`font-criolloSerif italic font-semibold normal-case ${
                      isLightMode ? 'text-[#1B476B]' : 'text-[#E2B665]'
                    }`}
                  >
                    (UNCA)
                  </em>
                </h2>
              </div>
              <p
                className={`text-sm max-w-md ${
                  isLightMode ? 'text-[#4B392B]' : 'text-[#B8BECA]'
                }`}
              >
                Programas avanzados y certificación universitaria para quienes buscan profundizar más allá del curso inicial.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SECONDARY_FORMACION.map((prog) => (
                <article
                  key={prog.id}
                  className={`clip-facon p-6 sm:p-7 flex flex-col justify-between border ${
                    isLightMode
                      ? 'bg-[#FBF7F0] border-[#7A4E1D]/30 shadow-md'
                      : 'bg-[#151310] border-[#CFA052]/25 shadow-xl'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                        isLightMode ? 'text-[#7A4E1D]' : 'text-[#E2B665]'
                      }`}
                    >
                      {prog.kicker}
                    </p>
                    <h3
                      className={`font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase tracking-wide leading-tight mb-3 ${
                        isLightMode ? 'text-[#1C140E]' : 'text-[#FFFFFF]'
                      }`}
                    >
                      {prog.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-base leading-relaxed mb-5 ${
                        isLightMode ? 'text-[#36281C]' : 'text-[#D7DBE4]'
                      }`}
                    >
                      {prog.description}
                    </p>
                    <ul
                      className={`space-y-2 mb-6 pt-4 border-t text-sm ${
                        isLightMode
                          ? 'border-[#7A4E1D]/20 text-[#2C1E14]'
                          : 'border-[#CFA052]/15 text-[#E5E8EF]'
                      }`}
                    >
                      {prog.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isLightMode ? 'text-[#1B476B]' : 'text-[#E2B665]'
                            }`}
                            strokeWidth={2.4}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={prog.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`min-h-[48px] px-5 py-3 rounded-sm font-sans text-sm font-bold inline-flex items-center justify-between gap-2 transition-colors border ${
                      isLightMode
                        ? 'bg-[#EFE7D8] hover:bg-[#1C130D] text-[#1C140E] hover:text-[#FCF8F2] border-[#7A4E1D]/45'
                        : 'bg-[#1F1A14] hover:bg-[#CFA052] text-[#F5D69B] hover:text-[#140E0A] border-[#CFA052]/45'
                    }`}
                  >
                    <span>{prog.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            12. CIERRE EMOCIONAL CRIOLLO SOBRE FOTO OSCURA (SIEMPRE BLANCO/DORADO)
           ============================================================ */}
        <section className="cv-section-pad relative py-20 sm:py-28 px-5 sm:px-8 text-center flex items-center justify-center min-h-[540px] overflow-hidden bg-[#0A0806] border-t border-[#CFA052]/25">
          <img
            src={MEDIA_ASSETS.visteoDuelo.src}
            srcSet={MEDIA_ASSETS.visteoDuelo.srcSet}
            sizes="100vw"
            alt=""
            aria-hidden="true"
            width={MEDIA_ASSETS.visteoDuelo.width}
            height={MEDIA_ASSETS.visteoDuelo.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-[center_35%] opacity-20 pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, #0A0806 0%, rgba(10,8,6,0.78) 50%, #0A0806 100%)',
            }}
          />

          <div data-cv-reveal="" className="relative z-10 max-w-[820px] mx-auto w-full">
            <img
              src={MEDIA_ASSETS.logo.smallSrc}
              alt="Escudo Academia de Esgrima Criolla"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="w-16 h-16 mx-auto mb-4 object-contain drop-shadow-[0_6px_18px_rgba(207,160,82,0.3)]"
            />

            <div className="guardapampa-sutil-dark max-w-xs mx-auto mb-5" aria-hidden="true" />

            <p className="text-xs sm:text-sm font-bold on-photo-gold mb-3">
              Acceso inmediato · De por vida
            </p>

            <h2
              className="font-criolloDisplay font-bold uppercase text-[clamp(40px,9.5vw,72px)] leading-[0.94] on-photo-white"
              style={{ textWrap: 'balance' }}
            >
              TU PRIMER PASO COMO{' '}
              <em className="font-criolloSerif italic font-semibold normal-case on-photo-gold">
                visteador
              </em>{' '}
              EMPIEZA HOY
            </h2>

            <p className="cv-reading-text text-base sm:text-lg on-photo-muted max-w-xl mx-auto mt-5 leading-relaxed">
              Entrená el manejo del facón y el poncho desde tu casa con el método paso a paso del Maestro Jorge Prina.
            </p>

            <strong className="block font-criolloDisplay text-4xl sm:text-5xl font-bold on-photo-gold mt-6 mb-5 leading-tight tabular-nums">
              {COURSE_CONFIG.precioBasicaArs}{' '}
              <small className="font-sans text-sm font-semibold on-photo-muted">
                Básico (Especial Navidad {COURSE_CONFIG.promoNavidadPorcentaje}) · {COURSE_CONFIG.precioKitArs} Intermedio · EL PLAN por consulta
              </small>
            </strong>

            <div className="max-w-[520px] mx-auto space-y-3.5">
              <button
                type="button"
                onClick={() => handleScrollToPrices('Cierre CTA')}
                className="cv-cta group shine-effect clip-facon w-full min-h-[58px] px-6 py-4 bg-gradient-to-r from-[#C89646] via-[#DFB264] to-[#C89646] hover:brightness-105 active:scale-[0.99] text-[#000000] font-sans text-base font-extrabold tracking-wide flex items-center justify-between gap-3 shadow-[0_12px_34px_rgba(207,160,82,0.35)] transition-all cursor-pointer"
              >
                <span className="whitespace-nowrap">Ver los 3 planes</span>
                <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.4} />
              </button>

              <a
                href={COURSE_CONFIG.linkWhatsappSoporte}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-cta bg-[#140E0A]/90 border border-[#E2B665]/60 hover:border-[#E2B665] w-full min-h-[52px] px-6 py-3.5 text-[#FCF8F2] font-sans text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 transition-all"
              >
                <MessageCircle className="w-5 h-5 text-[#F0C778] shrink-0" />
                <span>Tengo una duda</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER COMPACTO */}
      <footer
        className={`cv-footer cv-section-pad border-t px-5 py-9 pb-28 sm:pb-10 ${
          isLightMode
            ? 'bg-[#EFE7D8] border-[#7A4E1D]/25 text-[#1C140E]'
            : 'bg-[#000000] border-[#CFA052]/18 text-[#F5F6F8]'
        }`}
      >
        <div className="max-w-[1140px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <strong className="font-criolloDisplay text-2xl font-bold uppercase tracking-wide">
            ACADEMIA DE ESGRIMA{' '}
            <span className={isLightMode ? 'text-[#7A4E1D]' : 'text-[#E2B665]'}>CRIOLLA</span>
          </strong>
          <p className={`text-xs ${isLightMode ? 'text-[#5A4636]' : 'text-[#A6ABB8]'}`}>
            © 2026 Academia de Esgrima Criolla — Maestro Jorge Prina. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* ============================================================
          BARRA DE COMPRA FIJA ABAJO (SE OCULTA AL VER PRECIOS)
         ============================================================ */}
      {!isPricesVisible && (
        <div
          className={`cv-sticky-bar fixed bottom-0 left-0 right-0 z-50 border-t-2 backdrop-blur-md px-3.5 py-2.5 ${
            isLightMode
              ? 'border-[#A31C22] bg-[#FFFDF7]/96 text-[#1C140E] shadow-[0_-10px_26px_rgba(127,22,27,0.16)]'
              : 'border-[#D12E34] bg-[#0B1B12]/96 text-[#FFFDF7] shadow-[0_-12px_30px_rgba(0,0,0,0.8)]'
          }`}
          style={{ paddingBottom: 'max(0.6rem, env(safe-area-inset-bottom))' }}
        >
          <div className="cv-sticky-bar-inner max-w-[940px] mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="min-w-0">
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider truncate ${
                  isLightMode ? 'text-[#9B161C]' : 'text-[#F7DC94]'
                }`}
              >
                <Gift className="w-3.5 h-3.5 shrink-0" />
                <span>Especial Navidad · {COURSE_CONFIG.promoNavidadPorcentaje} Básico</span>
              </span>
              <div className="flex items-baseline gap-2">
                <strong className="cv-sticky-price block font-criolloDisplay text-2xl font-bold leading-none tabular-nums truncate">
                  {COURSE_CONFIG.precioBasicaArs} ARS
                </strong>
                <span className="text-xs font-sans line-through opacity-70 tabular-nums">
                  {COURSE_CONFIG.precioBasicaListaArs}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleScrollToPrices('Sticky Bar CTA Navidad')}
              className="cv-sticky-cta clip-facon min-h-[48px] px-4 sm:px-5 py-2.5 bg-gradient-to-r from-[#87161B] via-[#C2232A] to-[#87161B] hover:brightness-110 active:scale-[0.98] text-[#FFFDF7] border border-[#F0C778]/85 font-sans text-xs sm:text-sm font-extrabold tracking-wide inline-flex items-center justify-center gap-2 transition-all shrink-0 cursor-pointer whitespace-nowrap"
            >
              <Gift className="w-4 h-4 text-[#F7DC94] shrink-0 hidden sm:inline" />
              <span>Ver promo</span>
              <ArrowRight className="w-4 h-4 text-[#F7DC94] shrink-0" strokeWidth={2.4} />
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
            <p className="font-criolloDisplay text-xl font-bold uppercase text-[#F0C778] flex items-center gap-2 mb-1">
              <Package className="w-5 h-5 shrink-0 text-[#E2B665]" />
              <span>¿Elegiste el Plan Intermedio de {COURSE_CONFIG.precioKitArs} con Kit?</span>
            </p>
            <p className="text-base text-[#D7DBE4] leading-relaxed">
              Escribinos por WhatsApp con tu nombre para indicarnos tu <strong className="text-[#F5F6F8]">talle de remera</strong> y los <strong className="text-[#F5F6F8]">datos de envío gratis</strong> dentro de Argentina para despachar tu cuchillo de entrenamiento y tu remera oficial.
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
