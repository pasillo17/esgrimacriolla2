import React from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenModal?: () => void;
}

const Hero: React.FC<HeroProps> = () => {
  const scrollToLearn = () => {
    const elem = document.getElementById('donde-aprender');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 text-center overflow-hidden bg-void pt-16 md:pt-20">
      {/* Warm Brown & Golden Ambient Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] bg-gold/12 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />
      </div>

      {/* --- DESKTOP LAYOUT (Instant render, CTA visible without scroll) --- */}
      <div className="hidden md:flex relative z-10 w-full max-w-4xl mx-auto flex-col items-center text-center justify-center py-6">
        <div className="mb-4 relative">
          <div className="relative w-auto h-[28vh] max-h-[250px] lg:h-[32vh] lg:max-h-[290px] aspect-square flex items-center justify-center mx-auto">
            <img
              src="https://i.imgur.com/cbCrHDB.png"
              alt="Emblema oficial de la Academia de Esgrima Criolla Buenas y Santas"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="async"
              width={290}
              height={290}
              className="w-full h-full object-contain logo-glow"
            />
          </div>
        </div>

        <h1
          className="font-display text-5xl lg:text-6xl xl:text-7xl text-stone-100 font-extrabold tracking-tight mb-2.5 uppercase leading-[1.04] w-full text-center drop-shadow-sm text-glow-white"
          style={{ textWrap: 'balance' }}
        >
          <span>Buenas y </span>
          <span className="text-gold">Santas</span>
        </h1>

        <div className="flex items-center justify-center gap-5 mb-4 w-full px-4 mx-auto">
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-gold" />
          <p className="font-display text-gold text-sm lg:text-base tracking-[0.24em] uppercase whitespace-nowrap font-semibold text-center text-glow-gold">
            Esgrima Criolla
          </p>
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-gold" />
        </div>

        <p className="text-stone-100 max-w-2xl mx-auto mb-7 font-sans text-lg lg:text-xl font-medium leading-relaxed px-4 text-center">
          El arte marcial argentino. Facón y poncho. Empezá desde cero, presencial u online.
        </p>

        <div className="flex items-center justify-center mb-8">
          <button
            type="button"
            onClick={scrollToLearn}
            className="min-h-[52px] px-9 py-3.5 bg-gold text-void font-display text-sm lg:text-base tracking-wide font-bold rounded-md shadow-2xl hover:bg-stone-100 active:scale-[0.98] transition-all shine-effect border border-gold/30 relative overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              Sumate a la Academia
              <span className="material-icons-outlined text-base group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={scrollToLearn}
          aria-label="Desplazar hacia dónde aprender"
          className="text-gold/60 hover:text-gold transition-colors cursor-pointer p-2 rounded-full focus-visible:outline-2 focus-visible:outline-gold"
        >
          <ChevronDown className="w-7 h-7" />
        </button>
      </div>

      {/* --- MOBILE LAYOUT (390px optimized: Logo + Headline + Benefit + CTA above fold) --- */}
      <div className="md:hidden relative z-10 w-full flex flex-col items-center justify-center px-3 py-6 min-h-[calc(100dvh-4rem)]">
        <div className="relative flex items-center justify-center mb-4">
          <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-full scale-90" />
          <img
            src="https://i.imgur.com/cbCrHDB.png"
            alt="Emblema oficial de la Academia de Esgrima Criolla Buenas y Santas"
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            width={184}
            height={184}
            className="relative z-10 w-40 h-40 min-[380px]:w-44 min-[380px]:h-44 object-contain drop-shadow-[0_0_32px_rgba(212,170,106,0.45)]"
          />
        </div>

        <div className="flex flex-col items-center w-full text-center max-w-md">
          <h1
            className="font-display text-[clamp(2.2rem,10vw,3.1rem)] text-stone-100 font-extrabold uppercase tracking-tight text-glow-white leading-[1.02] mb-1.5 text-center w-full"
            style={{ textWrap: 'balance' }}
          >
            <span>Buenas y </span>
            <span className="text-gold text-glow-gold">Santas</span>
          </h1>

          <p className="font-display text-gold text-xs tracking-[0.22em] uppercase font-semibold mb-3">
            Esgrima Criolla
          </p>

          <p className="font-sans text-stone-100 text-[15px] leading-snug mb-6 px-2">
            El arte marcial argentino. Facón y poncho. Empezá desde cero, presencial u online.
          </p>

          <button
            type="button"
            onClick={scrollToLearn}
            className="w-full max-w-[320px] min-h-[52px] py-3.5 px-6 bg-gold text-void hover:bg-stone-100 active:scale-[0.98] font-display text-sm tracking-wide font-bold rounded-md shadow-[0_0_25px_rgba(212,170,106,0.35)] flex justify-center items-center gap-2 relative overflow-hidden group transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="relative z-10 flex items-center gap-2">
              Sumate a la Academia
              <span className="material-icons-outlined text-base group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
