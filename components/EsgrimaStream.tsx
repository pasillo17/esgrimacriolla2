import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CalendarPlus,
  Check,
  Clock,
  Download,
  ExternalLink,
  MessageCircle,
  Play,
  Radio,
  Share2,
  Users,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import YouTubeFacade from './YouTubeFacade';
import { STREAM_LIVE_CONTROL, useIsStreamLive } from '../data/streamStatus';
import { MEDIA_ASSETS, ResponsiveImageAsset } from '../data/mediaAssets';

// ============================================================================
// BLOQUE ÚNICO EDITABLE — ESGRIMA CRIOLLA STREAM
// Actualizá aquí el lema, el próximo episodio, la foto grupal, los integrantes
// y los videos sin necesidad de tocar el diseño ni la estructura de la página.
// ============================================================================
export interface StreamIntegrante {
  id: string;
  nombre: string;
  rol: string;
  frase: string;
}

export interface StreamVideoItem {
  id: string;
  titulo: string;
  descripcion: string;
  youtubeUrl: string; // Acepta link completo (watch?v=, youtu.be/, live/) o ID de YouTube
  poster: ResponsiveImageAsset;
}

export const STREAM_CONFIG = {
  // FRASE INSIGNIA (se muestra destacada en el Hero y sobre la foto grupal)
  lema: '¡La tecnología del hoy al servicio del ayer!',

  // 1. HERO
  hero: {
    etiquetaSuperior: 'Estudio en Vivo · Academia de Esgrima Criolla',
    titulo: 'Esgrima Criolla Stream',
    bajada:
      'Charlas en vivo sobre esgrima criolla, historia del combate gaucho, técnica tradicional y cultura de nuestra tierra.',
    textoBotonYoutube: 'Ver en YouTube',
    linkCanalYoutube: 'https://www.youtube.com/c/esgrimacriolla',
    imagenFondoHero: MEDIA_ASSETS.visteoDuelo.src,
  },

  // 2. PRÓXIMO STREAM
  // Formato de fechaIsoArgentina: 'AAAA-MM-DDTHH:MM:00-03:00' (hora de Argentina, UTC-3).
  // Cuando pase esa fecha (o si dejás fechaIsoArgentina vacío ''), la tarjeta mostrará "Próximamente".
  proximoStream: {
    titulo: 'Especial de Fin de Año',
    descripcion:
      'Despedimos el año en vivo repasando lo mejor de la academia, historias criollas, preguntas de la comunidad y lo que viene para el próximo ciclo.',
    fechaVisible: 'Sábado 19 de diciembre',
    horaVisible: '19:30 hs (hora de Argentina)',
    fechaIsoArgentina: STREAM_LIVE_CONTROL.fechaIsoArgentina,
    duracionMinutos: STREAM_LIVE_CONTROL.duracionMinutos,
    linkRecordatorioYoutube: 'https://www.youtube.com/c/esgrimacriolla',
    proximamenteTitulo: 'Próximamente',
    proximamenteDescripcion:
      'Estamos preparando la próxima emisión en vivo de Esgrima Criolla Stream. Activá las notificaciones en nuestro canal de YouTube para enterarte apenas anunciemos la nueva fecha.',
  },

  // 3. EQUIPO E INTEGRANTES (foto grupal + 4 perfiles editables)
  equipo: {
    fotoGrupalUrl: MEDIA_ASSETS.streamEquipo.src,
    fotoGrupalAlt:
      'Conductores de Esgrima Criolla Stream: Cristian Ciarlo, Luisina Montero, Jorge Prina y Ariel "Doc" Antivero',
    epigrafeFoto: 'Cristian Ciarlo · Luisina Montero · Jorge Prina · Ariel "Doc" Antivero',
    integrantes: [
      {
        id: 'cristian-ciarlo',
        nombre: 'Cristian Ciarlo',
        rol: 'Conductor · Práctica y Oficio',
        frase:
          'Análisis del entrenamiento real, el manejo del hierro y el poncho y la vivencia en cada sede.',
      },
      {
        id: 'luisina-montero',
        nombre: 'Luisina Montero',
        rol: 'Conductora · Cultura Gaucha',
        frase:
          'Mirada atenta a nuestras raíces, las historias de la tierra y la comunidad que mantiene vivo este arte.',
      },
      {
        id: 'jorge-prina',
        nombre: 'Jorge Prina',
        rol: 'Conductor · Tradición y Técnica',
        frase:
          'La historia viva de la esgrima criolla contada desde el rigor técnico y el respeto por nuestra tradición.',
      },
      {
        id: 'ariel-antivero',
        nombre: 'Ariel "Doc" Antivero',
        rol: 'Conductor · Historia y Debate',
        frase:
          'Investigación, contexto histórico y charlas abiertas sobre el espíritu criollo y sus protagonistas.',
      },
    ] as StreamIntegrante[],
  },

  // 4. VIDEOS DE YOUTUBE (2 o 3 videos embebidos)
  // Pegá el link de cada stream en youtubeUrl. Si queda vacío, muestra acceso directo al canal sin marco roto.
  videos: [
    {
      id: 'masterclass-cuchillos-criollos',
      titulo: 'MasterClass de Cuchillos Criollos',
      descripcion:
        'Recorrido a fondo por los cuchillos tradicionales rioplatenses, sus tipos de hojas, usos e historia en el campo.',
      youtubeUrl: 'https://www.youtube.com/live/5wMPLDCFdBY?si=MSOhOBrJ-F4L6BAg',
      poster: MEDIA_ASSETS.streamVid1,
    },
    {
      id: 'defensa-personal-esgrima-criolla',
      titulo: 'La Defensa Personal y la Esgrima Criolla',
      descripcion:
        'Análisis sobre los principios defensivos, la lectura de distancia y la vigencia práctica de nuestra esgrima.',
      youtubeUrl: 'https://www.youtube.com/live/tTSjQ2x1ZhY?si=DaM3zbL9BtNAL0TL',
      poster: MEDIA_ASSETS.streamVid2,
    },
    {
      id: 'mitos-y-verdades-del-gaucho',
      titulo: 'Mitos y Verdades del Gaucho',
      descripcion:
        'Charla abierta desarmando mitos populares y rescatando la verdadera historia y cultura del gaucho.',
      youtubeUrl: 'https://www.youtube.com/live/02zUYKP-W-U?si=CL_Fgpit8DPxDb7s',
      poster: MEDIA_ASSETS.streamVid3,
    },
  ] as StreamVideoItem[],

  // 5. CIERRE Y REDES
  cierre: {
    titulo: 'Seguí el stream y vení a entrenar',
    bajada:
      'Sumate a la comunidad en cada transmisión en vivo y animate a dar tus primeros pasos en nuestras clases presenciales u online.',
    linkInstagram: 'https://www.instagram.com/esgrima_criolla/',
    linkYoutube: 'https://www.youtube.com/c/esgrimacriolla',
    linkInscripcion:
      'https://api.whatsapp.com/send?phone=5492216246179&text=' +
      encodeURIComponent(
        '¡Buenas y Santas! Vengo desde Esgrima Criolla Stream y quiero consultar para sumarme a las clases.'
      ),
    textoBotonInscripcion: 'Inscribirme a las clases',
  },
};

// ============================================================================
// UTILIDADES: CONTADOR, CALENDARIO Y PARSER DE YOUTUBE
// ============================================================================
interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

const getCountdown = (isoDate: string): CountdownState => {
  if (!isoDate.trim()) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }
  const targetMs = Date.parse(isoDate);
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }
  const diffMs = targetMs - Date.now();
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isExpired: false };
};

const padTwo = (value: number): string => String(value).padStart(2, '0');

const formatUtcCalendarStamp = (date: Date): string =>
  date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

const buildGoogleCalendarUrl = (
  title: string,
  description: string,
  isoStart: string,
  durationMinutes: number,
  locationUrl: string
): string => {
  const startMs = Date.parse(isoStart);
  if (Number.isNaN(startMs)) return locationUrl;
  const startDate = new Date(startMs);
  const endDate = new Date(startMs + durationMinutes * 60 * 1000);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Esgrima Criolla Stream — ${title}`,
    dates: `${formatUtcCalendarStamp(startDate)}/${formatUtcCalendarStamp(endDate)}`,
    details: `${description}\n\nMirá la transmisión en vivo en YouTube: ${locationUrl}`,
    location: locationUrl,
    ctz: 'America/Argentina/Buenos_Aires',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

const escapeIcsText = (text: string): string =>
  text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

const downloadIcsFile = (
  title: string,
  description: string,
  isoStart: string,
  durationMinutes: number,
  locationUrl: string
) => {
  const startMs = Date.parse(isoStart);
  if (Number.isNaN(startMs) || typeof document === 'undefined') return;
  const startDate = new Date(startMs);
  const endDate = new Date(startMs + durationMinutes * 60 * 1000);
  const nowStamp = formatUtcCalendarStamp(new Date());

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Academia de Esgrima Criolla//Esgrima Criolla Stream//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:stream-${startMs}@esgrimacriolla.com.ar`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${formatUtcCalendarStamp(startDate)}`,
    `DTEND:${formatUtcCalendarStamp(endDate)}`,
    `SUMMARY:${escapeIcsText(`Esgrima Criolla Stream — ${title}`)}`,
    `DESCRIPTION:${escapeIcsText(`${description}\nVer en YouTube: ${locationUrl}`)}`,
    `LOCATION:${escapeIcsText(locationUrl)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = 'esgrima-criolla-stream.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
};

const extractYouTubeId = (input: string): string | null => {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

      const segments = parsed.pathname.split('/').filter(Boolean);
      const markerIdx = segments.findIndex((seg) => ['embed', 'live', 'shorts', 'v'].includes(seg));
      if (markerIdx !== -1 && segments[markerIdx + 1]) {
        const candidate = segments[markerIdx + 1];
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }
  return null;
};

// Cruz Pampa sutil como motivo criollo de identidad
const PampaOrnament: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M12 2L15 5H18V9L22 12L18 15V19H15L12 22L9 19H6V15L2 12L6 9V5H9L12 2Z"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <rect x="10.2" y="10.2" width="3.6" height="3.6" transform="rotate(45 12 12)" fill="currentColor" />
  </svg>
);

const YoutubeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" fill="currentColor" stroke="none" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface EsgrimaStreamProps {
  onBack: () => void;
}

const EsgrimaStream: React.FC<EsgrimaStreamProps> = ({ onBack }) => {
  const { lema, hero, proximoStream, equipo, videos, cierre } = STREAM_CONFIG;

  const isStreamLive = useIsStreamLive();
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown(proximoStream.fechaIsoArgentina)
  );
  const [isCalendarMenuOpen, setIsCalendarMenuOpen] = useState(false);
  const [icsDownloaded, setIcsDownloaded] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [groupPhotoFailed, setGroupPhotoFailed] = useState(false);
  const calendarMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    const streamTitle = `Esgrima Criolla Stream | ${lema}`;
    const streamDescription = `${lema} ${hero.bajada}`;
    const streamImage = `${window.location.origin}/og/stream.jpg`;
    const basePath = window.location.pathname
      .replace(/\/esgrima-criolla-stream(?:\/index\.html)?\/?$/i, '')
      .replace(/\/index\.html$/i, '')
      .replace(/\/+$/, '');
    const streamUrl = `${window.location.origin}${basePath}/esgrima-criolla-stream`;

    document.title = streamTitle;

    const metaUpdates: Array<{ selector: string; content: string }> = [
      { selector: 'meta[name="description"]', content: streamDescription },
      { selector: 'meta[property="og:title"]', content: 'Esgrima Criolla Stream — Charlas en vivo sobre esgrima criolla y cultura gaucha' },
      { selector: 'meta[property="og:description"]', content: streamDescription },
      { selector: 'meta[property="og:image"]', content: streamImage },
      { selector: 'meta[name="twitter:title"]', content: streamTitle },
      { selector: 'meta[name="twitter:description"]', content: streamDescription },
      { selector: 'meta[name="twitter:image"]', content: streamImage },
    ];

    const previousValues: Array<{ el: HTMLMetaElement; prev: string | null }> = [];
    metaUpdates.forEach(({ selector, content }) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        previousValues.push({ el, prev: el.getAttribute('content') });
        el.setAttribute('content', content);
      }
    });

    let ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    let createdOgUrl = false;
    const prevOgUrl = ogUrlEl?.getAttribute('content') ?? null;
    if (!ogUrlEl) {
      ogUrlEl = document.createElement('meta');
      ogUrlEl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlEl);
      createdOgUrl = true;
    }
    ogUrlEl.setAttribute('content', streamUrl);

    return () => {
      document.title = prevTitle;
      previousValues.forEach(({ el, prev }) => {
        if (prev !== null) el.setAttribute('content', prev);
      });
      if (createdOgUrl && ogUrlEl?.parentNode) {
        ogUrlEl.parentNode.removeChild(ogUrlEl);
      } else if (ogUrlEl && prevOgUrl !== null) {
        ogUrlEl.setAttribute('content', prevOgUrl);
      }
    };
  }, [lema, hero.bajada, equipo.fotoGrupalUrl]);

  useEffect(() => {
    const update = () => setCountdown(getCountdown(proximoStream.fechaIsoArgentina));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [proximoStream.fechaIsoArgentina]);

  useEffect(() => {
    if (!isCalendarMenuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (calendarMenuRef.current && !calendarMenuRef.current.contains(event.target as Node)) {
        setIsCalendarMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCalendarMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCalendarMenuOpen]);

  const googleCalendarHref = buildGoogleCalendarUrl(
    proximoStream.titulo,
    proximoStream.descripcion,
    proximoStream.fechaIsoArgentina,
    proximoStream.duracionMinutos,
    proximoStream.linkRecordatorioYoutube
  );

  const handleDownloadIcs = () => {
    downloadIcsFile(
      proximoStream.titulo,
      proximoStream.descripcion,
      proximoStream.fechaIsoArgentina,
      proximoStream.duracionMinutos,
      proximoStream.linkRecordatorioYoutube
    );
    setIcsDownloaded(true);
    setIsCalendarMenuOpen(false);
    window.setTimeout(() => setIcsDownloaded(false), 3200);
  };

  const handleShareStream = async () => {
    if (typeof window === 'undefined') return;
    const basePath = window.location.pathname
      .replace(/\/esgrima-criolla-stream(?:\/index\.html)?\/?$/i, '')
      .replace(/\/index\.html$/i, '')
      .replace(/\/+$/, '');
    const shareUrl = `${window.location.origin}${basePath}/esgrima-criolla-stream`;
    const shareTitle = 'Esgrima Criolla Stream';
    const shareText = `${lema} ${hero.bajada}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        // Si el usuario cancela o falla el menú nativo, copiamos el enlace
      }
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = shareUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2800);
    } catch {
      setShareCopied(false);
    }
  };

  const hasValidGroupPhoto = Boolean(equipo.fotoGrupalUrl.trim()) && !groupPhotoFailed;

  return (
    <div className="esgrima-stream-page min-h-screen stream-studio-bg text-stone-200 selection:bg-gold selection:text-void relative z-20 overflow-x-hidden pt-20 md:pt-28 pb-16">
      <main className="relative z-10">
        {/* ============================================================
            1. HERO — ESTUDIO MODERNO + LEMA INSIGNIA
           ============================================================ */}
        <section className="relative overflow-hidden border-b border-gold/15">
          <img
            src={MEDIA_ASSETS.visteoDuelo.src}
            srcSet={MEDIA_ASSETS.visteoDuelo.srcSet}
            sizes="100vw"
            width={MEDIA_ASSETS.visteoDuelo.width}
            height={MEDIA_ASSETS.visteoDuelo.height}
            alt="Atmósfera de Esgrima Criolla"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.11] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="stream-hero-orb absolute -top-24 right-[-10%] w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-gradient-to-b from-void/55 via-void/75 to-void/95"
          />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-10 sm:pb-20 md:pt-12 md:pb-24">
            <div className="stream-enter mb-8 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onBack}
                className="min-h-[44px] px-1 inline-flex items-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-wide text-stone-400 hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>Volver al Inicio</span>
              </button>

              <button
                type="button"
                onClick={handleShareStream}
                aria-label="Compartir enlace de Esgrima Criolla Stream"
                className="min-h-[44px] px-4 py-2 rounded-xl border border-gold/30 hover:border-gold bg-void/45 hover:bg-gold/10 text-stone-200 hover:text-gold font-display text-xs sm:text-sm font-semibold tracking-wide inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                {shareCopied ? (
                  <>
                    <Check className="w-4 h-4 text-gold shrink-0" />
                    <span className="text-gold">Link copiado</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-gold shrink-0" />
                    <span>Compartir</span>
                  </>
                )}
              </button>
            </div>

            <div className="max-w-4xl">
              <p
                className="stream-enter flex flex-wrap items-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-[0.12em] text-gold mb-4"
                style={{ animationDelay: '50ms' }}
              >
                <PampaOrnament className="w-4 h-4 shrink-0" />
                <span>{hero.etiquetaSuperior}</span>
                {isStreamLive && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-[#B91C1C] text-[#FFFFFF] text-[10px] font-display font-extrabold uppercase tracking-[0.12em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] animate-pulse" aria-hidden="true" />
                    EN VIVO
                  </span>
                )}
              </p>

              <h1
                className="stream-enter font-criolloDisplay font-bold uppercase text-[clamp(44px,11vw,86px)] leading-[0.93] tracking-tight text-stone-100"
                style={{ textWrap: 'balance', animationDelay: '110ms' }}
              >
                Esgrima Criolla{' '}
                <span className="font-criolloSerif italic font-semibold normal-case text-gold block sm:inline">
                  Stream
                </span>
              </h1>

              {/* Frase insignia en el Hero */}
              <p
                className="stream-enter font-criolloSerif italic text-xl sm:text-2xl md:text-[28px] leading-snug text-gold mt-5 max-w-2xl"
                style={{ textWrap: 'balance', animationDelay: '170ms' }}
              >
                “{lema}”
              </p>

              <p
                className="stream-enter font-sans text-base sm:text-lg text-stone-300 leading-relaxed mt-4 max-w-2xl"
                style={{ animationDelay: '220ms' }}
              >
                {hero.bajada}
              </p>

              <div
                className="stream-enter mt-8 flex flex-col sm:flex-row sm:items-center gap-4"
                style={{ animationDelay: '270ms' }}
              >
                <a
                  href={hero.linkCanalYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group shine-effect w-full sm:w-auto min-h-[52px] px-7 py-3.5 bg-gold hover:brightness-105 active:scale-[0.99] text-void font-display text-sm sm:text-base font-extrabold tracking-wide rounded-xl inline-flex items-center justify-center gap-2.5 shadow-[0_14px_34px_rgba(212,170,106,0.28)] transition-all whitespace-nowrap"
                >
                  <YoutubeIcon className="w-5 h-5 shrink-0" />
                  <span>{hero.textoBotonYoutube}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <span className="text-xs sm:text-sm text-stone-400 font-sans">
                  Charlas abiertas · Historia, técnica y cultura gaucha en vivo
                </span>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/45 to-transparent" aria-hidden="true" />
        </section>

        {/* ============================================================
            2. PRÓXIMO STREAM (TARJETA DESTACADA EN CRISTAL OSCURO)
           ============================================================ */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <RevealOnScroll>
              <div className="stream-glass-featured rounded-2xl overflow-visible relative">
                {/* Filete superior de estudio en latón y lacre */}
                <div
                  aria-hidden="true"
                  className="h-[2px] w-full rounded-t-2xl bg-gradient-to-r from-transparent via-gold to-oxblood/80"
                />

                <div className="p-6 sm:p-8 md:p-10 lg:p-12">
                  {!countdown.isExpired ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      {/* Información del próximo episodio */}
                      <div className="lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-[0.08em] text-gold mb-3">
                          <Radio className="w-4 h-4 shrink-0" />
                          <span>Próximo Stream</span>
                          <span aria-hidden="true" className="text-gold/45">·</span>
                          <span className="text-stone-300 font-sans font-medium">
                            En vivo por YouTube
                          </span>
                        </div>

                        <h2
                          className="font-criolloDisplay font-bold uppercase text-[clamp(34px,7.5vw,56px)] leading-[0.98] text-stone-100"
                          style={{ textWrap: 'balance' }}
                        >
                          {proximoStream.titulo}
                        </h2>

                        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm sm:text-base font-semibold text-stone-100">
                          <span className="inline-flex items-center gap-2 text-gold">
                            <Clock className="w-4 h-4 shrink-0" />
                            <span>{proximoStream.fechaVisible}</span>
                          </span>
                          <span aria-hidden="true" className="text-gold/45">·</span>
                          <span>{proximoStream.horaVisible}</span>
                        </div>

                        <p className="font-sans text-sm sm:text-base text-stone-300 leading-relaxed mt-4 max-w-xl">
                          {proximoStream.descripcion}
                        </p>

                        {/* Botones de acción: Activar recordatorio + Agregar al calendario */}
                        <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <a
                            href={proximoStream.linkRecordatorioYoutube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group shine-effect min-h-[50px] px-6 py-3 bg-gold hover:brightness-105 active:scale-[0.99] text-void font-display text-sm font-extrabold tracking-wide rounded-xl inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap"
                          >
                            <Bell className="w-4 h-4 shrink-0" />
                            <span>Activar recordatorio</span>
                          </a>

                          <div ref={calendarMenuRef} className="relative">
                            <button
                              type="button"
                              aria-expanded={isCalendarMenuOpen}
                              aria-haspopup="menu"
                              onClick={() => setIsCalendarMenuOpen((open) => !open)}
                              className="w-full sm:w-auto min-h-[50px] px-5 py-3 border border-gold/40 hover:border-gold bg-void/45 hover:bg-gold/10 text-stone-100 font-display text-sm font-bold tracking-wide rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <CalendarPlus className="w-4 h-4 text-gold shrink-0" />
                              <span>Agregar al calendario</span>
                            </button>

                            {isCalendarMenuOpen && (
                              <div
                                role="menu"
                                className="stream-glass-card absolute left-0 sm:left-auto sm:right-0 mt-2 w-full sm:w-64 rounded-xl p-1.5 z-30"
                              >
                                <a
                                  role="menuitem"
                                  href={googleCalendarHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setIsCalendarMenuOpen(false)}
                                  className="min-h-[44px] px-3.5 py-2.5 text-sm font-sans font-semibold text-stone-100 hover:bg-gold/15 hover:text-gold rounded-lg flex items-center justify-between gap-2 transition-colors"
                                >
                                  <span>Google Calendar</span>
                                  <ExternalLink className="w-4 h-4 text-gold shrink-0" />
                                </a>
                                <button
                                  role="menuitem"
                                  type="button"
                                  onClick={handleDownloadIcs}
                                  className="w-full min-h-[44px] px-3.5 py-2.5 text-left text-sm font-sans font-semibold text-stone-100 hover:bg-gold/15 hover:text-gold rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer"
                                >
                                  <span>Apple / Outlook (.ics)</span>
                                  <Download className="w-4 h-4 text-gold shrink-0" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        {icsDownloaded && (
                          <p
                            role="status"
                            className="mt-3 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold"
                          >
                            <Check className="w-4 h-4 shrink-0" />
                            <span>Evento descargado para tu calendario (.ics).</span>
                          </p>
                        )}
                      </div>

                      {/* Contador regresivo en cifras tabulares */}
                      <div className="lg:col-span-5">
                        <p className="text-xs font-display font-semibold tracking-[0.12em] text-stone-400 mb-3 text-left lg:text-center">
                          Faltan para el inicio
                        </p>

                        <div
                          aria-label="Contador regresivo para el próximo stream"
                          className="grid grid-cols-4 gap-2 sm:gap-3"
                        >
                          {[
                            { valor: String(countdown.days), etiqueta: 'Días' },
                            { valor: padTwo(countdown.hours), etiqueta: 'Horas' },
                            { valor: padTwo(countdown.minutes), etiqueta: 'Min' },
                            { valor: padTwo(countdown.seconds), etiqueta: 'Seg' },
                          ].map((unit) => (
                            <div
                              key={unit.etiqueta}
                              className="stream-countdown-tile rounded-xl py-3.5 sm:py-4 px-2 text-center"
                            >
                              <span className="block font-criolloDisplay text-3xl sm:text-4xl md:text-[42px] font-bold leading-none text-gold tabular-nums">
                                {unit.valor}
                              </span>
                              <span className="block mt-1.5 text-[11px] sm:text-xs font-display font-semibold tracking-wider text-stone-300">
                                {unit.etiqueta}
                              </span>
                            </div>
                          ))}
                        </div>

                        <p className="mt-3 text-xs text-stone-400 font-sans text-left lg:text-center">
                          Horario oficial de la República Argentina (GMT-3)
                        </p>
                      </div>
                    </div>
                  ) : (
                    /* Estado automático cuando ya pasó la fecha o no hay nuevo stream cargado */
                    <div className="py-4 sm:py-6 text-center max-w-2xl mx-auto">
                      <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-[0.12em] text-gold mb-3">
                        <Radio className="w-4 h-4 shrink-0" />
                        <span>Próximo Stream</span>
                      </p>

                      <h2 className="font-criolloDisplay font-bold uppercase text-4xl sm:text-5xl text-stone-100 leading-none">
                        {proximoStream.proximamenteTitulo}
                      </h2>

                      <p className="font-sans text-base sm:text-lg text-stone-300 leading-relaxed mt-4">
                        {proximoStream.proximamenteDescripcion}
                      </p>

                      <div className="mt-7 flex justify-center">
                        <a
                          href={proximoStream.linkRecordatorioYoutube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shine-effect min-h-[50px] px-7 py-3 bg-gold hover:brightness-105 text-void font-display text-sm font-extrabold tracking-wide rounded-xl inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap"
                        >
                          <Bell className="w-4 h-4 shrink-0" />
                          <span>Activar recordatorio en YouTube</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ============================================================
            3. INTEGRANTES — FOTO GRUPAL PROTAGONISTA + 4 FICHAS MODERNAS
           ============================================================ */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-gold/15">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
                <div>
                  <p className="flex items-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-[0.12em] text-gold mb-2.5">
                    <Users className="w-4 h-4 shrink-0" />
                    <span>Quiénes hacemos el stream</span>
                  </p>
                  <h2
                    className="font-criolloDisplay font-bold uppercase text-[clamp(34px,7vw,54px)] leading-[0.96] text-stone-100"
                    style={{ textWrap: 'balance' }}
                  >
                    El{' '}
                    <span className="font-criolloSerif italic font-semibold normal-case text-gold">
                      Equipo
                    </span>
                  </h2>
                </div>

                <p className="font-sans text-sm sm:text-base text-stone-400 max-w-md">
                  Cuatro voces alrededor de una misma mesa para mantener viva la conversación criolla.
                </p>
              </div>
            </RevealOnScroll>

            {/* Foto grupal panorámica con lema reforzado */}
            <RevealOnScroll>
              <figure className="stream-photo-frame rounded-2xl overflow-hidden relative mb-6 sm:mb-8">
                <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden">
                  {hasValidGroupPhoto ? (
                    <img
                      src={MEDIA_ASSETS.streamEquipo.src}
                      srcSet={MEDIA_ASSETS.streamEquipo.srcSet}
                      sizes="(max-width: 640px) 94vw, (max-width: 1200px) 92vw, 1152px"
                      width={MEDIA_ASSETS.streamEquipo.width}
                      height={MEDIA_ASSETS.streamEquipo.height}
                      alt={equipo.fotoGrupalAlt}
                      loading="lazy"
                      decoding="async"
                      onError={() => setGroupPhotoFailed(true)}
                      className="w-full h-full object-cover object-[50%_20%]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#231914] via-[#15100D] to-[#0E0B09]">
                      <PampaOrnament className="w-8 h-8 text-gold/70 mb-4" />
                      <p className="font-criolloDisplay text-2xl sm:text-3xl uppercase tracking-wide stream-on-photo-title">
                        Esgrima Criolla Stream
                      </p>
                    </div>
                  )}

                  {/* Velo inferior medido para legibilidad WCAG AA sobre cualquier zona clara de la foto */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/90 via-black/35 to-black/10"
                  />

                  {/* Pie editorial sobre la foto grupal reforzando la frase insignia */}
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-3">
                    <div className="max-w-2xl">
                      <p className="font-criolloSerif italic text-xl sm:text-2xl md:text-3xl font-semibold leading-snug stream-on-photo-accent">
                        “{lema}”
                      </p>
                      <p className="font-sans text-xs sm:text-sm font-medium mt-2 stream-on-photo-meta">
                        {equipo.epigrafeFoto}
                      </p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-xs font-display font-semibold tracking-[0.12em] stream-on-photo-meta shrink-0">
                      <PampaOrnament className="w-4 h-4 stream-on-photo-accent" />
                      <span>Mesa de Transmisión</span>
                    </div>
                  </figcaption>
                </div>
              </figure>
            </RevealOnScroll>

            {/* 4 fichas editoriales limpias en cristal oscuro (sin foto duplicada) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {equipo.integrantes.map((member, idx) => (
                <RevealOnScroll key={member.id} delay={idx * 65}>
                  <article className="stream-glass-card stream-card-hover rounded-2xl p-5 sm:p-6 h-full flex flex-col">
                    <div className="flex items-baseline justify-between gap-3 mb-3">
                      <span className="font-display text-xs font-semibold tracking-[0.14em] text-gold/80 tabular-nums">
                        {padTwo(idx + 1)}
                      </span>
                      <span className="h-px flex-1 bg-gold/20" aria-hidden="true" />
                    </div>

                    <h3 className="font-criolloDisplay text-2xl font-bold uppercase tracking-wide text-stone-100 leading-tight">
                      {member.nombre}
                    </h3>
                    <p className="text-xs sm:text-sm font-display font-semibold text-gold mt-1">
                      {member.rol}
                    </p>

                    <p className="font-criolloSerif italic text-sm sm:text-[15px] text-stone-300 leading-relaxed mt-4 pt-4 border-t border-gold/15">
                      “{member.frase}”
                    </p>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            4. VIDEOS EMBEBIDOS DE YOUTUBE
           ============================================================ */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-gold/15">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 sm:mb-12">
                <div>
                  <p className="flex items-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-[0.12em] text-gold mb-2.5">
                    <YoutubeIcon className="w-4 h-4 shrink-0" />
                    <span>Archivo y episodios</span>
                  </p>
                  <h2
                    className="font-criolloDisplay font-bold uppercase text-[clamp(34px,7vw,54px)] leading-[0.96] text-stone-100"
                    style={{ textWrap: 'balance' }}
                  >
                    Mirá nuestros{' '}
                    <span className="font-criolloSerif italic font-semibold normal-case text-gold">
                      Videos
                    </span>
                  </h2>
                </div>

                <a
                  href={hero.linkCanalYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start md:self-auto min-h-[48px] px-5 py-2.5 border border-gold/40 hover:bg-gold hover:text-void text-gold font-display text-sm font-bold tracking-wide rounded-xl inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>Ver todos los streams</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, idx) => {
                const videoId = extractYouTubeId(video.youtubeUrl);
                return (
                  <RevealOnScroll key={video.id} delay={idx * 75}>
                    <article className="stream-glass-card stream-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
                      <div className="relative aspect-video w-full bg-black border-b border-gold/15 overflow-hidden">
                        {videoId ? (
                          <YouTubeFacade
                            videoId={videoId}
                            title={video.titulo}
                            poster={video.poster}
                            posterAlt={`Miniatura del episodio ${video.titulo}`}
                            sizes="(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 360px"
                          />
                        ) : (
                          <a
                            href={hero.linkCanalYoutube}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ver ${video.titulo} en YouTube`}
                            className="group relative w-full h-full flex flex-col items-center justify-center p-5 text-center"
                          >
                            <img
                              src={MEDIA_ASSETS.visteoDuelo.src}
                              srcSet={MEDIA_ASSETS.visteoDuelo.srcSet}
                              sizes="(max-width: 768px) 94vw, 360px"
                              width={MEDIA_ASSETS.visteoDuelo.width}
                              height={MEDIA_ASSETS.visteoDuelo.height}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              decoding="async"
                              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35" />
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="w-14 h-14 rounded-full bg-gold/95 text-void flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform mb-2.5">
                                <Play className="w-6 h-6 fill-current ml-0.5" />
                              </div>
                              <span className="text-xs font-display font-bold tracking-[0.1em] stream-on-photo-title">
                                Ver episodio en YouTube
                              </span>
                            </div>
                          </a>
                        )}
                      </div>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col">
                        <h3 className="font-criolloDisplay text-xl sm:text-2xl font-bold uppercase tracking-wide text-stone-100 leading-snug">
                          {video.titulo}
                        </h3>
                        <p className="font-sans text-sm sm:text-[15px] text-stone-300 leading-relaxed mt-2">
                          {video.descripcion}
                        </p>
                      </div>
                    </article>
                  </RevealOnScroll>
                );
              })}
            </div>

            {/* Botón inferior centrado para pulgar en celular */}
            <div className="mt-9 flex justify-center">
              <a
                href={hero.linkCanalYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto min-h-[52px] px-7 py-3.5 border border-gold/45 hover:border-gold stream-glass-card hover:bg-gold hover:text-void text-stone-100 font-display text-sm sm:text-base font-bold tracking-wide rounded-xl inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap"
              >
                <YoutubeIcon className="w-5 h-5 text-gold group-hover:text-void shrink-0 transition-colors" />
                <span>Ver todos los streams</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* ============================================================
            5. CIERRE — INVITACIÓN AL STREAM Y A LAS CLASES
           ============================================================ */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-gold/15">
          <div className="max-w-4xl mx-auto">
            <RevealOnScroll>
              <div className="stream-glass-featured rounded-2xl p-7 sm:p-10 md:p-12 text-center relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="h-px w-full max-w-sm mx-auto bg-gradient-to-r from-transparent via-gold/55 to-transparent mb-7"
                />

                <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-[0.12em] text-gold mb-3">
                  <PampaOrnament className="w-4 h-4 shrink-0" />
                  <span>Comunidad y Clases</span>
                </p>

                <h2
                  className="font-criolloDisplay font-bold uppercase text-[clamp(34px,8vw,56px)] leading-[0.96] text-stone-100"
                  style={{ textWrap: 'balance' }}
                >
                  {cierre.titulo}
                </h2>

                <p className="font-sans text-base sm:text-lg text-stone-200 leading-relaxed mt-4 max-w-2xl mx-auto">
                  {cierre.bajada}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                  <a
                    href={cierre.linkInscripcion}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group shine-effect min-h-[54px] px-7 py-3.5 bg-gold hover:brightness-105 active:scale-[0.99] text-void font-display text-sm sm:text-base font-extrabold tracking-wide rounded-xl inline-flex items-center justify-center gap-2.5 shadow-[0_14px_34px_rgba(212,170,106,0.3)] transition-all whitespace-nowrap"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>{cierre.textoBotonInscripcion}</span>
                  </a>

                  <a
                    href={cierre.linkYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[54px] px-6 py-3.5 border border-gold/40 hover:border-gold bg-void/45 hover:bg-gold/10 text-stone-100 font-display text-sm sm:text-base font-bold tracking-wide rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <YoutubeIcon className="w-5 h-5 text-gold shrink-0" />
                    <span>YouTube</span>
                  </a>

                  <a
                    href={cierre.linkInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[54px] px-6 py-3.5 border border-gold/40 hover:border-gold bg-void/45 hover:bg-gold/10 text-stone-100 font-display text-sm sm:text-base font-bold tracking-wide rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <InstagramIcon className="w-5 h-5 text-gold shrink-0" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>
    </div>
  );
};

export default EsgrimaStream;
