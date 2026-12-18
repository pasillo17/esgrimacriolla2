import React, { useState } from 'react';
import { ArrowRight, Play, ShieldCheck, Video } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import { PRICING_CONFIG } from '../data/pricingConfig';

interface AcademiaOnlineProps {
  onBack: () => void;
  onOpenVisteador?: () => void;
}

const COURSES = [
  {
    id: 1,
    title: 'Clases Personalizadas por Zoom',
    level: 'En vivo 1 a 1',
    duration: 'Frecuencia a medida',
    price: PRICING_CONFIG.online.zoomPrecio,
    priceNote: PRICING_CONFIG.online.zoomNota,
    image: 'https://i.imgur.com/UbFcZJ8.jpeg',
    alt: 'Entrenamiento personalizado de Esgrima Criolla por videollamada Zoom',
    description:
      'Seguimiento individualizado con un programa evolutivo adaptado a tu nivel y tus horarios. Incluye corrección técnica en vivo y bibliografía digital.',
    modules: [
      'Programa evolutivo personal',
      'Clases 1 a 1 por Zoom',
      'Corrección técnica por video',
      'Bibliografía digital de respaldo',
    ],
  },
  {
    id: 2,
    title: 'Curso de Monitor en Esgrima Criolla',
    level: 'Certificación',
    duration: '8 meses · 64 módulos',
    price: PRICING_CONFIG.online.monitorPrecio,
    priceNote: PRICING_CONFIG.online.monitorNota,
    image: 'https://i.imgur.com/lMqX3D7.jpeg',
    alt: 'Formación de instructores y monitores de Esgrima Criolla',
    description:
      'Formación integral orientada a futuros instructores. Un recorrido profundo por la técnica, pedagogía y filosofía de la esgrima criolla.',
    modules: [
      '64 módulos progresivos online',
      'Pedagogía y metodología docente',
      'Acompañamiento de respuesta rápida',
      'Exámenes parciales y certificación',
    ],
  },
  {
    id: 3,
    title: 'Curso de Cultura Gaucha',
    level: 'Aval Universitario',
    duration: '2 meses · 8 módulos',
    price: PRICING_CONFIG.online.culturaGauchaPrecio,
    priceNote: 'Dictado con certificación oficial de la Universidad Nacional de Catamarca.',
    image: 'https://i.imgur.com/alnT1W5.jpeg',
    alt: 'Curso universitario de Cultura Gaucha con aval de la Universidad Nacional de Catamarca',
    description:
      'Inmersión en la historia, las costumbres y la cultura material rioplatense. Certificación oficial de la Universidad Nacional de Catamarca.',
    modules: [
      '8 módulos por videollamada',
      'Historia y tradición gaucha',
      'Bibliografía y fuentes históricas',
      'Certificado oficial UNCA',
    ],
  },
];

const AcademiaOnline: React.FC<AcademiaOnlineProps> = ({ onBack, onOpenVisteador }) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-void text-stone-200 selection:bg-gold selection:text-void paper-texture pt-20 md:pt-28 pb-24 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-50 vignette-overlay opacity-60 hidden md:block"></div>
      <div className="fixed inset-0 pointer-events-none z-40 bg-grain opacity-5 mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <RevealOnScroll>
          <div className="flex flex-col items-center mb-10 md:mb-14 text-center mx-auto">
            <button
              type="button"
              onClick={onBack}
              className="mb-6 min-h-[44px] px-3 group flex items-center gap-2 text-stone-300 hover:text-gold transition-colors cursor-pointer"
            >
              <span className="material-icons-outlined text-base group-hover:-translate-x-1 transition-transform">
                arrow_back
              </span>
              <span className="text-sm font-display font-semibold">
                Volver al inicio
              </span>
            </button>

            <p className="text-xs sm:text-sm text-gold uppercase tracking-[0.16em] font-semibold mb-2">
              Formación a distancia desde cualquier país
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight mb-4 text-center w-full"
              style={{ textWrap: 'balance' }}
            >
              Aprendé Esgrima Criolla Online
            </h1>
            <p className="font-sans text-stone-300 text-base md:text-lg max-w-2xl leading-relaxed">
              Empezá hoy con nuestro curso completo en video o entrená en vivo por Zoom con la guía directa de la Academia.
            </p>
          </div>
        </RevealOnScroll>

        {/* CTA Principal Único de la Página: Curso De Cero a Visteador */}
        {onOpenVisteador && (
          <RevealOnScroll delay={40}>
            <div className="mb-12 md:mb-16 max-w-5xl mx-auto bg-card-depth border border-[#4E8BC0]/65 rounded-md overflow-hidden shadow-2xl">
              <div className="h-1 w-full bg-gradient-to-r from-[#2B6592] via-gold to-[#2B6592]" />
              <div className="p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="text-left max-w-2xl">
                  <p className="font-display text-xs sm:text-sm font-semibold text-[#89C4F4] mb-2">
                    Curso principal · Desde cero · Maestro Jorge Prina
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-100 tracking-tight mb-2.5">
                    De Cero a Visteador
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-stone-200 leading-relaxed mb-4">
                    Aprendé el sistema completo de Esgrima Criolla con facón y poncho paso a paso desde tu casa, sin experiencia previa. Incluye 7 niveles progresivos en video y acceso de por vida.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-display font-bold text-gold tabular-nums">
                    <span>{PRICING_CONFIG.online.deCeroAVisteadorArs}</span>
                    <span aria-hidden="true" className="text-stone-500">·</span>
                    <span>Exterior: {PRICING_CONFIG.online.deCeroAVisteadorUsd}</span>
                    <span aria-hidden="true" className="text-stone-500">·</span>
                    <span className="font-sans font-normal text-stone-300">Pago único, acceso de por vida</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenVisteador}
                  className="w-full lg:w-auto min-h-[52px] flex-shrink-0 px-7 py-3.5 bg-gold hover:bg-stone-100 text-void font-display text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Ver curso e inscribirme</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* Reproductor Real de Presentación (reemplaza la imagen rota de Unsplash) */}
        <RevealOnScroll delay={80}>
          <div className="mb-16 md:mb-20 relative w-full max-w-4xl mx-auto">
            <div className="aspect-video w-full bg-card-depth border border-gold/25 shadow-2xl relative overflow-hidden rounded-md group">
              {isVideoPlaying ? (
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/p_MVjDzK4v8?autoplay=1&rel=0&modestbranding=1"
                  title="Demostración de Esgrima Criolla — Academia Buenas y Santas"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsVideoPlaying(true)}
                  aria-label="Reproducir video de presentación de la Academia de Esgrima Criolla"
                  className="w-full h-full relative flex items-center justify-center bg-card-depth cursor-pointer focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <img
                    src="https://i.ytimg.com/vi/p_MVjDzK4v8/maxresdefault.jpg"
                    alt="Demostración de Esgrima Criolla con facón y poncho en la Academia Buenas y Santas"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-80 group-hover:scale-[1.02] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
                  <div className="relative z-10 flex flex-col items-center px-4 text-center">
                    <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gold/95 text-void flex items-center justify-center mb-3.5 shadow-2xl group-hover:scale-105 transition-transform">
                      <Play className="w-7 h-7 md:w-8 md:h-8 fill-current ml-1" />
                    </span>
                    <span className="font-display text-stone-100 font-bold text-base md:text-lg tracking-tight">
                      Mirá cómo entrenamos Esgrima Criolla
                    </span>
                    <span className="font-sans text-xs sm:text-sm text-stone-200 mt-1">
                      Video de presentación · Facón y poncho desde cero
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>
        </RevealOnScroll>

        {/* Otras modalidades online y Zoom */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs sm:text-sm text-gold uppercase tracking-[0.16em] font-semibold mb-1">
              Modalidades en vivo y certificaciones
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-100 tracking-tight">
              Clases por Zoom y programas oficiales
            </h2>
          </div>
          <span className="text-xs font-sans text-stone-300">
            Actualizado: {PRICING_CONFIG.lastUpdatedLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {COURSES.map((course, idx) => (
            <RevealOnScroll key={course.id} delay={idx * 80}>
              <div className="group relative bg-card-depth border border-gold/20 hover:border-gold/50 rounded-md overflow-hidden shadow-2xl transition-all duration-300 flex flex-col h-full">
                <div className="relative h-52 overflow-hidden bg-card-depth">
                  <img
                    src={course.image}
                    alt={course.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-4 right-4 text-xs font-display font-semibold text-gold">
                    {course.level} · {course.duration}
                  </p>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display text-xl font-bold text-stone-100 mb-3 group-hover:text-gold transition-colors leading-snug">
                    {course.title}
                  </h3>

                  <p className="font-sans text-stone-300 text-sm leading-relaxed mb-5 flex-grow">
                    {course.description}
                  </p>

                  {/* Bloque claro de arancel */}
                  <div className="mb-5 p-3.5 rounded-md bg-void/65 border border-gold/20">
                    <p className="text-xs font-display font-semibold text-gold mb-1 flex items-center gap-1.5">
                      <Video className="w-3.5 h-3.5 shrink-0" />
                      <span>Arancel</span>
                    </p>
                    {course.price ? (
                      <p className="font-display text-lg font-bold text-stone-100 tabular-nums">
                        {course.price}
                      </p>
                    ) : (
                      <p className="font-sans text-xs text-stone-200 leading-relaxed">
                        {course.priceNote}
                      </p>
                    )}
                  </div>

                  <div className="border-t border-gold/15 pt-4 mb-6">
                    <p className="font-display text-xs text-stone-300 font-semibold mb-2.5">
                      Incluye:
                    </p>
                    <ul className="space-y-1.5">
                      {course.modules.map((mod, i) => (
                        <li key={i} className="flex items-start gap-2 text-stone-200 text-xs sm:text-sm font-sans">
                          <span className="text-gold font-bold" aria-hidden="true">·</span>
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={
                      course.id === 3
                        ? 'https://www.unca.edu.ar/cursosextension'
                        : `https://api.whatsapp.com/send?phone=5492216246179&text=${encodeURIComponent(
                            `Hola, quiero consultar precios y horarios para: ${course.title}.`
                          )}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-4 py-3 bg-void border border-gold/45 text-gold hover:bg-gold hover:text-void font-display font-bold text-xs sm:text-sm transition-colors mt-auto flex items-center justify-center gap-2 rounded-md"
                  >
                    <span>{course.id === 3 ? 'Ver inscripción en UNCA' : 'Consultar por WhatsApp'}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={120}>
          <div className="mt-16 md:mt-20 p-7 sm:p-10 border border-gold/30 bg-card-depth text-center max-w-4xl mx-auto rounded-md shadow-xl">
            <div className="inline-flex items-center justify-center gap-2 text-gold font-display text-sm font-semibold mb-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Respaldo académico</span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-stone-100 mb-3">
              Certificación Oficial UNCA
            </h3>
            <p className="font-sans text-stone-200 text-sm md:text-base max-w-2xl mx-auto mb-6 leading-relaxed">
              Nuestro programa de Cultura Gaucha cuenta con el aval académico de la Universidad Nacional de Catamarca, garantizando rigurosidad histórica y calidad formativa.
            </p>
            {onOpenVisteador && (
              <button
                type="button"
                onClick={onOpenVisteador}
                className="min-h-[48px] px-7 py-3 bg-gold text-void hover:bg-stone-100 font-display font-bold text-sm rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Empezar hoy con De Cero a Visteador</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
};

export default AcademiaOnline;
