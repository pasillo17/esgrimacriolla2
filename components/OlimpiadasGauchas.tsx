import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import SiteFooter from './SiteFooter';
import { HeaderView } from './Header';

interface OlimpiadasGauchasProps {
  onBack: () => void;
  onNavigate: (view: HeaderView) => void;
}

/**
 * ============================================================================
 * FOTOS REALES DE OLIMPIADAS GAUCHAS (Editable en 1 línea)
 * ============================================================================
 * Pegá acá la URL de tu foto real de Santa Coloma (Quilmes) cuando quieras
 * reemplazar la foto actual del hero o la del archivo de la primera edición.
 */
export const OLIMPIADAS_MEDIA = {
  heroPhoto: 'https://i.imgur.com/s65N47d.jpeg',
  heroAlt: 'Encuentro de Esgrima Criolla y destrezas gauchas en pista',
  archivoPhoto: 'https://i.imgur.com/d8AbAg9.jpeg',
  archivoAlt: 'Registro de la Primera Edición de las Olimpiadas Gauchas en Santa Coloma, Quilmes',
} as const;

const WAITLIST_WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=5492216246179&text=' +
  encodeURIComponent(
    '¡Buenas y Santas! Quiero anotarme en la lista de espera para la próxima edición de las Olimpiadas Gauchas.'
  );

const PRUEBAS_CARTELERA = [
  {
    numero: '01',
    nombre: 'Visteo',
    subtitulo: 'Facón de práctica y poncho',
    descripcion:
      'Encuentro de esgrima criolla a toque controlado. Se evalúan guardia, lectura de distancia, desplazamientos y limpieza técnica.',
  },
  {
    numero: '02',
    nombre: 'Chuza',
    subtitulo: 'Manejo de lanza criolla',
    descripcion:
      'Prueba tradicional con lanza de fuste largo: control de línea, precisión, firmeza de postura y dominio en espacio abierto.',
  },
  {
    numero: '03',
    nombre: 'Boleadoras',
    subtitulo: 'Tiro de precisión criolla',
    descripcion:
      'Destreza gaucha de revoleo y suelta sobre blanco reglamentario, poniendo a prueba ritmo, cálculo y templanza.',
  },
  {
    numero: '04',
    nombre: 'Clavada',
    subtitulo: 'Lanzamiento tradicional de cuchillo',
    descripcion:
      'Prueba de lanzamiento sobre blanco de madera a distancia pautada, con énfasis en técnica, foco y control del giro.',
  },
];

const OlimpiadasGauchas: React.FC<OlimpiadasGauchasProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="min-h-screen bg-void text-stone-200 selection:bg-gold selection:text-void paper-texture pt-20 md:pt-24 overflow-x-hidden relative flex flex-col">
      <div className="fixed inset-0 pointer-events-none z-40 bg-grain opacity-5 mix-blend-overlay" />

      <main className="flex-1 relative z-20">
        {/* ============================================================
            1. HERO TIPO AFICHE DE PULPERÍA CON FOTO REAL + CTA LISTA DE ESPERA
           ============================================================ */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pb-14">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 min-h-[44px] px-1 group inline-flex items-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-wide text-stone-400 hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 group-hover:-translate-x-0.5 transition-transform" />
            <span>Volver al Inicio</span>
          </button>

          {/* Marco doble de afiche tradicional */}
          <div className="border-2 border-gold/55 p-1.5 sm:p-2 bg-card-depth shadow-2xl rounded-sm">
            <div className="relative overflow-hidden border border-gold/40 bg-[#120D0A] min-h-[440px] sm:min-h-[500px] flex flex-col justify-between">
              <img
                src={OLIMPIADAS_MEDIA.heroPhoto}
                alt={OLIMPIADAS_MEDIA.heroAlt}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              {/* Scrim oscuro medido para garantizar lectura blanca/dorada en modo claro y oscuro */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0906]/95 via-[#0D0906]/65 to-[#0D0906]/60"
              />

              {/* Banda superior de cartel */}
              <div className="relative z-10 px-5 sm:px-9 pt-6 sm:pt-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2B665]/30 pb-4">
                <p className="text-[11px] sm:text-xs font-display font-bold uppercase tracking-[0.2em] on-photo-gold">
                  Academia de Esgrima Criolla · Buenas y Santas
                </p>
                <p className="text-[11px] sm:text-xs font-display font-semibold uppercase tracking-[0.16em] on-photo-muted">
                  Encuentro de Destrezas Criollas
                </p>
              </div>

              {/* Cuerpo central del afiche */}
              <div className="relative z-10 px-5 sm:px-9 py-10 sm:py-12 text-center max-w-3xl mx-auto">
                <h1
                  className="font-criolloDisplay font-bold uppercase text-[clamp(44px,11vw,86px)] leading-[0.92] tracking-[0.02em] on-photo-white"
                  style={{ textWrap: 'balance' }}
                >
                  Olimpiadas{' '}
                  <span className="on-photo-gold block sm:inline">Gauchas</span>
                </h1>

                <div className="my-5 flex items-center justify-center gap-3">
                  <span className="h-px w-10 sm:w-16 bg-[#F0C778]/65" aria-hidden="true" />
                  <p className="font-criolloSerif italic text-base sm:text-xl on-photo-gold">
                    Visteo · Chuza · Boleadoras · Clavada
                  </p>
                  <span className="h-px w-10 sm:w-16 bg-[#F0C778]/65" aria-hidden="true" />
                </div>

                <p className="font-sans text-sm sm:text-base on-photo-muted leading-relaxed max-w-xl mx-auto">
                  Jornada abierta de destrezas tradicionales rioplatenses, camaradería en pedana y respeto por el oficio criollo. Anotate en la lista de espera para enterarte apenas se anuncie la próxima edición.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={WAITLIST_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shine-effect w-full sm:w-auto min-h-[52px] px-7 py-3.5 bg-[#D4AA6A] hover:bg-[#E4BC7C] text-[#140E0A] font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.12em] rounded-sm inline-flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.5)] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>Anotarme a la lista de espera</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Remate inferior del cartel */}
              <div className="relative z-10 px-5 sm:px-9 py-3.5 bg-[#0D0906]/85 border-t border-[#E2B665]/30 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs font-display tracking-[0.12em] uppercase on-photo-muted">
                <span>Próxima edición: fecha a confirmar</span>
                <span className="on-photo-gold">Inscripción prioritaria por lista de espera</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. CARTELERA DE CUATRO PRUEBAS
           ============================================================ */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <RevealOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <div className="guardapampa-divider w-44 mx-auto opacity-55 mb-5" aria-hidden="true" />
              <p className="text-xs font-display font-bold uppercase tracking-[0.2em] text-gold mb-1.5">
                Cartelera Oficial
              </p>
              <h2 className="font-criolloDisplay text-3xl sm:text-5xl font-bold uppercase text-stone-100 leading-none">
                Las Cuatro Pruebas
              </h2>
            </div>

            <div className="border-2 border-gold/40 bg-card-depth p-1.5 rounded-sm shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border border-gold/25">
                {PRUEBAS_CARTELERA.map((prueba, idx) => (
                  <article
                    key={prueba.numero}
                    className={`p-6 sm:p-7 flex flex-col justify-between ${
                      idx % 2 === 1 ? 'sm:border-l border-gold/25' : ''
                    } ${idx >= 2 ? 'sm:border-t border-gold/25' : ''}`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3 pb-3 mb-3 border-b border-gold/20">
                        <span className="font-criolloDisplay text-3xl sm:text-4xl font-bold uppercase text-stone-100 leading-none">
                          {prueba.nombre}
                        </span>
                        <span className="font-display text-xs font-extrabold tracking-[0.2em] text-gold tabular-nums">
                          PRUEBA {prueba.numero}
                        </span>
                      </div>
                      <p className="font-criolloSerif italic text-sm sm:text-base text-gold mb-2">
                        {prueba.subtitulo}
                      </p>
                      <p className="font-sans text-sm text-stone-300 leading-relaxed">
                        {prueba.descripcion}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ============================================================
            3. SEGURIDAD Y CATEGORÍAS
           ============================================================ */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="bg-card-depth border border-gold/30 rounded-sm p-6 sm:p-7 shadow-lg">
                <div className="flex items-center gap-2.5 text-gold mb-3">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <p className="text-xs font-display font-bold uppercase tracking-[0.18em]">
                    Seguridad en Pedana
                  </p>
                </div>
                <h2 className="font-display text-2xl font-bold text-stone-100 uppercase tracking-tight mb-3">
                  Práctica cuidada y supervisada
                </h2>
                <ul className="space-y-2.5 font-sans text-sm text-stone-300 leading-relaxed">
                  <li>• En las pruebas de contacto se utilizan simuladores de práctica sin filo real.</li>
                  <li>• Las zonas de tiro de boleadoras y clavada operan con perímetro delimitado y dirección de campo.</li>
                  <li>• Cada instancia cuenta con arbitraje docente y códigos claros de respeto y camaradería.</li>
                </ul>
              </article>

              <article className="bg-card-depth border border-gold/30 rounded-sm p-6 sm:p-7 shadow-lg">
                <div className="flex items-center gap-2.5 text-gold mb-3">
                  <Users className="w-5 h-5 shrink-0" />
                  <p className="text-xs font-display font-bold uppercase tracking-[0.18em]">
                    Categorías y Participación
                  </p>
                </div>
                <h2 className="font-display text-2xl font-bold text-stone-100 uppercase tracking-tight mb-3">
                  Abierto a distintos niveles
                </h2>
                <ul className="space-y-2.5 font-sans text-sm text-stone-300 leading-relaxed">
                  <li>• Divisiones organizadas por experiencia y modalidad para cuidar la paridad en cada prueba.</li>
                  <li>• Pueden sumarse alumnos de las sedes, practicantes a distancia e invitados afines a la disciplina.</li>
                  <li>• El reglamento vigente, cupos y detalles de la próxima edición se informan directamente a la lista de espera.</li>
                </ul>
              </article>
            </div>
          </RevealOnScroll>
        </section>

        {/* ============================================================
            4. ARCHIVO — PRIMERA EDICIÓN (11/10/2026 · SANTA COLOMA, QUILMES)
           ============================================================ */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <RevealOnScroll>
            <div className="border-2 border-gold/45 bg-card-depth rounded-sm overflow-hidden shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-6 relative min-h-[260px] sm:min-h-[320px] bg-[#120D0A]">
                  <img
                    src={OLIMPIADAS_MEDIA.archivoPhoto}
                    alt={OLIMPIADAS_MEDIA.archivoAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D0906]/90 via-[#0D0906]/25 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <p className="text-[11px] font-display font-bold uppercase tracking-[0.18em] on-photo-gold">
                      Registro Histórico · 1.ª Edición
                    </p>
                    <p className="font-criolloDisplay text-2xl uppercase font-bold on-photo-white leading-tight mt-0.5">
                      Santa Coloma, Quilmes
                    </p>
                  </div>
                </div>

                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
                  <p className="text-xs font-display font-bold uppercase tracking-[0.2em] text-gold mb-2">
                    Archivo de la Primera Edición
                  </p>
                  <h2 className="font-criolloDisplay text-3xl sm:text-4xl font-bold uppercase text-stone-100 leading-none mb-4">
                    Primera Jornada Criolla
                  </h2>

                  <div className="space-y-2 mb-5 pb-4 border-b border-gold/20 text-sm font-sans text-stone-200">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gold shrink-0" />
                      <span>
                        <strong className="text-stone-100">Fecha:</strong> 11 de octubre de 2026
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gold shrink-0" />
                      <span>
                        <strong className="text-stone-100">Lugar:</strong> Santa Coloma, Quilmes (Buenos Aires)
                      </span>
                    </p>
                  </div>

                  <p className="font-sans text-sm sm:text-[15px] text-stone-300 leading-relaxed">
                    La primera edición reunió a practicantes y familias alrededor de las cuatro pruebas tradicionales —visteo, chuza, boleadoras y clavada— sentando las bases de un encuentro anual dedicado a mantener vivas nuestras destrezas criollas.
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ============================================================
            5. CIERRE CON CTA A LISTA DE ESPERA
           ============================================================ */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pb-20">
          <RevealOnScroll>
            <div className="border-2 border-gold/50 bg-card-depth p-6 sm:p-10 text-center rounded-sm shadow-xl">
              <div className="guardapampa-divider w-40 mx-auto opacity-55 mb-5" aria-hidden="true" />
              <p className="text-xs font-display font-bold uppercase tracking-[0.2em] text-gold mb-2">
                Próxima Edición · A Confirmar
              </p>
              <h2
                className="font-criolloDisplay text-3xl sm:text-5xl font-bold uppercase text-stone-100 leading-[0.96]"
                style={{ textWrap: 'balance' }}
              >
                ¿Querés participar o asistir a la próxima?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-stone-300 max-w-xl mx-auto leading-relaxed">
                Dejanos tu contacto por WhatsApp para sumarte a la lista de espera y recibir primero el anuncio oficial de sede, fecha y apertura de inscripciones.
              </p>

              <div className="mt-7 flex justify-center">
                <a
                  href={WAITLIST_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shine-effect w-full sm:w-auto min-h-[52px] px-8 py-3.5 bg-gold hover:brightness-105 text-void font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] rounded-sm inline-flex items-center justify-center gap-2.5 shadow-lg transition-all whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>Sumarme a la lista de espera</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};

export default OlimpiadasGauchas;
