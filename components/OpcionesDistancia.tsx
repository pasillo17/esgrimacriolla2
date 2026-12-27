import React from 'react';
import { ArrowRight, BookOpen, Check, MessageCircle, PlayCircle, Video } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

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
  const isHomeSection = variant === 'section';

  const cards = (
    <>
      {/* 01. Libros Digitales */}
      <RevealOnScroll delay={0}>
        <article className="bg-card-depth border border-gold/35 hover:border-gold/65 rounded-md p-6 sm:p-7 h-full flex flex-col justify-between shadow-2xl transition-colors">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-xs font-display font-semibold text-gold tracking-wide tabular-nums">
                01 · Biblioteca · Catálogo oficial
              </span>
              <BookOpen className="w-5 h-5 text-gold shrink-0" />
            </div>

            <h3 className="font-display text-2xl font-bold text-stone-100 leading-snug">
              Libros Digitales
            </h3>
            <p className="font-criolloSerif italic text-sm sm:text-base text-gold mt-1">
              Obras de Jorge Prina + Bastón Bonafont en Skool
            </p>

            <p className="font-sans text-sm sm:text-[15px] text-stone-300 leading-relaxed mt-3.5">
              Conocé «Esgrima Criolla» y «Duelos Criollos» del Maestro Jorge Prina, y accedé al libro histórico de <span className="text-stone-100 font-semibold">Bastón Bonafont</span> dentro de nuestra comunidad en Skool.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-gold/15">
            <p className="text-xs font-display font-semibold text-stone-400 mb-4">
              Ediciones digitales · Material extra en Skool
            </p>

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

      {/* 02. Curso Online De Cero a Visteador */}
      <RevealOnScroll delay={70}>
        <article className="relative rounded-md overflow-hidden border border-[#E2B665]/55 hover:border-[#E2B665] bg-gradient-to-b from-[#1A130D] via-[#140E0A] to-[#0D0906] p-6 sm:p-7 h-full flex flex-col justify-between shadow-[0_22px_54px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(245,214,155,0.2)] transition-colors">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#8D6935] via-[#E2B665] to-[#8D6935]"
          />

          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-xs font-display font-semibold text-[#F0C778] tracking-wide tabular-nums">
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
              className="group shine-effect w-full min-h-[48px] px-5 py-3 bg-gradient-to-r from-[#CFA052] via-[#F2CA7E] to-[#CFA052] hover:brightness-105 text-[#090B0E] font-display text-sm font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap shadow-lg"
            >
              <span>Conocer el curso online</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform"
                strokeWidth={2.4}
              />
            </button>
          </div>
        </article>
      </RevealOnScroll>

      {/* 03. Clases Personalizadas Online */}
      <RevealOnScroll delay={140}>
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
    </>
  );

  if (!isHomeSection) {
    return (
      <section className="mt-16 md:mt-24 pt-12 md:pt-16 border-t border-gold/15">
        <div className="relative z-10">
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
            {cards}
          </div>
        </div>
      </section>
    );
  }

  // Animación B — Pinned Split en Home (>= 1024px únicamente):
  // En escritorio (>= 1024px) el título queda fijo con position: sticky en la columna izquierda
  // mientras las 3 tarjetas existentes scrollean en la derecha. En < 1024px se apila normalmente.
  return (
    <section
      id="opciones-online"
      className="py-16 md:py-24 bg-void relative overflow-x-clip border-t border-gold/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start flex flex-col items-center text-center lg:items-start lg:text-left max-w-2xl mx-auto lg:mx-0">
            <div
              className="guardapampa-divider w-full max-w-xs opacity-35 mb-6"
              aria-hidden="true"
            />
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

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-6 items-stretch">
            {cards}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpcionesDistancia;
