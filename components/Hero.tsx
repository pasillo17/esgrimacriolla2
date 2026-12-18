import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenModal?: () => void;
}

const FIRST_PART = 'Buenas y '.split('');
const SECOND_PART = 'Santas'.split('');

const Hero: React.FC<HeroProps> = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToLearn = () => {
    const elem = document.getElementById('donde-aprender');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const titleContainerVariants = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            delayChildren: 0.15,
            staggerChildren: 0.035,
          },
    },
  };

  const letterVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1] as const,
          },
    },
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 text-center overflow-hidden bg-void pt-20 pb-10 md:pt-24 md:pb-12">
      {/* Warm Brown & Golden Ambient Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] md:w-[820px] md:h-[820px] bg-gold/12 rounded-full blur-[140px] md:blur-[170px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center justify-center">
        {/* Centerpiece Academy Emblem */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.85, ease: [0.16, 1, 0.3, 1] }
          }
          className="relative flex items-center justify-center mb-6"
        >
          <div
            className="absolute inset-0 bg-gold/20 blur-3xl rounded-full scale-90 pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative w-52 h-52 min-[380px]:w-60 min-[380px]:h-60 md:w-auto md:h-[34vh] md:max-h-[340px] lg:h-[38vh] lg:max-h-[390px] aspect-square flex items-center justify-center mx-auto">
            <img
              src="https://i.imgur.com/cbCrHDB.png"
              alt="Emblema oficial de la Academia de Esgrima Criolla Buenas y Santas"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              width={390}
              height={390}
              className="relative z-10 w-full h-full object-contain logo-glow drop-shadow-[0_0_35px_rgba(212,170,106,0.42)]"
            />
          </div>
        </motion.div>

        {/* Animated Display Title */}
        <motion.h1
          variants={titleContainerVariants}
          initial="hidden"
          animate="visible"
          aria-label="Buenas y Santas"
          className="font-display text-[clamp(2.5rem,11vw,3.6rem)] md:text-6xl lg:text-7xl xl:text-8xl text-stone-100 font-extrabold tracking-tight mb-3 md:mb-4 uppercase leading-[1.02] w-full text-center drop-shadow-sm text-glow-white"
          style={{ textWrap: 'balance' }}
        >
          <span aria-hidden="true" className="inline-block">
            {FIRST_PART.map((char, index) => (
              <motion.span
                key={`first-${index}`}
                variants={letterVariants}
                className="inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </span>
          <span aria-hidden="true" className="inline-block text-gold text-glow-gold">
            {SECOND_PART.map((char, index) => (
              <motion.span
                key={`second-${index}`}
                variants={letterVariants}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Flanking Gold Divider */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.85 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { delay: 0.45, duration: 0.65, ease: [0.16, 1, 0.3, 1] }
          }
          className="flex items-center justify-center gap-4 md:gap-6 mb-5 md:mb-6 w-full max-w-md md:max-w-lg px-4 mx-auto"
        >
          <div className="h-px flex-1 max-w-[72px] md:max-w-[120px] bg-gradient-to-r from-transparent to-gold" />
          <p className="font-display text-gold text-xs sm:text-sm md:text-base lg:text-lg tracking-[0.26em] md:tracking-[0.3em] uppercase whitespace-nowrap font-semibold text-center text-glow-gold">
            Esgrima Criolla
          </p>
          <div className="h-px flex-1 max-w-[72px] md:max-w-[120px] bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        {/* Classic Heritage Subtitle */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { delay: 0.58, duration: 0.65, ease: [0.16, 1, 0.3, 1] }
          }
          className="text-stone-300 max-w-xl md:max-w-2xl mx-auto mb-8 md:mb-10 font-sans text-base md:text-lg lg:text-xl font-normal leading-relaxed px-2 text-center"
        >
          El arte del combate criollo. Preservando la historia, la técnica y el honor del legado gaucho.
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { delay: 0.72, duration: 0.6, ease: [0.16, 1, 0.3, 1] }
          }
          className="w-full flex items-center justify-center"
        >
          <button
            type="button"
            onClick={scrollToLearn}
            className="w-full max-w-[320px] md:w-auto min-h-[52px] px-8 md:px-10 py-3.5 md:py-4 bg-gold text-void font-display text-sm md:text-base tracking-wide font-bold rounded-md shadow-[0_0_28px_rgba(212,170,106,0.35)] hover:bg-stone-100 active:scale-[0.98] transition-all shine-effect border border-gold/30 relative overflow-hidden group cursor-pointer flex justify-center items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              Sumate a la Academia
              <span className="material-icons-outlined text-base group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </span>
          </button>
        </motion.div>

        {/* Animated Scroll Indicator */}
        <motion.button
          type="button"
          onClick={scrollToLearn}
          aria-label="Desplazar hacia dónde aprender"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: [0, 8, 0] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  opacity: { delay: 0.9, duration: 0.5 },
                  y: { delay: 1.1, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          className="mt-8 md:mt-10 text-gold/65 hover:text-gold transition-colors cursor-pointer p-2 rounded-full focus-visible:outline-2 focus-visible:outline-gold"
        >
          <ChevronDown className="w-7 h-7" />
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
