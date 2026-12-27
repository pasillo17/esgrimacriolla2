import React, { useEffect, useRef } from 'react';
import SiteFooter from './SiteFooter';
import { HeaderView } from './Header';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface OlimpiadasGauchasProps {
  onBack?: () => void;
  onNavigate: (view: HeaderView) => void;
}

export const OLIMPIADAS_MEDIA = {
  hero: MEDIA_ASSETS.olimpiadasSantaColoma,
  heroAlt:
    'Foto grupal oficial de la Primera Edición de las Olimpiadas Gauchas en la Casa Histórica de Santa Coloma, Quilmes',
  archivo: MEDIA_ASSETS.olimpiadasSantaColoma,
  archivoAlt:
    'Participantes, familias y docentes en la Primera Edición de las Olimpiadas Gauchas — 11 de octubre de 2026, Casa Histórica de Santa Coloma, Quilmes',
};

export interface PalmaresRegistro {
  pruebaRomano: 'I' | 'II' | 'III' | 'IV';
  pruebaNombre: string;
  categoria?: string;
  ganador: string;
  detalle?: string;
}

export const PALMARES_PRIMERA_EDICION: PalmaresRegistro[] = [];

const WHATSAPP_COMPETIR_URL =
  'https://api.whatsapp.com/send?phone=5492216246179&text=' +
  encodeURIComponent(
    '¡Buenas y Santas! Quiero competir y anotarme en la lista de espera para la próxima edición de las Olimpiadas Gauchas.'
  );

const WHATSAPP_ESPECTADOR_URL =
  'https://api.whatsapp.com/send?phone=5492216246179&text=' +
  encodeURIComponent(
    '¡Buenas y Santas! Quiero asistir como público/espectador a la próxima edición de las Olimpiadas Gauchas. ¿Me avisan cuando confirmen fecha y sede?'
  );

const PRUEBAS_CARTELERA: Array<{
  romano: 'I' | 'II' | 'III' | 'IV';
  nombre: string;
  resumen: string;
}> = [
  {
    romano: 'I',
    nombre: 'Visteo',
    resumen:
      'Duelo criollo con facón de práctica y poncho a toque controlado; se evalúan guardia, lectura de distancia, desplazamientos y limpieza técnica.',
  },
  {
    romano: 'II',
    nombre: 'Chuza',
    resumen:
      'Manejo de lanza criolla de fuste largo en pedana; se evalúan control de línea, firmeza de postura y precisión de punta.',
  },
  {
    romano: 'III',
    nombre: 'Boleadoras',
    resumen:
      'Revoleo y suelta sobre blanco reglamentario; se evalúan ritmo de carga, cálculo de distancia, templanza y acierto.',
  },
  {
    romano: 'IV',
    nombre: 'Clavada',
    resumen:
      'Lanzamiento tradicional de cuchillo sobre madera a distancia pautada; se evalúan técnica de suelta, control del giro y consistencia.',
  },
];

const REGLAS_SEGURIDAD = [
  {
    titulo: 'Simuladores sin filo',
    detalle:
      'Todas las pruebas de contacto se disputan con herramientas de práctica sin filo real.',
  },
  {
    titulo: 'Perímetros delimitados',
    detalle:
      'Boleadoras y clavada operan en carriles cerrados con dirección de campo señalizada.',
  },
  {
    titulo: 'Arbitraje docente',
    detalle:
      'Cada ronda cuenta con supervisión directa de instructores y códigos estrictos de camaradería.',
  },
];

const OlimpiadasGauchas: React.FC<OlimpiadasGauchasProps> = ({ onNavigate }) => {
  const expandFrameRef = useRef<HTMLElement | null>(null);

  // Fallback liviano para Animación C (Expand) en navegadores sin CSS `animation-timeline: view()`
  // Solo escritorio >= 768px y desactivado con prefers-reduced-motion: reduce.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const frame = expandFrameRef.current;
    if (!frame) return;

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline: view()');

    if (supportsScrollTimeline) return;

    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const updateExpand = () => {
      rafId = 0;
      if (!mqDesktop.matches || mqReduced.matches) {
        frame.style.setProperty('--expand-p', '1');
        return;
      }
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.92;
      const end = vh * 0.28;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.min(1, Math.max(0, raw));
      frame.style.setProperty('--expand-p', clamped.toFixed(3));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateExpand);
      }
    };

    updateExpand();
    window.addEventListener('scroll', onScroll, { passive: true });
    mqDesktop.addEventListener('change', updateExpand);
    mqReduced.addEventListener('change', updateExpand);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      mqDesktop.removeEventListener('change', updateExpand);
      mqReduced.removeEventListener('change', updateExpand);
    };
  }, []);

  return (
    <div className="min-h-screen bg-void text-stone-200 selection:bg-gold selection:text-void overflow-x-hidden relative flex flex-col">
      <main className="flex-1 relative z-20">
        {/* ============================================================
            BLOQUE 1 — HERO PANTALLA COMPLETA A SANGRE (FOTO REAL DETRÁS)
            Título y CTA visibles de entrada sin esperar animación.
           ============================================================ */}
        <section
          aria-label="Olimpiadas Gauchas"
          className="relative w-full min-h-[100svh] bg-[#100A06] text-[#FCF8F2] flex flex-col justify-between overflow-hidden pt-[76px] md:pt-[96px] pb-7 sm:pb-10"
        >
          <img
            src={OLIMPIADAS_MEDIA.hero.src}
            srcSet={OLIMPIADAS_MEDIA.hero.srcSet}
            sizes="100vw"
            width={OLIMPIADAS_MEDIA.hero.width}
            height={OLIMPIADAS_MEDIA.hero.height}
            alt={OLIMPIADAS_MEDIA.heroAlt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[50%_38%] opacity-35"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0704]/95 via-[#0B0704]/55 to-[#0B0704]/70 pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-3 sm:inset-x-6 top-[72px] md:top-[90px] bottom-3 sm:bottom-5 border border-[#E2B665]/25 pointer-events-none"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 pt-3 sm:pt-5 flex items-center justify-between gap-4">
            <p className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] on-photo-gold">
              ACADEMIA DE ESGRIMA CRIOLLA
            </p>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px flex-1 max-w-[160px] bg-[#F0C778]/45"
            />
            <p className="hidden sm:block font-display text-xs font-semibold uppercase tracking-[0.22em] on-photo-muted">
              BUENAS Y SANTAS
            </p>
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-10 mt-auto pt-6 sm:pt-10">
            <h1 className="w-full font-criolloDisplay font-bold uppercase leading-[0.86] tracking-[-0.015em] text-[clamp(4.1rem,18vw,10.25rem)] select-none">
              <span className="block on-photo-white">OLIMPIADAS</span>
              <span className="block on-photo-gold">GAUCHAS</span>
            </h1>

            <div className="mt-4 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[#F0C778]/45 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-6">
              <div>
                <p className="font-criolloSerif italic text-lg sm:text-2xl md:text-[26px] leading-snug on-photo-white">
                  Visteo · Chuza · Boleadoras · Clavada
                </p>
                <p className="mt-2 font-sans text-xs sm:text-sm on-photo-muted max-w-xl leading-relaxed">
                  Próxima edición: fecha y sede a confirmar · Inscripción prioritaria por lista de espera.
                </p>
              </div>

              <div className="w-full sm:w-auto shrink-0">
                <a
                  href={WHATSAPP_COMPETIR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shine-effect w-full sm:w-auto sm:min-w-[300px] min-h-[56px] px-7 py-4 bg-[#D4AA6A] hover:bg-[#E5BE7F] active:scale-[0.99] text-[#120C07] font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.2em] inline-flex items-center justify-center transition-all shadow-[0_14px_34px_rgba(0,0,0,0.55)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0C778]"
                >
                  QUIERO COMPETIR
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            BLOQUE 2 — CARTELERA DE PULPERÍA (I · II · III · IV)
           ============================================================ */}
        <section
          aria-labelledby="cartelera-pruebas"
          className="w-full bg-void text-stone-200 py-14 sm:py-20 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 sm:pb-8">
              <h2
                id="cartelera-pruebas"
                className="font-criolloDisplay text-3xl sm:text-5xl font-bold uppercase tracking-tight text-stone-100 leading-none"
              >
                Cartelera de Pruebas
              </h2>
              <p className="font-criolloSerif italic text-sm sm:text-base text-gold">
                Cuatro destrezas tradicionales en pedana
              </p>
            </div>

            <ol className="border-t border-gold/40 divide-y divide-gold/30 border-b border-gold/40">
              {PRUEBAS_CARTELERA.map((prueba) => (
                <li
                  key={prueba.romano}
                  className="py-6 sm:py-8 md:py-9 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-6 flex items-baseline gap-4 sm:gap-6">
                    <span className="font-criolloSerif italic font-semibold text-2xl sm:text-3xl md:text-4xl text-gold w-9 sm:w-12 shrink-0 tabular-nums">
                      {prueba.romano}
                    </span>
                    <h3 className="font-criolloDisplay text-4xl sm:text-6xl md:text-[68px] font-bold uppercase tracking-[-0.01em] text-stone-100 leading-[0.92]">
                      {prueba.nombre}
                    </h3>
                  </div>

                  <p className="md:col-span-6 pl-[52px] sm:pl-[72px] md:pl-0 font-sans text-sm sm:text-base text-stone-300 leading-relaxed">
                    {prueba.resumen}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-12 sm:mt-16 flex justify-center">
              <div className="guardapampa-divider w-full max-w-md opacity-60" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ============================================================
            BLOQUE 3 — CEREMONIA Y ARCHIVO (PRIMERA EDICIÓN · 11/10/2026)
            Animación C: Expand de la fotografía real al scrollear (desktop)
           ============================================================ */}
        <section
          aria-labelledby="primera-edicion"
          className="w-full bg-card-depth/45 border-t border-gold/20 py-14 sm:py-20 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 mb-7 sm:mb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2
                  id="primera-edicion"
                  className="font-criolloDisplay text-4xl sm:text-6xl font-bold uppercase tracking-tight text-stone-100 leading-[0.94]"
                >
                  Primera Edición
                </h2>
                <p className="mt-2 font-criolloSerif italic text-lg sm:text-2xl text-gold">
                  11 de octubre de 2026 · Santa Coloma, Quilmes
                </p>
              </div>
              <p className="font-sans text-sm sm:text-base text-stone-300 max-w-md leading-relaxed">
                Jornada fundacional que reunió a practicantes y familias alrededor del visteo, la chuza, las boleadoras y la clavada.
              </p>
            </div>
          </div>

          <div className="olimpiadas-expand-wrap">
            <figure
              ref={expandFrameRef}
              className="olimpiadas-expand-frame w-full max-w-[1440px] mx-auto relative bg-[#120C08] overflow-hidden border-y border-gold/30"
            >
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[720px] overflow-hidden">
                <img
                  src={OLIMPIADAS_MEDIA.archivo.src}
                  srcSet={OLIMPIADAS_MEDIA.archivo.srcSet}
                  sizes="(min-width: 1440px) 1440px, 100vw"
                  width={OLIMPIADAS_MEDIA.archivo.width}
                  height={OLIMPIADAS_MEDIA.archivo.height}
                  alt={OLIMPIADAS_MEDIA.archivoAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_54%]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0704]/85 via-[#0B0704]/15 to-transparent pointer-events-none"
                />

                <figcaption className="absolute inset-x-0 bottom-0 px-5 sm:px-10 py-4 sm:py-6 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.18em] on-photo-gold">
                    Primera Edición · 11/10/2026
                  </span>
                  <span className="font-sans text-xs sm:text-sm on-photo-muted">
                    Santa Coloma, Quilmes · Buenos Aires
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>

          {PALMARES_PRIMERA_EDICION.length > 0 && (
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 mt-10 sm:mt-12">
              <h3 className="font-criolloDisplay text-2xl sm:text-3xl font-bold uppercase text-stone-100 leading-none pb-4 border-b border-gold/30">
                Palmarés Oficial · Primera Edición
              </h3>

              <dl className="divide-y divide-gold/20 border-b border-gold/30">
                {PALMARES_PRIMERA_EDICION.map((item) => (
                  <div
                    key={`${item.pruebaRomano}-${item.categoria || item.ganador}`}
                    className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <dt className="flex items-baseline gap-3">
                      <span className="font-criolloSerif italic text-gold font-semibold">
                        {item.pruebaRomano}
                      </span>
                      <span className="font-criolloDisplay text-xl sm:text-2xl uppercase font-bold text-stone-100">
                        {item.pruebaNombre}
                      </span>
                      {item.categoria && (
                        <span className="font-sans text-xs text-stone-400">
                          · {item.categoria}
                        </span>
                      )}
                    </dt>
                    <dd className="font-sans text-sm sm:text-base font-semibold text-stone-200 pl-6 sm:pl-0">
                      {item.ganador}
                      {item.detalle ? (
                        <span className="font-normal text-stone-400"> · {item.detalle}</span>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>

        {/* ============================================================
            BLOQUE 4 — SEGURIDAD CONCRETA
           ============================================================ */}
        <section
          aria-labelledby="seguridad-pedana"
          className="w-full bg-void border-t border-gold/25 py-12 sm:py-16 md:py-20"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
            <h2
              id="seguridad-pedana"
              className="font-criolloDisplay text-3xl sm:text-4xl font-bold uppercase text-stone-100 leading-none pb-6 border-b border-gold/30"
            >
              Seguridad en Pedana
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold/25 border-b border-gold/30">
              {REGLAS_SEGURIDAD.map((regla, idx) => (
                <div
                  key={regla.titulo}
                  className={`py-5 md:py-7 ${
                    idx === 0
                      ? 'md:pr-7'
                      : idx === 1
                        ? 'md:px-7'
                        : 'md:pl-7'
                  }`}
                >
                  <h3 className="font-display text-base sm:text-lg font-bold text-gold uppercase tracking-wide">
                    {regla.titulo}
                  </h3>
                  <p className="mt-2 font-sans text-sm sm:text-[15px] text-stone-300 leading-relaxed">
                    {regla.detalle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            BLOQUE 5 — CIERRE MONUMENTAL OSCURO
           ============================================================ */}
        <section
          aria-labelledby="cierre-pedana"
          className="w-full bg-[#110B07] text-[#FCF8F2] border-t border-[#E2B665]/35 py-16 sm:py-24 md:py-28 relative overflow-hidden"
        >
          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <div className="guardapampa-divider w-44 mx-auto opacity-55 mb-8" aria-hidden="true" />

            <h2
              id="cierre-pedana"
              className="font-criolloDisplay font-bold uppercase text-[clamp(2.85rem,11.5vw,6.25rem)] leading-[0.92] tracking-[-0.01em] text-[#FCF8F2]"
              style={{ textWrap: 'balance' }}
            >
              ¿Te animás a entrar{' '}
              <span className="text-[#F0C778] block sm:inline">a la pedana?</span>
            </h2>

            <p className="mt-5 font-sans text-sm sm:text-base text-[#E5DAC8] max-w-xl mx-auto leading-relaxed">
              Dejanos tu nombre en la lista de espera para recibir primero la fecha, sede y apertura de cupos de la próxima edición.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col items-center gap-5">
              <a
                href={WHATSAPP_COMPETIR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shine-effect w-full sm:w-auto sm:min-w-[320px] min-h-[56px] px-8 py-4 bg-[#D4AA6A] hover:bg-[#E5BE7F] active:scale-[0.99] text-[#120C07] font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.2em] inline-flex items-center justify-center transition-all shadow-[0_14px_34px_rgba(0,0,0,0.5)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0C778]"
              >
                QUIERO COMPETIR
              </a>

              <a
                href={WHATSAPP_ESPECTADOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2 font-sans text-sm sm:text-[15px] text-[#EDE4D6] hover:text-[#F0C778] underline decoration-[#F0C778]/50 underline-offset-4 transition-colors inline-flex items-center justify-center text-center"
              >
                ¿Preferís asistir como espectador? Avisame por WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};

export default OlimpiadasGauchas;
