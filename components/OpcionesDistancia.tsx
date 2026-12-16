import React from 'react';
import { ArrowRight, BookOpen, Check, MessageCircle, PlayCircle, Video } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import { COURSE_CONFIG } from './CursoVisteador';

interface OpcionesDistanciaProps {
  onOpenVisteador: () => void;
  onOpenLibro: () => void;
  variant?: 'section' | 'embedded';
}

const WHATSAPP_PERSONALIZADAS_URL =
  'https://api.whatsapp.com/send?phone=5492216246179&text=' +
  encodeURIComponent(
    '¡Buenas y Santas! No estoy cerca de ninguna sede y quiero consultar por las Clases Personalizadas Online de Esgrima Criolla.'
  );

const OpcionesDistancia: React.FC<OpcionesDistanciaProps> = ({
  onOpenVisteador,
  onOpenLibro,
  variant = 'section',
}) => {
  const content = (
    <div className={variant === 'section' ? 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10' : 'relative z-10'}>
      <RevealOnScroll>
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <div className="guardapampa-divider w-full max-w-xs opacity-35 mb-6" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-gold uppercase tracking-[0.16em] font-display font-semibold mb-2">
            Aprendé desde cualquier lugar
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight leading-tight"
            style={{ textWrap: 'balance' }}
          >
            ¿No estás cerca de ninguna <span className="text-gold">sede?</span>
          </h2>
          <p className="font-sans text-stone-300 text-base sm:text-lg mt-3 leading-relaxed">
            Te dejo estas opciones para empezar a entrenar y conocer la Esgrima Criolla estés donde estés.
          </p>
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* 01. Libros Digitales (Primero, destacando el regalo gratis de Bastón Bonafont y precio visible) */}
        <RevealOnScroll delay={0}>
          <article className="bg-card-depth border border-gold/35 hover:border-gold/65 rounded-md p-6 sm:p-7 h-full flex flex-col justify-between shadow-2xl transition-colors">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-display font-semibold text-gold tracking-wide tabular-nums">
                  01 · Biblioteca · 1 libro gratis
                </span>
                <BookOpen className="w-5 h-5 text-gold shrink-0" />
              </div>

              <h3 className="font-display text-2xl font-bold text-stone-100 leading-snug">
                Libros Digitales
              </h3>
              <p className="font-criolloSerif italic text-sm sm:text-base text-gold mt-1">
                Esgrima Criolla · Duelos Criollos · Bastón Bonafont (Gratis)
              </p>

              <p className="font-sans text-sm sm:text-[15px] text-stone-300 leading-relaxed mt-3.5">
                Conocé las obras oficiales del Maestro Jorge Prina y descargá gratis el libro de <span className="text-stone-100 font-semibold">Bastón Bonafont</span> para que este sistema nunca se pierda.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-gold/15">
              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-criolloDisplay text-3xl sm:text-4xl font-bold text-gold leading-none tabular-nums">
                  {COURSE_CONFIG.precioLibroArs}
                </span>
                <span className="text-xs font-display font-semibold text-stone-400">
                  ARS · y Bastón Bonafont GRATIS
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenLibro}
                className="w-full min-h-[48px] px-5 py-3 border border-gold/50 hover:bg-gold hover:text-void text-gold font-display text-sm font-bold tracking-wide rounded-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Ver catálogo de libros</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </article>
        </RevealOnScroll>

        {/* 02. Curso Online De Cero a Visteador (Estética propia del curso, sin logo ni precio en el inicio) */}
        <RevealOnScroll delay={90}>
          <article className="relative rounded-md overflow-hidden border border-[#E2B665]/55 hover:border-[#E2B665] bg-gradient-to-b from-[#0C1622] via-[#101C2A] to-[#090B0E] p-6 sm:p-7 h-full flex flex-col justify-between shadow-[0_22px_54px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(245,214,155,0.2)] transition-colors">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#2B6592] via-[#E2B665] to-[#2B6592]"
            />

            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-display font-semibold text-[#89BEE8] tracking-wide tabular-nums">
                  02 · Programa en video
                </span>
                <PlayCircle className="w-5 h-5 text-[#E2B665] shrink-0" />
              </div>

              <h3 className="font-criolloDisplay text-3xl font-bold uppercase tracking-wide text-[#FFFFFF] leading-none">
                Curso Online
              </h3>
              <p className="font-criolloSerif italic text-base text-[#E8C582] mt-1.5">
                De Cero a Visteador · Maestro Jorge Prina
              </p>

              <p className="font-sans text-sm sm:text-[15px] text-[#D7DBE4] leading-relaxed mt-3.5">
                Aprendé paso a paso el manejo del facón y el poncho desde lo más básico a lo más complejo, a tu ritmo y desde casa.
              </p>

              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#EFF3F8]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#E2B665] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>7 niveles progresivos · Acceso de por vida</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#E2B665] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>Comunidad privada en Skool</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E2B665]/25">
              <p className="text-xs font-display font-semibold text-[#A9B4C6] mb-4">
                Sin experiencia previa · Argentina y exterior
              </p>

              <button
                type="button"
                onClick={onOpenVisteador}
                className="group shine-effect w-full min-h-[48px] px-5 py-3 bg-gradient-to-r from-[#CFA052] via-[#F2CA7E] to-[#CFA052] hover:brightness-105 text-[#090B0E] font-display text-sm font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap shadow-[0_10px_28px_rgba(226,182,101,0.3)]"
              >
                <span>Conocer el curso online</span>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" strokeWidth={2.4} />
              </button>
            </div>
          </article>
        </RevealOnScroll>

        {/* 03. Clases Personalizadas Online */}
        <RevealOnScroll delay={180}>
          <article className="bg-card-depth border border-gold/30 hover:border-gold/60 rounded-md p-6 sm:p-7 h-full flex flex-col justify-between shadow-2xl transition-colors">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-display font-semibold text-gold tracking-wide tabular-nums">
                  03 · En vivo 1 a 1
                </span>
                <Video className="w-5 h-5 text-gold shrink-0" />
              </div>

              <h3 className="font-display text-2xl font-bold text-stone-100 leading-snug">
                Clases Personalizadas Online
              </h3>
              <p className="font-criolloSerif italic text-sm sm:text-base text-gold mt-1">
                Seguimiento individual a tu medida
              </p>

              <p className="font-sans text-sm sm:text-[15px] text-stone-300 leading-relaxed mt-3.5">
                Entrenamiento por videollamada con un programa evolutivo adaptado a tu nivel, corrección técnica en tiempo real y material de respaldo.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-gold/15">
              <p className="text-xs font-display font-semibold text-stone-400 mb-4">
                Horarios a coordinar · Desde cualquier país
              </p>

              <a
                href={WHATSAPP_PERSONALIZADAS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-5 py-3 border border-gold/50 hover:bg-gold hover:text-void text-gold font-display text-sm font-bold tracking-wide rounded-md inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Consultar clases online</span>
              </a>
            </div>
          </article>
        </RevealOnScroll>
      </div>
    </div>
  );

  if (variant === 'embedded') {
    return <section className="mt-16 md:mt-24 pt-12 md:pt-16 border-t border-gold/15">{content}</section>;
  }

  return (
    <section
      id="opciones-online"
      className="py-16 md:py-24 bg-void relative overflow-hidden border-t border-gold/15"
    >
      {content}
    </section>
  );
};

export default OpcionesDistancia;
