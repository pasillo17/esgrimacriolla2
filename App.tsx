import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import Header, { HeaderView } from './components/Header';
import Hero from './components/Hero';
import FeatureCard from './components/FeatureCard';
import AIHistorian from './components/AIHistorian';
import RevealOnScroll from './components/RevealOnScroll';
import ClasesGrid from './components/ClasesGrid';
import Merch from './components/Merch';
import Sedes from './components/Sedes';
import AcademiaOnline from './components/AcademiaOnline';
import CursoVisteador, { PaymentApprovedModal } from './components/CursoVisteador';
import EsgrimaStream from './components/EsgrimaStream';
import OpcionesDistancia from './components/OpcionesDistancia';
import LibroDigital, { preloadBookCovers } from './components/LibroDigital';
import BibliotecaBlog from './components/BibliotecaBlog';
import FaqSection from './components/FaqSection';
import { FEATURES } from './constants';
import {
  OFFICIAL_INSTAGRAM_URL,
  SEDE_CENTRAL,
  SEDES_LIST,
  buildSedeWhatsapp,
} from './data/sedesData';
import { applyRouteSeo } from './services/seoService';

type AppView = HeaderView;

interface ParsedRoute {
  view: AppView;
  blogSlug: string | null;
  isPagoAprobado: boolean;
}

const KNOWN_ROUTE_REGEX =
  /\/(?:sedes|aprende-online|de-cero-a-visteador|esgrima-criolla-stream|biblioteca(?:\/[^/?#]+)?|tienda|libros|libro-digital)(?:\/index\.html)?\/?$/i;

const getBasePath = (pathname: string) =>
  pathname
    .replace(KNOWN_ROUTE_REGEX, '')
    .replace(/\/index\.html$/i, '')
    .replace(/\/+$/, '');

const VIEW_TO_PATH: Record<AppView, string> = {
  home: '/',
  sedes: '/sedes',
  'academia-online': '/aprende-online',
  'curso-visteador': '/de-cero-a-visteador',
  stream: '/esgrima-criolla-stream',
  novedades: '/biblioteca',
  merch: '/tienda',
  'libro-digital': '/libros',
};

const parseRouteFromLocation = (): ParsedRoute => {
  if (typeof window === 'undefined') {
    return { view: 'home', blogSlug: null, isPagoAprobado: false };
  }

  const pathname = window.location.pathname;
  const params = new URLSearchParams(window.location.search);
  const seccion = (params.get('seccion') || '').toLowerCase();
  const isPagoAprobado = params.get('pago') === 'aprobado';

  if (
    isPagoAprobado ||
    /\/de-cero-a-visteador(?:\/index\.html)?\/?$/i.test(pathname) ||
    params.get('curso') === 'de-cero-a-visteador' ||
    seccion === 'de-cero-a-visteador'
  ) {
    return { view: 'curso-visteador', blogSlug: null, isPagoAprobado };
  }

  if (
    /\/esgrima-criolla-stream(?:\/index\.html)?\/?$/i.test(pathname) ||
    seccion === 'stream' ||
    seccion === 'esgrima-criolla-stream'
  ) {
    return { view: 'stream', blogSlug: null, isPagoAprobado: false };
  }

  if (
    /\/(?:libros|libro-digital)(?:\/index\.html)?\/?$/i.test(pathname) ||
    params.get('libro') === 'esgrima-criolla' ||
    params.get('libro') === 'baston-bonafont' ||
    seccion === 'libro-digital' ||
    seccion === 'libros'
  ) {
    return { view: 'libro-digital', blogSlug: null, isPagoAprobado: false };
  }

  if (/\/sedes(?:\/index\.html)?\/?$/i.test(pathname) || seccion === 'sedes') {
    return { view: 'sedes', blogSlug: null, isPagoAprobado: false };
  }

  if (
    /\/aprende-online(?:\/index\.html)?\/?$/i.test(pathname) ||
    seccion === 'aprende-online'
  ) {
    return { view: 'academia-online', blogSlug: null, isPagoAprobado: false };
  }

  if (/\/tienda(?:\/index\.html)?\/?$/i.test(pathname) || seccion === 'tienda') {
    return { view: 'merch', blogSlug: null, isPagoAprobado: false };
  }

  const blogSlugMatch = pathname.match(/\/biblioteca\/([^/?#]+?)(?:\/index\.html)?\/?$/i);
  if (blogSlugMatch && blogSlugMatch[1] && blogSlugMatch[1].toLowerCase() !== 'index.html') {
    return {
      view: 'novedades',
      blogSlug: decodeURIComponent(blogSlugMatch[1]),
      isPagoAprobado: false,
    };
  }

  if (
    /\/biblioteca(?:\/index\.html)?\/?$/i.test(pathname) ||
    seccion === 'biblioteca'
  ) {
    return {
      view: 'novedades',
      blogSlug: params.get('articulo') || null,
      isPagoAprobado: false,
    };
  }

  return { view: 'home', blogSlug: null, isPagoAprobado: false };
};

const DustParticles: React.FC = () => {
  return (
    <div className="dust-container hidden md:block" aria-hidden="true">
      {[...Array(18)].map((_, i) => (
        <div
          key={i}
          className="dust-particle"
          style={
            {
              left: `${(i * 37) % 100}%`,
              width: `${(i % 3) + 1}px`,
              height: `${(i % 3) + 1}px`,
              background: `rgba(212, 170, 106, ${0.16 + (i % 4) * 0.04})`,
              '--duration': `${12 + (i % 10)}s`,
              '--drift': `${((i % 5) - 2) * 24}px`,
              animationDelay: `${i % 8}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const initialRoute = parseRouteFromLocation();
  const [currentView, setCurrentView] = useState<AppView>(initialRoute.view);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(
    initialRoute.blogSlug
  );
  const [isPaymentApprovedOpen, setIsPaymentApprovedOpen] = useState(
    initialRoute.isPagoAprobado
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const syncUrl = useCallback(
    (
      view: AppView,
      options?: { slug?: string | null; replace?: boolean; preserveParams?: boolean }
    ) => {
      if (typeof window === 'undefined') return;
      const url = new URL(window.location.href);
      const basePath = getBasePath(url.pathname);

      url.searchParams.delete('curso');
      url.searchParams.delete('seccion');
      url.searchParams.delete('libro');
      url.searchParams.delete('articulo');

      if (!options?.preserveParams) {
        if (view !== 'novedades') {
          url.searchParams.delete('categoria');
          url.searchParams.delete('q');
        }
        if (view !== 'libro-digital') {
          url.searchParams.delete('admin');
        }
      }

      const routeSegment = VIEW_TO_PATH[view];
      const nextPath =
        view === 'novedades' && options?.slug
          ? `${basePath}/biblioteca/${encodeURIComponent(options.slug)}`
          : routeSegment === '/'
            ? basePath || '/'
            : `${basePath}${routeSegment}`;

      const nextUrl = `${nextPath}${url.search}${url.hash}`;
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextUrl === currentFull) return;

      if (options?.replace) {
        window.history.replaceState({ view, slug: options.slug || null }, '', nextUrl);
      } else {
        window.history.pushState({ view, slug: options?.slug || null }, '', nextUrl);
      }
    },
    []
  );

  const navigateToView = useCallback(
    (view: AppView, slug: string | null = null) => {
      setCurrentView(view);
      setSelectedBlogSlug(view === 'novedades' ? slug : null);
      syncUrl(view, { slug, replace: false });
    },
    [syncUrl]
  );

  // Normalize initial URL cleanly (e.g., /libro-digital or ?seccion=... → canonical path)
  useEffect(() => {
    syncUrl(initialRoute.view, {
      slug: initialRoute.blogSlug,
      replace: true,
      preserveParams: true,
    });
  }, []);

  // Support browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromLocation();
      setCurrentView(next.view);
      setSelectedBlogSlug(next.blogSlug);
      setIsPaymentApprovedOpen(next.isPagoAprobado);
      setIsMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Apply dynamic per-route SEO metadata & JSON-LD
  useEffect(() => {
    if (currentView === 'novedades' && selectedBlogSlug) {
      // Article-level SEO is handled inside BibliotecaBlog once post resolves
      return;
    }
    applyRouteSeo(currentView);
  }, [currentView, selectedBlogSlug]);

  const handleClosePaymentApproved = () => {
    setIsPaymentApprovedOpen(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('pago');
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const idleId = win.requestIdleCallback(() => preloadBookCovers(), { timeout: 2000 });
      return () => win.cancelIdleCallback?.(idleId);
    }
    const timer = window.setTimeout(() => preloadBookCovers(), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-void text-stone-300 selection:bg-gold selection:text-void paper-texture overflow-x-hidden">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[110] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <DustParticles />

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[100] pointer-events-none">
        <div
          className="h-full bg-gold shadow-[0_0_10px_rgba(212,170,106,0.8)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Scroll To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={scrollToTop}
            aria-label="Volver arriba"
            className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[60] w-11 h-11 md:w-12 md:h-12 rounded-full bg-gold text-void items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-transform cursor-pointer ${
              currentView === 'curso-visteador' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <ChevronLeft className="rotate-90" size={22} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 vignette-overlay opacity-60 hidden md:block"></div>

      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 bg-grain opacity-5 mix-blend-overlay"></div>

      {currentView !== 'curso-visteador' && (
        <Header
          currentView={currentView}
          onNavigate={(view) => {
            navigateToView(view, null);
            setIsMenuOpen(false);
          }}
          isMenuOpen={isMenuOpen}
          onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
        />
      )}

      <div className={`transition-opacity duration-200 ${isMenuOpen ? 'opacity-10 pointer-events-none blur-sm' : 'opacity-100'}`}>
        {currentView === 'home' ? (
          <>
            <main className="relative z-20">
              <div id="inicio">
                <Hero />
              </div>

              {/* NUESTRA ESTRUCTURA */}
              <section id="estructura" className="py-16 md:py-24 bg-void relative overflow-hidden border-t border-gold/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  <RevealOnScroll direction="down">
                    <div className="flex flex-col items-center mb-12 md:mb-16 text-center mx-auto">
                      <p className="text-xs sm:text-sm text-gold tracking-[0.16em] uppercase font-semibold mb-2">
                        Pilares Fundamentales
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight text-center w-full">
                        Nuestra Estructura
                      </h2>
                    </div>
                  </RevealOnScroll>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
                    {FEATURES.map((feature, idx) => (
                      <RevealOnScroll key={feature.id} delay={idx * 100} direction={idx % 2 === 0 ? 'left' : 'right'}>
                        <FeatureCard feature={feature} />
                      </RevealOnScroll>
                    ))}
                  </div>
                </div>
              </section>

              {/* LEGADO Y CLASES */}
              <section id="clases" className="py-16 md:py-28 bg-card-depth relative border-t border-gold/10 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  <RevealOnScroll direction="down">
                    <div className="flex flex-col items-center mb-12 md:mb-20 text-center mx-auto relative">
                      <div className="w-full max-w-4xl flex flex-col items-center">
                        <div className="guardapampa-divider w-full h-8 opacity-40 mb-8 animate-guardapampa"></div>

                        <p className="text-xs sm:text-sm text-gold tracking-[0.16em] uppercase font-semibold mb-2">
                          Crónicas de Nuestra Tierra
                        </p>
                        <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-stone-100 tracking-tight relative z-10">
                          Legado y Clases
                        </h2>

                        <div className="guardapampa-divider w-full h-8 opacity-40 mt-8 animate-guardapampa"></div>
                      </div>

                      <div className="mt-8 flex flex-col items-center justify-center gap-5 relative z-10 max-w-2xl mx-auto">
                        <div className="font-sans text-stone-200 text-base md:text-lg leading-relaxed text-center space-y-4 px-2">
                          <p>
                            El inicio real de la esgrima criolla se remonta a los duelos de honor en las pulperías y los campos de batalla de nuestra independencia. Una técnica forjada en la necesidad y templada en el coraje.
                          </p>
                          <p>
                            Hoy, en nuestra academia, mantenemos viva esa llama. No solo enseñamos a combatir, sino a comprender la filosofía de vida de quienes nos precedieron, adaptando su legado a los tiempos modernos sin perder su esencia.
                          </p>
                        </div>

                        <p className="text-xs sm:text-sm text-gold tracking-[0.18em] uppercase font-semibold mt-4">
                          Programa de Estudio
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>

                  <ClasesGrid />
                </div>
              </section>

              {/* DÓNDE APRENDER — SINCRONIZADO CON LISTA CANÓNICA DE 7 SEDES */}
              <section id="donde-aprender" className="py-16 md:py-28 bg-gradient-to-b from-void to-card-depth relative overflow-hidden border-t border-gold/10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  <RevealOnScroll delay={80} direction="up">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
                      <div>
                        <p className="text-xs sm:text-sm text-gold uppercase tracking-[0.16em] font-semibold mb-2">
                          Entrenamiento Presencial ({SEDES_LIST.length} sedes) y Online
                        </p>
                        <h2 className="font-display text-3xl sm:text-5xl font-bold text-stone-100 tracking-tight">
                          ¿Dónde <span className="text-gold">aprender?</span>
                        </h2>
                        <p className="font-sans text-stone-300 text-base md:text-lg mt-2 max-w-xl">
                          Entrená en nuestra Sede Central en Buenos Aires, en cualquiera de nuestras {SEDES_LIST.length} sedes activas en Argentina o desde casa.
                        </p>
                      </div>

                      <button
                        data-sedes-btn
                        type="button"
                        onClick={() => navigateToView('sedes')}
                        className="self-start md:self-auto min-h-[48px] px-6 py-3 border border-gold/45 text-gold hover:bg-gold hover:text-void font-display font-semibold text-sm rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                      >
                        <span>Ver las {SEDES_LIST.length} sedes y mapa</span>
                        <span className="material-icons-outlined text-base" aria-hidden="true">
                          east
                        </span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                      {/* Columna Video */}
                      <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[480px] rounded-lg overflow-hidden bg-card-depth border border-gold/20 shadow-2xl pointer-events-none">
                        <iframe
                          className="absolute inset-0 w-[140%] h-[140%] -left-[20%] -top-[20%] opacity-85"
                          src="https://www.youtube.com/embed/p_MVjDzK4v8?autoplay=1&mute=1&loop=1&playlist=p_MVjDzK4v8&controls=0&modestbranding=1&rel=0&playsinline=1&vq=hd1080&cc_load_policy=0&iv_load_policy=3&disablekb=1"
                          title="Esgrima Criolla Sede Central"
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>

                        <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                          <div>
                            <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                              {SEDE_CENTRAL.name} · {SEDE_CENTRAL.city}
                            </p>
                            <p className="font-display text-xl sm:text-2xl font-bold text-stone-100">
                              {SEDE_CENTRAL.address}
                            </p>
                          </div>
                          <span className="text-xs sm:text-sm font-sans text-stone-200 font-medium">
                            {SEDE_CENTRAL.shortSchedule}
                          </span>
                        </div>
                      </div>

                      {/* Columna Info & Reserva */}
                      <div className="lg:col-span-5 bg-card-depth border border-gold/20 rounded-lg p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
                        <div>
                          <div className="flex items-start justify-between gap-3 pb-5 border-b border-gold/15">
                            <div>
                              <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-1">
                                Buenos Aires
                              </p>
                              <h3 className="font-display text-2xl sm:text-3xl font-bold text-stone-100 tracking-tight">
                                {SEDE_CENTRAL.name}
                              </h3>
                              <p className="font-sans text-stone-300 text-sm mt-1">
                                {SEDE_CENTRAL.address}
                              </p>
                            </div>

                            <a
                              href={SEDE_CENTRAL.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[40px] px-3 py-2 text-xs font-display font-semibold text-gold border border-gold/35 hover:bg-gold hover:text-void rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                            >
                              <span className="material-icons-outlined text-sm" aria-hidden="true">
                                map
                              </span>
                              <span>Mapa</span>
                            </a>
                          </div>

                          <div className="divide-y divide-gold/15 my-2">
                            <div className="py-4">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="font-display text-base font-bold text-stone-100">
                                  Esgrima Criolla
                                </span>
                                <span className="text-sm font-semibold text-gold tabular-nums">
                                  Sáb 10:00 – 12:00hs
                                </span>
                              </div>
                              <p className="font-sans text-sm text-stone-300">
                                Dictada por el Maestro Jorge Prina
                              </p>
                            </div>

                            <div className="py-4">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="font-display text-base font-bold text-stone-100">
                                  Bastón Bonafont
                                </span>
                                <span className="text-sm font-semibold text-gold tabular-nums">
                                  Sáb 12:00 – 13:00hs
                                </span>
                              </div>
                              <p className="font-sans text-sm text-stone-300">
                                Prof. Florentino Abad Troncoso
                              </p>
                            </div>
                          </div>

                          <p className="text-sm font-sans text-stone-200 leading-relaxed pt-4 border-t border-gold/15">
                            <span className="text-gold font-semibold">Material incluido en todas las clases.</span> Siempre te entregamos poncho y cuchillos de entrenamiento; solo tenés que traer ganas y ropa cómoda.
                          </p>
                        </div>

                        <div className="pt-6">
                          <a
                            href={buildSedeWhatsapp(SEDE_CENTRAL.name, SEDE_CENTRAL.city)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2.5 w-full min-h-[52px] px-6 py-3.5 bg-gold text-void hover:bg-stone-100 transition-colors font-display text-sm sm:text-base font-bold rounded-md shadow-[0_0_24px_rgba(212,170,106,0.28)]"
                          >
                            <span className="material-icons-outlined text-lg" aria-hidden="true">
                              chat
                            </span>
                            <span>Reservar Primera Clase</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </RevealOnScroll>
                </div>
              </section>

              {/* ¿NO ESTÁS CERCA DE NINGUNA SEDE? — LIBRO DIGITAL, CURSO ONLINE Y CLASES PERSONALIZADAS */}
              <OpcionesDistancia
                onOpenVisteador={() => navigateToView('curso-visteador')}
                onOpenLibro={() => navigateToView('libro-digital')}
              />

              {/* Preguntas Frecuentes */}
              <FaqSection />
            </main>

            <footer className="bg-void text-stone-300 py-16 md:py-24 relative z-10 overflow-hidden">
              <div className="guardapampa-divider absolute top-0 left-0 w-full animate-guardapampa"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center w-full mt-12 md:mt-16">
                <RevealOnScroll className="w-full flex flex-col items-center">
                  <div className="mb-8 flex justify-center w-full">
                    <img
                      src="https://i.imgur.com/cbCrHDB.png"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      width={112}
                      height={112}
                      className="w-24 h-24 md:w-28 md:h-28 opacity-90 mx-auto"
                      alt="Logo Academia de Esgrima Criolla"
                    />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-stone-100 tracking-tight mb-2 text-center w-full font-bold">
                    Esgrima Criolla
                  </h2>
                  <p className="font-sans text-sm md:text-base text-stone-300 mb-8 text-center w-full">
                    Buenas y Santas · Arte Marcial Argentino · {SEDES_LIST.length} sedes presenciales y Academia Online
                  </p>

                  {/* Navegación interna real del sitio */}
                  <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-8 w-full">
                    {(
                      [
                        { label: 'Sedes y horarios', view: 'sedes' },
                        { label: 'Aprende Online', view: 'academia-online' },
                        { label: 'De Cero a Visteador', view: 'curso-visteador' },
                        { label: 'Libros', view: 'libro-digital' },
                        { label: 'Biblioteca', view: 'novedades' },
                        { label: 'Stream', view: 'stream' },
                        { label: 'Tienda', view: 'merch' },
                      ] as Array<{ label: string; view: AppView }>
                    ).map((link) => (
                      <button
                        key={link.view}
                        type="button"
                        onClick={() => navigateToView(link.view)}
                        className="hover:text-gold transition-colors text-sm font-display font-semibold cursor-pointer text-stone-200"
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>

                  {/* Redes oficiales normalizadas */}
                  <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10 w-full pt-6 border-t border-gold/15 max-w-2xl">
                    {[
                      { name: 'Instagram', url: OFFICIAL_INSTAGRAM_URL },
                      { name: 'YouTube', url: 'https://www.youtube.com/c/esgrimacriolla' },
                      { name: 'TikTok', url: 'https://www.tiktok.com/@esgrimacriolla' },
                      { name: 'Facebook', url: 'https://www.facebook.com/esgrimacriolla' },
                    ].map((social) => (
                      <a
                        key={social.name}
                        className="hover:text-gold transition-colors text-sm font-display font-semibold cursor-pointer text-stone-300"
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {social.name}
                      </a>
                    ))}
                  </div>

                  <div className="text-sm text-stone-300 font-sans text-center space-y-2">
                    <p className="text-gold font-medium">"La tecnología del arte al servicio del arte del ayer"</p>
                    <p>© 2026 Academia de Esgrima Criolla — Buenas y Santas.</p>
                    <p className="text-stone-400">Fundada sobre principios gauchos</p>
                  </div>
                </RevealOnScroll>
              </div>
              <div className="guardapampa-divider absolute bottom-0 left-0 w-full opacity-20 animate-guardapampa"></div>
            </footer>
          </>
        ) : currentView === 'merch' ? (
          <Merch onBack={() => navigateToView('home')} />
        ) : currentView === 'sedes' ? (
          <Sedes
            onBack={() => navigateToView('home')}
            onOpenVisteador={() => navigateToView('curso-visteador')}
            onOpenLibro={() => navigateToView('libro-digital')}
          />
        ) : currentView === 'academia-online' ? (
          <AcademiaOnline
            onBack={() => navigateToView('home')}
            onOpenVisteador={() => navigateToView('curso-visteador')}
          />
        ) : currentView === 'curso-visteador' ? (
          <CursoVisteador onBack={() => navigateToView('home')} />
        ) : currentView === 'libro-digital' ? (
          <LibroDigital
            onBack={() => navigateToView('home')}
            onOpenVisteador={() => navigateToView('curso-visteador')}
          />
        ) : currentView === 'stream' ? (
          <EsgrimaStream onBack={() => navigateToView('home')} />
        ) : (
          <BibliotecaBlog
            onBack={() => navigateToView('home')}
            initialSlug={selectedBlogSlug}
            onSelectSlug={(slug) => {
              setSelectedBlogSlug(slug);
              syncUrl('novedades', { slug, replace: false });
            }}
            onOpenLibro={() => navigateToView('libro-digital')}
            onOpenVisteador={() => navigateToView('curso-visteador')}
          />
        )}

        {/* Payment Approved Modal (?pago=aprobado) */}
        <PaymentApprovedModal
          isOpen={isPaymentApprovedOpen}
          onClose={handleClosePaymentApproved}
        />

        {currentView !== 'curso-visteador' && <AIHistorian />}
      </div>
    </div>
  );
};

export default App;
