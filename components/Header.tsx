import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../services/themeService';
import { useIsStreamLive } from '../data/streamStatus';

export type HeaderView =
  | 'home'
  | 'sedes'
  | 'olimpiadas-gauchas'
  | 'curso-visteador'
  | 'stream'
  | 'novedades'
  | 'merch'
  | 'libro-digital';

interface HeaderProps {
  onNavigate: (view: HeaderView) => void;
  currentView?: HeaderView;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

const NAV_ITEMS: Array<{
  name: string;
  viewKey: HeaderView;
  highlight?: boolean;
  isStream?: boolean;
}> = [
  { name: 'Inicio', viewKey: 'home' },
  { name: 'Sedes', viewKey: 'sedes' },
  { name: 'Olimpiadas Gauchas', viewKey: 'olimpiadas-gauchas' },
  { name: 'Curso', viewKey: 'curso-visteador' },
  { name: 'Stream', viewKey: 'stream', isStream: true },
  { name: 'Biblioteca', viewKey: 'novedades' },
  { name: 'Tienda', viewKey: 'merch', highlight: true },
];

const Header: React.FC<HeaderProps> = ({
  onNavigate,
  currentView,
  isMenuOpen,
  onToggleMenu,
}) => {
  const { isLightMode, toggleTheme } = useTheme();
  const isStreamLive = useIsStreamLive();

  const handleNavClick = (view: HeaderView) => {
    if (isMenuOpen) onToggleMenu();
    onNavigate(view);
    if (view === 'home') {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <header className="fixed w-full z-50 bg-void/95 backdrop-blur-xl border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20 gap-3">
          <button
            type="button"
            className="flex-shrink-0 flex items-center group cursor-pointer min-h-[44px] text-left focus-visible:outline-2 focus-visible:outline-gold rounded-md"
            onClick={() => handleNavClick('home')}
            aria-label="Ir al inicio — Academia de Esgrima Criolla"
          >
            <div className="relative mr-2 md:mr-2.5 shrink-0">
              <img
                src="/logo.png"
                onError={(e) => {
                  e.currentTarget.src = 'https://i.imgur.com/cbCrHDB.png';
                }}
                referrerPolicy="no-referrer"
                className="w-9 h-9 md:w-10 md:h-10 logo-glow opacity-95 group-hover:opacity-100 transition-opacity object-contain"
                alt="Logo Academia de Esgrima Criolla"
                width={40}
                height={40}
              />
            </div>
            <span className="font-display font-bold text-stone-100 tracking-tight text-sm sm:text-base xl:text-lg group-hover:text-gold transition-colors whitespace-nowrap shrink-0">
              Esgrima Criolla
            </span>
          </button>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentView === item.viewKey ||
                (item.viewKey === 'merch' && currentView === 'libro-digital');

              return (
                <button
                  key={item.viewKey}
                  type="button"
                  onClick={() => handleNavClick(item.viewKey)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-display text-[13px] xl:text-sm transition-colors duration-150 font-semibold whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                    item.highlight
                      ? isActive
                        ? 'px-3.5 py-1.5 rounded-md bg-gold text-void font-bold'
                        : 'px-3.5 py-1.5 rounded-md border border-gold/50 bg-gold/12 text-stone-100 hover:bg-gold hover:text-void'
                      : isActive
                        ? 'text-gold border-b-2 border-gold pb-0.5'
                        : 'text-stone-200 hover:text-gold pb-0.5 border-b-2 border-transparent'
                  }`}
                >
                  <span>{item.name}</span>
                  {item.isStream && isStreamLive && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#9E241B] text-[#FCF8F2] text-[10px] font-bold tracking-wider uppercase leading-none">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#FCF8F2] animate-pulse"
                        aria-hidden="true"
                      />
                      <span>EN VIVO</span>
                    </span>
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={toggleTheme}
              className="text-stone-200 hover:text-gold transition-colors ml-0.5 focus-visible:outline-2 focus-visible:outline-gold rounded-md cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
              aria-label={isLightMode ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
              title={isLightMode ? 'Modo oscuro' : 'Modo claro'}
            >
              {isLightMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
          </nav>

          <div className="lg:hidden flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="text-stone-200 hover:text-gold transition-colors focus-visible:outline-2 focus-visible:outline-gold rounded-md min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              aria-label={isLightMode ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            >
              {isLightMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={onToggleMenu}
              className="text-stone-100 hover:text-gold min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-gold rounded-md cursor-pointer"
              aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            aria-label="Navegación móvil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-void/98 border-b border-gold/25 backdrop-blur-xl absolute w-full top-16 md:top-20 left-0 overflow-y-auto max-h-[calc(100dvh-4rem)] shadow-2xl"
            style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
          >
            <div className="px-4 pt-3 pb-4 space-y-1.5 flex flex-col items-stretch">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  currentView === item.viewKey ||
                  (item.viewKey === 'merch' && currentView === 'libro-digital');

                return (
                  <button
                    key={item.viewKey}
                    type="button"
                    onClick={() => handleNavClick(item.viewKey)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[48px] px-4 flex items-center justify-between gap-2 font-display text-base py-3 rounded-md font-semibold transition-colors w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-gold ${
                      isActive
                        ? 'bg-gold/15 text-gold border border-gold/45'
                        : item.highlight
                          ? 'bg-gold/10 text-stone-100 border border-gold/35 hover:bg-gold hover:text-void'
                          : 'text-stone-100 hover:bg-gold/5 hover:text-gold border border-transparent'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span className="truncate">{item.name}</span>
                      {item.isStream && isStreamLive && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#9E241B] text-[#FCF8F2] text-[10px] font-bold tracking-wider uppercase leading-none shrink-0">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#FCF8F2] animate-pulse"
                            aria-hidden="true"
                          />
                          <span>EN VIVO</span>
                        </span>
                      )}
                    </span>
                    {isActive && (
                      <span className="text-xs font-sans text-gold font-medium shrink-0">
                        Actual
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
