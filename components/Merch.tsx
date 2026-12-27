import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  ShoppingCart,
  Truck,
  CreditCard,
  Check,
  BookOpen,
  Users,
  ArrowRight,
  ArrowUpRight,
  Shirt,
  Layers,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import SiteFooter from './SiteFooter';
import { HeaderView } from './Header';
import { BOOKS_CONFIG } from './LibroDigital';
import { MEDIA_ASSETS, ResponsiveImageAsset } from '../data/mediaAssets';

interface MerchProps {
  onBack: () => void;
  onOpenLibros: () => void;
  onNavigate: (view: HeaderView) => void;
}

type StoreCategory = 'all' | 'indumentaria' | 'libros';

const SIZE_GUIDE: Record<string, string> = {
  S: 'Ancho 50 cm × Largo 68 cm',
  M: 'Ancho 53 cm × Largo 71 cm',
  L: 'Ancho 56 cm × Largo 74 cm',
  XL: 'Ancho 59 cm × Largo 77 cm',
};

const PRODUCTS = [
  {
    id: 1,
    name: 'Remera "Juan Moreira"',
    edition: 'AZUL CRIOLLO',
    price: '$32.000 ARS',
    images: [
      MEDIA_ASSETS.remeraAzul1,
      MEDIA_ASSETS.remeraAzul2,
      MEDIA_ASSETS.remeraAzul3,
    ],
    description:
      'Tributo al mítico gaucho matrero de nuestra historia. Confeccionada en algodón peinado premium de alto gramaje, ideal tanto para el entrenamiento en pedana como para vestir con orgullo criollo todos los días.',
    sizes: ['S', 'M', 'L', 'XL'],
    link: 'https://www.mercadolibre.com.ar/up/MLAU4371625525?matt_tool=89488245&pdp_filters=item_id:MLA1911337643&ua=f9wi8yv9-uf6jrKmMMhKkEaf6m_60DSd4t79pf_r0weR0iWv#origin=share&sid=share&wid=MLA1911337643&action=copy',
    code: 'IND-001 · CONFECCIÓN OFICIAL',
    specs: [
      'Algodón 100% Peinado 24/1 Premium',
      'Estampa serigráfica de alta resistencia',
      'Costuras reforzadas para entrenamiento',
    ],
    stockLabel: 'EDICIÓN LIMITADA',
  },
  {
    id: 2,
    name: 'Remera "Juan Moreira"',
    edition: 'ROSA PAMPA',
    price: '$32.000 ARS',
    images: [
      MEDIA_ASSETS.remeraRosa1,
      MEDIA_ASSETS.remeraRosa2,
    ],
    description:
      'Diseño exclusivo de la Academia Buenas y Santas con arte ilustrado de época. Calce cómodo, tela respirable y terminación suave al tacto con despacho inmediato a todo el país.',
    sizes: ['S', 'M', 'L', 'XL'],
    link: 'https://www.mercadolibre.com.ar/up/MLAU4371625525?matt_tool=89488245&pdp_filters=item_id:MLA1911337643&ua=f9wi8yv9-uf6jrKmMMhKkEaf6m_60DSd4t79pf_r0weR0iWv#origin=share&sid=share&wid=MLA1911337643&action=copy',
    code: 'IND-002 · CONFECCIÓN OFICIAL',
    specs: [
      'Algodón 100% Peinado 24/1 Premium',
      'Arte exclusivo Juan Moreira al dorso y frente',
      'Envío rápido por Mercado Envíos',
    ],
    stockLabel: 'TIRADA LIMITADA',
  },
];

interface StoreBookCardItem {
  id: string;
  tag: string;
  title: string;
  author: string;
  priceLabel: string;
  isCommunity?: boolean;
  externalUrl?: string;
  description: string;
  coverAsset: ResponsiveImageAsset;
  ctaLabel: string;
}

const STORE_BOOKS: StoreBookCardItem[] = [
  {
    id: BOOKS_CONFIG.esgrimaCriolla.id,
    tag: 'Libro Digital · Obra de Referencia',
    title: BOOKS_CONFIG.esgrimaCriolla.title,
    author: BOOKS_CONFIG.esgrimaCriolla.author,
    priceLabel: `${BOOKS_CONFIG.esgrimaCriolla.priceArs} ARS`,
    description:
      '118 páginas ilustradas por Matías Haag sobre historia viva, armas gauchas, facón, poncho y códigos criollos.',
    coverAsset: BOOKS_CONFIG.esgrimaCriolla.coverAsset,
    ctaLabel: 'Ver libro digital',
  },
  {
    id: BOOKS_CONFIG.duelosCriollos.id,
    tag: 'Libro Digital · Narrativa Histórica',
    title: BOOKS_CONFIG.duelosCriollos.title,
    author: BOOKS_CONFIG.duelosCriollos.author,
    priceLabel: `${BOOKS_CONFIG.duelosCriollos.priceArs} ARS`,
    description:
      'Relatos documentados, crónicas de campaña y códigos de honor del combate criollo en el Río de la Plata.',
    coverAsset: BOOKS_CONFIG.duelosCriollos.coverAsset,
    ctaLabel: 'Ver libro digital',
  },
  {
    id: BOOKS_CONFIG.bastonBonafont.id,
    tag: 'Comunidad Skool · PDF',
    title: BOOKS_CONFIG.bastonBonafont.title,
    author: BOOKS_CONFIG.bastonBonafont.author,
    priceLabel: 'En Skool',
    isCommunity: true,
    externalUrl: BOOKS_CONFIG.bastonBonafont.skoolUrl,
    description:
      'El método histórico porteño de defensa con bastón en la calle. Disponible para descargar (Edición Celular y PC) en nuestra comunidad de Skool.',
    coverAsset: BOOKS_CONFIG.bastonBonafont.coverAsset,
    ctaLabel: 'Descargar en Skool',
  },
];

const ProductGallery: React.FC<{
  images: readonly ResponsiveImageAsset[];
  alt: string;
  priority?: boolean;
}> = ({ images, alt, priority = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  const activeImage = images[currentIndex];

  return (
    <div className="absolute inset-0 w-full h-full">
      <img
        key={currentIndex}
        src={activeImage.src}
        srcSet={activeImage.srcSet}
        sizes="(max-width: 768px) 92vw, 55vw"
        width={activeImage.width}
        height={activeImage.height}
        alt={`${alt} - vista ${currentIndex + 1}`}
        loading={priority && currentIndex === 0 ? 'eager' : 'lazy'}
        fetchPriority={priority && currentIndex === 0 ? 'high' : undefined}
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover filter sepia-[0.2] contrast-115 brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-30">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIndex(i)}
              aria-label={`Ver imagen ${i + 1}`}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  i === currentIndex ? 'w-5 bg-[#F0C778]' : 'w-2 bg-white/60'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const StoreBookCover: React.FC<{
  asset: ResponsiveImageAsset;
  alt: string;
  isCommunity?: boolean;
}> = ({ asset, alt, isCommunity }) => {
  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-gold/25 bg-[#16100B]">
      <img
        src={asset.src}
        srcSet={asset.srcSet}
        sizes="(max-width: 768px) 88vw, 340px"
        width={asset.width}
        height={asset.height}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15 pointer-events-none"
      />
      {isCommunity && (
        <div className="absolute top-3 left-3 z-10">
          <span className="inline-flex items-center gap-1.5 bg-[#D4AA6A] text-[#140E0A] text-[11px] font-display font-extrabold px-2.5 py-1 uppercase tracking-wider rounded-sm shadow-md">
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>En Skool</span>
          </span>
        </div>
      )}
    </div>
  );
};

const Merch: React.FC<MerchProps> = ({ onBack, onOpenLibros, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<StoreCategory>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({
    1: 'L',
    2: 'M',
  });

  const handleSizeSelect = (productId: number, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const showIndumentaria = selectedCategory === 'all' || selectedCategory === 'indumentaria';
  const showLibros = selectedCategory === 'all' || selectedCategory === 'libros';

  return (
    <div className="min-h-screen bg-void text-stone-300 selection:bg-gold selection:text-void paper-texture pt-20 md:pt-28 overflow-x-hidden relative flex flex-col">
      <div className="fixed inset-0 pointer-events-none z-40 bg-grain opacity-5 mix-blend-overlay"></div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pb-16 md:pb-24">
        <RevealOnScroll>
          <div className="flex flex-col items-center mb-8 md:mb-12 text-center mx-auto">
            <button
              type="button"
              onClick={onBack}
              className="mb-6 min-h-[44px] px-3 group flex items-center gap-2 text-stone-400 hover:text-gold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0 group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-display font-bold uppercase tracking-[0.2em]">
                Volver al Inicio
              </span>
            </button>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-stone-100 tracking-tight uppercase mb-3 text-center w-full leading-tight font-bold">
              Tienda Oficial
            </h1>
            <div className="flex items-center justify-center gap-4 w-full mb-7 md:mb-9">
              <div className="h-px bg-gold/40 w-8 md:w-16"></div>
              <p className="text-xs sm:text-sm text-gold tracking-[0.2em] uppercase font-bold text-center">
                Indumentaria y Libros de Esgrima Criolla
              </p>
              <div className="h-px bg-gold/40 w-8 md:w-16"></div>
            </div>

            {/* Category Selector — clean tabs, no clipping on 390px */}
            <div
              role="tablist"
              aria-label="Categorías de la tienda"
              className="inline-grid grid-cols-3 gap-1.5 w-full max-w-md bg-card-depth border border-gold/25 p-1.5 rounded-md mb-8 shadow-lg"
            >
              {(
                [
                  { id: 'all', label: 'Todo', count: PRODUCTS.length + STORE_BOOKS.length, Icon: Layers },
                  { id: 'indumentaria', label: 'Indumentaria', count: PRODUCTS.length, Icon: Shirt },
                  { id: 'libros', label: 'Libros', count: STORE_BOOKS.length, Icon: BookOpen },
                ] as const
              ).map(({ id, label, count, Icon }) => {
                const isActive = selectedCategory === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(id)}
                    className={`min-h-[44px] px-2 sm:px-3 py-2 rounded-sm font-display text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-gold text-void shadow-md'
                        : 'text-stone-300 hover:text-gold hover:bg-gold/10'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:block" />
                    <span>{label}</span>
                    <span className={`text-[11px] tabular-nums ${isActive ? 'opacity-85' : 'text-stone-400'}`}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Clean Guarantee Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-4xl bg-card-depth border border-gold/20 p-4 sm:p-5 rounded-sm shadow-xl">
              <div className="flex items-center justify-center gap-2.5 text-xs font-display uppercase tracking-[0.14em] text-stone-200">
                <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Compra Protegida Mercado Libre</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 text-xs font-display uppercase tracking-[0.14em] text-stone-200 border-y sm:border-y-0 sm:border-x border-gold/15 py-2.5 sm:py-0">
                <Truck className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Envíos a Todo el País</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 text-xs font-display uppercase tracking-[0.14em] text-stone-200">
                <CreditCard className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Indumentaria y Libros Oficiales</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="relative w-full overflow-hidden mb-10 md:mb-16">
          <div className="guardapampa-divider opacity-80 animate-guardapampa"></div>
        </div>

        {/* ============================================================
            CATEGORÍA: INDUMENTARIA
           ============================================================ */}
        {showIndumentaria && (
          <section aria-labelledby="tienda-indumentaria" className="mb-16 md:mb-24">
            <div className="max-w-6xl mx-auto sm:px-4 mb-8 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-gold mb-1">
                  Categoría · Indumentaria
                </p>
                <h2
                  id="tienda-indumentaria"
                  className="font-display text-2xl sm:text-3xl font-bold text-stone-100 uppercase tracking-tight"
                >
                  Remeras Oficiales
                </h2>
              </div>
              <span className="text-xs font-sans text-stone-400">
                Algodón peinado 24/1 · Despacho por Mercado Envíos
              </span>
            </div>

            <div className="flex flex-col gap-12 md:gap-20 max-w-6xl mx-auto sm:px-4">
              {PRODUCTS.map((product, idx) => {
                const currentSize = selectedSizes[product.id] || 'L';

                return (
                  <RevealOnScroll key={product.id} delay={80}>
                    <div
                      className={`relative flex flex-col ${
                        idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'
                      } items-center gap-8 md:gap-14 group p-5 md:p-0 border border-gold/20 md:border-none bg-card-depth/70 md:bg-transparent shadow-2xl md:shadow-none rounded-sm`}
                    >
                      {/* Product Image Container */}
                      <div className="relative w-full md:w-3/5 aspect-[4/5] md:aspect-square overflow-hidden border border-gold/25 shadow-2xl z-10 rounded-md bg-[#120D0A]">
                        <ProductGallery images={product.images} alt={product.name} priority={idx === 0} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent md:hidden opacity-60 pointer-events-none"></div>

                        {product.stockLabel && (
                          <div className="absolute top-4 left-4 z-30">
                            <span className="bg-[#D4AA6A] text-[#140E0A] text-xs font-display font-extrabold px-3 py-1.5 uppercase tracking-wider rounded-sm shadow-md">
                              {product.stockLabel}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Product Details Card */}
                      <div className="relative w-full md:w-2/5 z-20 self-center bg-card-depth border border-gold/20 p-6 sm:p-8 md:p-10 rounded-md text-left shadow-2xl">
                        <div className="flex flex-wrap justify-between items-center gap-2 pb-4 mb-5 border-b border-gold/15">
                          <span className="font-display text-xs tracking-wider text-gold uppercase font-bold">
                            {product.code}
                          </span>
                          <span className="font-display text-xs tracking-wider text-stone-300 uppercase">
                            {product.edition}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight mb-2 leading-tight text-stone-100 font-bold">
                          {product.name}
                        </h3>

                        <span className="block font-display text-2xl md:text-3xl text-gold tracking-wide font-bold mb-5 tabular-nums">
                          {product.price}
                        </span>

                        <p className="font-sans text-stone-200 text-sm sm:text-base leading-relaxed mb-6">
                          {product.description}
                        </p>

                        <div className="space-y-2 mb-6 border-y border-gold/15 py-4">
                          {product.specs.map((spec, i) => (
                            <div key={i} className="flex items-center gap-2.5">
                              <Check className="w-4 h-4 text-gold flex-shrink-0" />
                              <span className="font-sans text-xs sm:text-sm text-stone-200">
                                {spec}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Interactive Size Selector */}
                        <div className="mb-6">
                          <div className="flex items-center justify-between mb-2.5">
                            <span className="font-display text-xs uppercase tracking-[0.2em] text-stone-200 font-bold">
                              Talle: <span className="text-gold">{currentSize}</span>
                            </span>
                            <span className="font-serif italic text-xs text-stone-400">
                              {SIZE_GUIDE[currentSize]}
                            </span>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            {product.sizes.map((size) => {
                              const isSelected = currentSize === size;
                              return (
                                <button
                                  key={size}
                                  type="button"
                                  onClick={() => handleSizeSelect(product.id, size)}
                                  className={`min-h-[48px] py-2.5 font-display text-sm font-black uppercase tracking-[0.18em] border transition-all rounded-sm cursor-pointer ${
                                    isSelected
                                      ? 'bg-gold text-void border-gold shadow-[0_0_15px_rgba(212,170,106,0.35)]'
                                      : 'bg-void/70 text-stone-300 border-gold/25 hover:border-gold/60 hover:text-gold'
                                  }`}
                                >
                                  {size}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <a
                          href={product.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative overflow-hidden w-full min-h-[52px] px-4 py-4 bg-gold text-void font-display font-black text-xs sm:text-sm uppercase tracking-[0.16em] hover:brightness-105 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(212,170,106,0.22)] group/btn rounded-sm text-center"
                        >
                          <span className="relative z-10">
                            Comprar Talle {currentSize} en Mercado Libre
                          </span>
                          <ShoppingCart className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform shrink-0" />
                        </a>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </section>
        )}

        {/* ============================================================
            CATEGORÍA: LIBROS (DIGITALES + BASTÓN BONAFONT EN SKOOL → /libros)
           ============================================================ */}
        {showLibros && (
          <section
            aria-labelledby="tienda-libros"
            className={`max-w-6xl mx-auto sm:px-4 ${
              showIndumentaria ? 'pt-12 md:pt-16 border-t border-gold/20' : ''
            }`}
          >
            <RevealOnScroll>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
                <div>
                  <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-gold mb-1">
                    Categoría · Libros
                  </p>
                  <h2
                    id="tienda-libros"
                    className="font-display text-2xl sm:text-3xl font-bold text-stone-100 uppercase tracking-tight"
                  >
                    Libros Digitales y Bastón Bonafont
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-stone-300 mt-1.5 max-w-2xl">
                    Obras digitales del Maestro Jorge Emilio Prina junto con el libro histórico de Bastón Bonafont, disponible en nuestra comunidad de Skool.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenLibros}
                  className="self-start sm:self-auto min-h-[44px] px-5 py-2.5 border border-gold/45 hover:bg-gold hover:text-void text-gold font-display text-xs sm:text-sm font-bold tracking-wide rounded-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>Ir al catálogo completo (/libros)</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {STORE_BOOKS.map((book, idx) => (
                <RevealOnScroll key={book.id} delay={idx * 70}>
                  <article className="group bg-card-depth border border-gold/25 hover:border-gold/60 rounded-md p-5 flex flex-col justify-between h-full shadow-xl transition-colors">
                    <div>
                      <StoreBookCover
                        asset={book.coverAsset}
                        alt={`Tapa del libro ${book.title}`}
                        isCommunity={book.isCommunity}
                      />

                      <div className="mt-4">
                        <p className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-gold">
                          {book.tag}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-stone-100 leading-snug">
                          {book.title}
                        </h3>
                        <p className="text-xs font-serif italic text-stone-400 mt-1">
                          {book.author}
                        </p>
                        <p className="font-sans text-sm text-stone-300 leading-relaxed mt-3">
                          {book.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-gold/15">
                      <div className="flex items-baseline justify-between gap-2 mb-3.5">
                        <span className="font-display text-xl sm:text-2xl font-extrabold text-gold tabular-nums">
                          {book.priceLabel}
                        </span>
                        <span className="text-[11px] font-display uppercase tracking-wider text-stone-400">
                          {book.isCommunity ? 'Comunidad Skool' : 'Edición digital'}
                        </span>
                      </div>

                      {book.externalUrl ? (
                        <a
                          href={book.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full min-h-[46px] px-4 py-2.5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.12em] rounded-sm inline-flex items-center justify-center gap-2 transition-colors bg-gold text-void hover:brightness-105"
                        >
                          <span>{book.ctaLabel}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={onOpenLibros}
                          className="w-full min-h-[46px] px-4 py-2.5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.12em] rounded-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer border border-gold/50 text-gold hover:bg-gold hover:text-void"
                        >
                          <span>{book.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      )}
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};

export default Merch;
