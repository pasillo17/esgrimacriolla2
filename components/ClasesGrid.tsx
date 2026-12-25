import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Crosshair, Dumbbell, LucideIcon, Shield, Waves } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import { MEDIA_ASSETS, ResponsiveImageAsset } from '../data/mediaAssets';

interface ClaseItem {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  image: ResponsiveImageAsset;
  classNameDesktop: string;
  sizesDesktop: string;
}

const CLASES: ClaseItem[] = [
  {
    id: '01',
    title: 'Visteo / Duelo Criollo',
    description: 'Técnica pura de combate singular. Geometría y distancia en el arte del acero.',
    Icon: Crosshair,
    image: MEDIA_ASSETS.visteoDuelo,
    classNameDesktop: 'md:col-span-8 md:row-span-2',
    sizesDesktop: '(min-width: 1280px) 800px, (min-width: 768px) 66vw, 100vw',
  },
  {
    id: '02',
    title: 'Arsenal Gaucho',
    description: 'Uso de boleadoras, facón, rebenque, poncho, verijero, entre otros.',
    Icon: Waves,
    image: MEDIA_ASSETS.arsenalGaucho,
    classNameDesktop: 'md:col-span-4 md:row-span-3',
    sizesDesktop: '(min-width: 1280px) 420px, (min-width: 768px) 33vw, 100vw',
  },
  {
    id: '03',
    title: 'Momento Cultural',
    description: 'Hablamos sobre la historia y cultura gaucha.',
    Icon: Shield,
    image: MEDIA_ASSETS.momentoCultural,
    classNameDesktop: 'md:col-span-4 md:row-span-2',
    sizesDesktop: '(min-width: 1280px) 420px, (min-width: 768px) 33vw, 100vw',
  },
  {
    id: '04',
    title: 'Acondicionamiento Físico',
    description: 'Preparación física orientada al combate y la resistencia.',
    Icon: Dumbbell,
    image: MEDIA_ASSETS.acondicionamientoFisico,
    classNameDesktop: 'md:col-span-4 md:row-span-2',
    sizesDesktop: '(min-width: 1280px) 420px, (min-width: 768px) 33vw, 100vw',
  },
];

const ClasesGrid: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPaused, setIsAutoPaused] = useState(false);

  useEffect(() => {
    if (isAutoPaused || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    if (window.innerWidth < 768) {
      timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % CLASES.length);
      }, 4500);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isAutoPaused]);

  const goToSlide = (index: number) => {
    setIsAutoPaused(true);
    setCurrentSlide((index + CLASES.length) % CLASES.length);
  };

  const activeClase = CLASES[currentSlide];
  const ActiveIcon = activeClase.Icon;

  return (
    <>
      {/* MOBILE LAYOUT (TOUCH-INTERACTIVE CAROUSEL) */}
      <div className="md:hidden space-y-3">
        <div className="relative h-[420px] w-full overflow-hidden rounded-md border border-gold/25">
          <div
            key={activeClase.id}
            className="absolute inset-0 h-full w-full transition-opacity duration-300"
          >
            <div className="group relative h-full w-full overflow-hidden bg-black flex flex-col justify-end p-6 pb-8">
              <div className="absolute inset-0 z-0">
                <img
                  src={activeClase.image.src}
                  srcSet={activeClase.image.srcSet}
                  sizes="(max-width: 767px) 94vw, 480px"
                  width={activeClase.image.width}
                  height={activeClase.image.height}
                  alt={activeClase.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter sepia-[0.15] contrast-115 opacity-50 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-transparent"></div>
              </div>
              <div className="relative z-10 pr-2">
                <ActiveIcon
                  className="w-8 h-8 on-photo-gold mb-3 block"
                  aria-hidden={true}
                />
                <h3 className="font-display on-photo-white text-2xl font-bold tracking-tight leading-snug mb-2">
                  {activeClase.title}
                </h3>
                <p className="on-photo-muted text-sm font-sans leading-relaxed">
                  {activeClase.description}
                </p>
              </div>
              <div className="absolute top-5 right-5 text-[#F0C778]/35 font-display font-bold text-4xl select-none tabular-nums">
                {activeClase.id}
              </div>
            </div>
          </div>
        </div>

        {/* Ergonomic Touch Controls Row */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => goToSlide(currentSlide - 1)}
            aria-label="Clase anterior"
            className="min-w-[44px] min-h-[44px] rounded-md bg-void border border-gold/30 text-gold flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5 flex-1 justify-center">
            {CLASES.map((clase, idx) => (
              <button
                key={clase.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Ver ${clase.title}`}
                className={`min-h-[44px] min-w-[44px] px-2 font-display text-xs font-bold rounded-md border transition-colors cursor-pointer tabular-nums ${
                  currentSlide === idx
                    ? 'bg-gold text-void border-gold'
                    : 'bg-void/70 text-stone-300 border-gold/20 hover:text-gold'
                }`}
              >
                {clase.id}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goToSlide(currentSlide + 1)}
            aria-label="Siguiente clase"
            className="min-w-[44px] min-h-[44px] rounded-md bg-void border border-gold/30 text-gold flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* DESKTOP LAYOUT (BENTO GRID) */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7 h-auto md:h-[820px]">
        {CLASES.map((clase, idx) => {
          const Icon = clase.Icon;
          return (
            <div key={clase.id} className={clase.classNameDesktop}>
              <RevealOnScroll direction={idx % 2 === 0 ? 'left' : 'right'} className="h-full">
                <div className="group relative h-full min-h-[300px] overflow-hidden border border-gold/15 rounded-md bg-black flex flex-col justify-end p-6 lg:p-8 hover:border-gold/50 transition-colors duration-300">
                  <div className="absolute inset-0 z-0">
                    <img
                      src={clase.image.src}
                      srcSet={clase.image.srcSet}
                      sizes={clase.sizesDesktop}
                      width={clase.image.width}
                      height={clase.image.height}
                      alt={clase.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover filter sepia-[0.15] contrast-115 opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-[transform,opacity] duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent"></div>
                  </div>
                  <div className="relative z-10 w-full max-w-lg">
                    <Icon
                      className="w-8 h-8 lg:w-9 lg:h-9 on-photo-gold mb-4 block"
                      aria-hidden={true}
                    />
                    <h3 className="font-display on-photo-white text-xl lg:text-2xl xl:text-[1.65rem] font-bold tracking-tight leading-tight mb-2.5">
                      {clase.title}
                    </h3>
                    <p className="on-photo-muted text-sm lg:text-[0.95rem] font-sans leading-relaxed">
                      {clase.description}
                    </p>
                  </div>
                  <div className="absolute top-5 right-6 text-[#F0C778]/30 font-display font-bold text-5xl lg:text-7xl select-none tabular-nums">
                    {clase.id}
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ClasesGrid;
