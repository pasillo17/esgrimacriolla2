import React from 'react';
import RevealOnScroll from './RevealOnScroll';
import { HeaderView } from './Header';
import { OFFICIAL_INSTAGRAM_URL, SEDES_LIST } from '../data/sedesData';

interface SiteFooterProps {
  onNavigate: (view: HeaderView) => void;
}

const FOOTER_LINKS: Array<{ label: string; view: HeaderView }> = [
  { label: 'Inicio', view: 'home' },
  { label: 'Sedes y horarios', view: 'sedes' },
  { label: 'Olimpiadas Gauchas', view: 'olimpiadas-gauchas' },
  { label: 'Curso', view: 'curso-visteador' },
  { label: 'Stream', view: 'stream' },
  { label: 'Biblioteca', view: 'novedades' },
  { label: 'Libros', view: 'libro-digital' },
  { label: 'Tienda', view: 'merch' },
];

const SOCIAL_LINKS = [
  { name: 'Instagram', url: OFFICIAL_INSTAGRAM_URL },
  { name: 'YouTube', url: 'https://www.youtube.com/c/esgrimacriolla' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@esgrimacriolla' },
  { name: 'Facebook', url: 'https://www.facebook.com/esgrimacriolla' },
];

const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-void text-stone-300 py-16 md:py-24 relative z-10 overflow-hidden border-t border-gold/15">
      <div className="guardapampa-divider absolute top-0 left-0 w-full animate-guardapampa" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center w-full mt-10 md:mt-14">
        <RevealOnScroll className="w-full flex flex-col items-center">
          <div className="mb-7 flex justify-center w-full">
            <img
              src="/logo.png"
              onError={(e) => {
                e.currentTarget.src = 'https://i.imgur.com/cbCrHDB.png';
              }}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              width={112}
              height={112}
              className="w-24 h-24 md:w-28 md:h-28 opacity-90 mx-auto object-contain"
              alt="Logo Academia de Esgrima Criolla"
            />
          </div>
          <h2 className="font-display text-2xl md:text-3xl text-stone-100 tracking-tight mb-2 text-center w-full font-bold">
            Esgrima Criolla
          </h2>
          <p className="font-sans text-sm md:text-base text-stone-300 mb-8 text-center w-full">
            Buenas y Santas · Arte Marcial Argentino · {SEDES_LIST.length} sedes presenciales y formación online
          </p>

          <nav
            aria-label="Navegación del pie de página"
            className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-8 w-full"
          >
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.view}
                type="button"
                onClick={() => onNavigate(link.view)}
                className="min-h-[36px] hover:text-gold transition-colors text-sm font-display font-semibold cursor-pointer text-stone-200 whitespace-nowrap"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10 w-full pt-6 border-t border-gold/15 max-w-2xl">
            {SOCIAL_LINKS.map((social) => (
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
            <p className="text-gold font-medium">
              "La tecnología del arte al servicio del arte del ayer"
            </p>
            <p>© 2026 Academia de Esgrima Criolla — Buenas y Santas.</p>
            <p className="text-stone-400">Fundada sobre principios gauchos</p>
          </div>
        </RevealOnScroll>
      </div>
      <div className="guardapampa-divider absolute bottom-0 left-0 w-full opacity-20 animate-guardapampa" />
    </footer>
  );
};

export default SiteFooter;
