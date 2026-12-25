import React, { useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface HeroProps {
  onOpenModal?: () => void;
}

const Hero: React.FC<HeroProps> = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const scrollToLearn = () => {
    const elem = document.getElementById('donde-aprender');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animación D — Parallax sutil exclusivo del hero en desktop (>= 768px),
  // máx. 24px de diferencia vertical entre fondo y primer plano.
  // Desactivado en móvil y con prefers-reduced-motion: reduce.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const section = sectionRef.current;
    if (!section) return;

    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (!mqDesktop.matches || mqReduced.matches) {
        section.style.setProperty('--hero-py', '0px');
        return;
      }
      const height = section.offsetHeight || window.innerHeight || 1;
      const ratio = Math.min(1, Math.max(0, window.scrollY / height));
      const offset = (ratio * 24).toFixed(2);
      section.style.setProperty('--hero-py', `${offset}px`);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    mqDesktop.addEventListener('change', updateParallax);
    mqReduced.addEventListener('change', updateParallax);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      mqDesktop.removeEventListener('change', updateParallax);
      mqReduced.removeEventListener('change', updateParallax);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 text-center overflow-hidden bg-void pt-20 pb-10 md:pt-24 md:pb-12"
    >
      {/* Fondo ambiental liviano sin filtros blur pesados */}
      <div
        className="hero-parallax-bg absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 34%, rgb(var(--color-gold) / 0.14) 0%, rgb(var(--color-gold) / 0.04) 36%, transparent 66%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-transparent to-void" />
      </div>

      <div className="hero-parallax-fg relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center justify-center">
        {/* Emblema oficial LCP — visible de entrada (sin fade ni retraso) */}
        <div className="relative flex items-center justify-center mb-6">
          <div className="relative w-52 h-52 min-[380px]:w-60 min-[380px]:h-60 md:w-auto md:h-[34vh] md:max-h-[340px] lg:h-[38vh] lg:max-h-[390px] aspect-square flex items-center justify-center mx-auto">
            <img
              src={MEDIA_ASSETS.logo.src}
              srcSet={MEDIA_ASSETS.logo.srcSet}
              sizes="(min-width: 1024px) 390px, (min-width: 768px) 340px, 240px"
              alt="Emblema oficial de la Academia de Esgrima Criolla Buenas y Santas"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              width={390}
              height={390}
              className="relative z-10 w-full h-full object-contain logo-glow"
            />
          </div>
        </div>

        {/* Título principal — visible de entrada para LCP inmediato */}
        <h1
          className="font-display text-[clamp(2.5rem,11vw,3.6rem)] md:text-6xl lg:text-7xl xl:text-8xl text-stone-100 font-extrabold tracking-tight mb-3 md:mb-4 uppercase leading-[1.02] w-full text-center text-glow-white"
          style={{ textWrap: 'balance' }}
        >
          <span>Buenas y </span>
          <span className="text-gold text-glow-gold">Santas</span>
        </h1>

        {/* Separador dorado */}
        <div className="flex items-center justify-center gap-4 md:gap-6 mb-5 md:mb-6 w-full max-w-md md:max-w-lg px-4 mx-auto">
          <div className="h-px flex-1 max-w-[72px] md:max-w-[120px] bg-gradient-to-r from-transparent to-gold" />
          <p className="font-display text-gold text-xs sm:text-sm md:text-base lg:text-lg tracking-[0.26em] md:tracking-[0.3em] uppercase whitespace-nowrap font-semibold text-center text-glow-gold">
            Esgrima Criolla
          </p>
          <div className="h-px flex-1 max-w-[72px] md:max-w-[120px] bg-gradient-to-l from-transparent to-gold" />
        </div>

        {/* Subtítulo */}
        <p className="text-stone-300 max-w-xl md:max-w-2xl mx-auto mb-8 md:mb-10 font-sans text-base md:text-lg lg:text-xl font-normal leading-relaxed px-2 text-center">
          El arte del combate criollo. Preservando la historia, la técnica y el honor del legado gaucho.
        </p>

        {/* CTA Principal */}
        <div className="w-full flex items-center justify-center">
          <button
            type="button"
            onClick={scrollToLearn}
            className="w-full max-w-[320px] md:w-auto min-h-[52px] px-8 md:px-10 py-3.5 md:py-4 bg-gold text-void font-display text-sm md:text-base tracking-wide font-bold rounded-md shadow-lg hover:bg-stone-100 active:scale-[0.98] transition-colors shine-effect border border-gold/30 relative overflow-hidden group cursor-pointer flex justify-center items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              Sumate a la Academia
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </span>
          </button>
        </div>

        {/* Indicador de scroll */}
        <button
          type="button"
          onClick={scrollToLearn}
          aria-label="Desplazar hacia dónde aprender"
          className="hero-chevron-float mt-8 md:mt-10 text-gold/65 hover:text-gold transition-colors cursor-pointer p-2 rounded-full focus-visible:outline-2 focus-visible:outline-gold"
        >
          <ChevronDown className="w-7 h-7" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
