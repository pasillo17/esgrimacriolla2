import React, { Suspense, lazy, useMemo, useRef, useState } from 'react';
import {
  ShieldCheck,
  MessageCircle,
  MapPin,
  ExternalLink,
  CalendarCheck,
  Backpack,
  Users,
  Wallet,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import OpcionesDistancia from './OpcionesDistancia';

const SedesMap = lazy(() => import('./SedesMap'));
import {
  SEDES_LIST,
  SEDES_LAST_UPDATED,
  SedeMapFilter,
  buildSedeWhatsapp,
} from '../data/sedesData';
import { PRICING_CONFIG } from '../data/pricingConfig';

interface SedesProps {
  onBack: () => void;
  onOpenVisteador?: () => void;
  onOpenLibro?: () => void;
}

const GENERAL_FIRST_CLASS_WHATSAPP =
  'https://api.whatsapp.com/send?phone=5492216246179&text=' +
  encodeURIComponent(
    'Hola, quiero consultar valores y reservar mi primera clase de Esgrima Criolla.'
  );

const Sedes: React.FC<SedesProps> = ({ onBack, onOpenVisteador, onOpenLibro }) => {
  const [activeZone, setActiveZone] = useState<SedeMapFilter>('all');
  const [selectedSedeId, setSelectedSedeId] = useState<string | null>(null);
  const [focusRequestTick, setFocusRequestTick] = useState(0);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredSedes = useMemo(
    () =>
      activeZone === 'all'
        ? SEDES_LIST
        : SEDES_LIST.filter((sede) => sede.zone === activeZone),
    [activeZone]
  );

  const handleFocusOnMap = (sedeId: string) => {
    const target = SEDES_LIST.find((s) => s.id === sedeId);
    if (target && activeZone !== 'all' && activeZone !== target.zone) {
      setActiveZone(target.zone);
    }
    setSelectedSedeId(sedeId);
    setFocusRequestTick((prev) => prev + 1);
    if (mapContainerRef.current) {
      mapContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const { presencial } = PRICING_CONFIG;

  return (
    <div className="min-h-screen bg-void text-stone-200 selection:bg-gold selection:text-void paper-texture pt-20 md:pt-28 pb-24 overflow-x-hidden relative">
      <div className="fixed inset-0 pointer-events-none z-50 vignette-overlay opacity-60 hidden md:block"></div>
      <div className="fixed inset-0 pointer-events-none z-40 bg-grain opacity-5 mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="flex flex-col items-center mb-8 md:mb-10 text-center mx-auto">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 min-h-[44px] px-3 group flex items-center gap-2 text-stone-300 hover:text-gold transition-colors cursor-pointer"
          >
            <span className="material-icons-outlined text-base group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            <span className="text-sm font-display font-semibold">
              Volver al inicio
            </span>
          </button>

          <p className="text-xs sm:text-sm text-gold uppercase tracking-[0.16em] font-semibold mb-2">
            7 sedes vigentes · 5 en AMBA y La Plata · 2 en Bariloche · Actualizado {SEDES_LAST_UPDATED}
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight mb-4 text-center w-full"
            style={{ textWrap: 'balance' }}
          >
            Clases de Esgrima Criolla — Sedes y Horarios
          </h1>
          <p className="font-sans text-stone-300 text-base md:text-lg max-w-2xl leading-relaxed">
            Elegí tu zona y reservá tu primera clase directamente por WhatsApp.
          </p>
        </div>

        {/* Mapa Interactivo Leaflet + OpenStreetMap (sin API key, carga diferida) */}
        <div ref={mapContainerRef} className="scroll-mt-24">
          <Suspense
            fallback={
              <div className="mb-8 md:mb-10 rounded-md border border-gold/30 bg-card-depth overflow-hidden shadow-xl">
                <div className="px-3.5 sm:px-6 py-3.5 border-b border-gold/20 bg-void/50">
                  <p className="font-display text-xs sm:text-sm font-semibold text-stone-200">
                    Cargando las 7 sedes vigentes...
                  </p>
                </div>
                <div className="w-full h-[300px] sm:h-[360px] md:h-[420px] bg-card-depth animate-pulse" />
              </div>
            }
          >
            <SedesMap
              sedes={SEDES_LIST}
              activeZone={activeZone}
              onZoneChange={setActiveZone}
              selectedSedeId={selectedSedeId}
              onSelectSede={setSelectedSedeId}
              focusRequestTick={focusRequestTick}
            />
          </Suspense>
        </div>

        {/* Grilla de Sedes filtrada en simultáneo con el mapa */}
        <div
          id="sedes-lista"
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 mb-14 md:mb-16"
        >
          {filteredSedes.map((sede, idx) => {
            const isHighlighted = selectedSedeId === sede.id;
            return (
              <article
                key={sede.id}
                data-sede-id={sede.id}
                data-sede-zone={sede.zone}
                className={`group relative bg-card-depth border shadow-2xl transition-all duration-200 flex flex-col h-full rounded-md overflow-hidden ${
                  isHighlighted
                    ? 'border-gold shadow-[0_0_24px_rgba(212,170,106,0.24)]'
                    : 'border-gold/20 hover:border-gold/45'
                }`}
              >
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-card-depth">
                    <img
                      src={sede.image}
                      alt={`${sede.name} — Clases de Esgrima Criolla en ${sede.city}`}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter sepia-[0.15] contrast-110 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"></div>
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                      <div>
                        <p className="on-photo-gold font-display text-xs font-semibold uppercase tracking-wider">
                          {sede.isCentral ? `Sede Principal · ${sede.city}` : sede.city}
                        </p>
                        <h2 className="font-display text-2xl font-bold on-photo-white leading-tight">
                          {sede.name}
                        </h2>
                      </div>
                      <a
                        href={sede.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Cómo llegar a ${sede.name} en Google Maps`}
                        className="shrink-0 min-h-[36px] px-2.5 py-1.5 bg-[#140E0A]/90 hover:bg-[#D4AA6A] text-[#FCF8F2] hover:text-[#140E0A] border border-[#D4AA6A]/55 rounded-md font-display text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Cómo llegar</span>
                      </a>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7 flex flex-col flex-grow">
                    <p className="font-sans text-stone-200 text-sm font-medium mb-4">
                      {sede.instructor}
                    </p>

                    <div className="space-y-2.5 border-t border-gold/15 pt-4 mb-6">
                      <div className="flex items-start gap-2.5 text-stone-200">
                        <span className="material-icons-outlined text-gold text-base mt-0.5 shrink-0" aria-hidden="true">
                          location_on
                        </span>
                        <span className="font-sans text-sm sm:text-[0.95rem]">{sede.address}</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-stone-200">
                        <span className="material-icons-outlined text-gold text-base mt-0.5 shrink-0" aria-hidden="true">
                          schedule
                        </span>
                        <span className="font-sans text-sm sm:text-[0.95rem]">{sede.schedule}</span>
                      </div>
                    </div>

                    <div className="mt-auto flex flex-col gap-2.5">
                      <a
                        href={buildSedeWhatsapp(sede.name, sede.city)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[48px] py-3 bg-gold text-void font-display font-bold text-sm hover:bg-stone-100 transition-colors flex items-center justify-center gap-2 rounded-md"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        Reservar por WhatsApp
                      </a>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleFocusOnMap(sede.id)}
                          disabled={!sede.coordsVerified || !sede.coords}
                          className="w-full min-h-[44px] py-2.5 border border-gold/25 text-stone-200 font-display text-xs font-semibold hover:bg-gold/10 hover:border-gold/55 hover:text-gold disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 rounded-md cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          Ver en el mapa
                        </button>
                        <a
                          href={sede.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full min-h-[44px] py-2.5 bg-gold/10 border border-gold/25 text-gold font-display text-xs font-semibold hover:bg-gold/20 hover:border-gold/60 transition-colors flex items-center justify-center gap-1.5 rounded-md"
                        >
                          <span className="material-icons-outlined text-base" aria-hidden="true">
                            camera_alt
                          </span>
                          Instagram
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
            );
          })}
        </div>

        {/* Bloque Producto "Tu Primera Clase" + Tarifas Fijas Configurables */}
        <RevealOnScroll>
          <section
            aria-labelledby="primera-clase-heading"
            className="mb-14 md:mb-16 bg-card-depth border border-gold/30 rounded-md p-6 sm:p-8 lg:p-10 shadow-2xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-gold/15 mb-6">
              <div>
                <p className="text-xs sm:text-sm text-gold uppercase tracking-[0.16em] font-semibold mb-1.5">
                  Empezá sin experiencia previa
                </p>
                <h2
                  id="primera-clase-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-stone-100 tracking-tight"
                >
                  Tu primera clase de Esgrima Criolla
                </h2>
              </div>
              <span className="text-xs font-sans text-stone-300">
                Información vigente · {PRICING_CONFIG.lastUpdatedLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-7">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-2 text-gold font-display text-sm font-semibold">
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>Qué pasa en tu primera clase</span>
                </p>
                <p className="font-sans text-sm text-stone-200 leading-relaxed">
                  {presencial.quePasa}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-2 text-gold font-display text-sm font-semibold">
                  <Backpack className="w-4 h-4 shrink-0" />
                  <span>Qué tenés que llevar</span>
                </p>
                <p className="font-sans text-sm text-stone-200 leading-relaxed">
                  {presencial.queLlevar}. <strong>{presencial.materialIncluido}.</strong>
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-2 text-gold font-display text-sm font-semibold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Seguridad y protecciones</span>
                </p>
                <p className="font-sans text-sm text-stone-200 leading-relaxed">
                  {presencial.seguridad}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-2 text-gold font-display text-sm font-semibold">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Edad mínima y duración</span>
                </p>
                <p className="font-sans text-sm text-stone-200 leading-relaxed">
                  {presencial.edadMinima}. Duración habitual: {presencial.duracion}.
                </p>
              </div>

              <div className="md:col-span-2 bg-void/65 border border-gold/25 rounded-md p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-2 text-gold font-display text-sm font-semibold mb-1">
                    <Wallet className="w-4 h-4 shrink-0" />
                    <span>Arancel y reserva</span>
                  </p>
                  {presencial.clasePruebaPrecio || presencial.cuotaMensualPrecio ? (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone-100 font-display font-bold tabular-nums">
                      {presencial.clasePruebaPrecio && (
                        <span>Primera clase: {presencial.clasePruebaPrecio}</span>
                      )}
                      {presencial.cuotaMensualPrecio && (
                        <span>Cuota mensual: {presencial.cuotaMensualPrecio}</span>
                      )}
                    </div>
                  ) : (
                    <p className="font-sans text-sm text-stone-200 leading-relaxed">
                      {presencial.notaArancel}
                    </p>
                  )}
                </div>

                <a
                  href={GENERAL_FIRST_CLASS_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 min-h-[46px] px-5 py-2.5 bg-gold text-void hover:bg-stone-100 font-display font-bold text-sm rounded-md inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Consultar y reservar</span>
                </a>
              </div>
            </div>
          </section>
        </RevealOnScroll>

        <OpcionesDistancia
          variant="embedded"
          onOpenVisteador={() => {
            if (onOpenVisteador) {
              onOpenVisteador();
            } else {
              onBack();
            }
          }}
          onOpenLibro={() => {
            if (onOpenLibro) {
              onOpenLibro();
            } else {
              onBack();
            }
          }}
        />
      </div>
    </div>
  );
};

export default Sedes;
