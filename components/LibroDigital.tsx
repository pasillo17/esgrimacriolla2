import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Feather,
  History,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Swords,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import { COURSE_CONFIG } from './CursoVisteador';

interface LibroDigitalProps {
  onBack: () => void;
  onOpenVisteador: () => void;
}

const BOOK_COVER_PRIMARY =
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLIuFvWJ_-MEktmxSmR31ULZO4I9T_XdSSrxzv5YzWB0LX-seeboSdYA2KTo5ruIgfFB4TXnxNnExYaJoxBc5rq9SUFIAO6sdR2_RUgBGFgdqWougcoSVtKYf3kTi9Lrd2rpTgs_S_kayf/s1600/Esgrima+criolla+-+tapa+SOLnnnA3.png';

const BOOK_COVER_FALLBACK =
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgE1lwcpKkJcesVQaJBvXoqEBkgqkVK0Y6wwCAyUzG70YswPnztqpUHLR1OgiebQid1sE4-uHri_hC_izMK9VQpAL5q6k3j80WwjT9WXHQnqWfyx1_hVEj6Re-huquwCwohDBQIQWYw8q7V/s1600/Tapa+en+perspectiva+I.jpg';

const WHATSAPP_LIBRO_URL =
  'https://api.whatsapp.com/send?phone=5492216246179&text=' +
  encodeURIComponent(
    '¡Buenas y Santas! Tengo una consulta sobre el Libro Digital «Esgrima Criolla, Armas Gauchas y otras yerbas...».'
  );

const BOOK_TOPICS = [
  {
    number: '01',
    icon: History,
    title: 'Orígenes e historia viva',
    description:
      'Un recorrido documentado por las raíces de la esgrima criolla, sus referentes, crónicas olvidadas y la evolución de este arte folklórico desde el siglo XIX hasta el presente.',
  },
  {
    number: '02',
    icon: Swords,
    title: 'Armas gauchas y cuchillería',
    description:
      'Análisis detallado de los filos criollos —facón, daga, caronero—, el poncho como defensa, boleadoras, chuza, rebenque, armas originarias y de avancarga.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Técnica, guardias y códigos',
    description:
      'Los principios reales del duelo criollo con facón y poncho, desplazamientos, fundamentos del visteo y cómo se entrena y preserva hoy la disciplina.',
  },
  {
    number: '04',
    icon: Feather,
    title: 'Ilustraciones y fotografías de época',
    description:
      'Ilustrado por el artista plástico Matías Haag y enriquecido con fotografías históricas y registros de duelos reales comentados en detalle.',
  },
];

const LibroDigital: React.FC<LibroDigitalProps> = ({ onBack, onOpenVisteador }) => {
  const [coverSrc, setCoverSrc] = useState(BOOK_COVER_PRIMARY);
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      'Libro Digital «Esgrima Criolla, Armas Gauchas y otras yerbas...» | Maestro Jorge Prina';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const handleCoverError = () => {
    if (coverSrc === BOOK_COVER_PRIMARY) {
      setCoverSrc(BOOK_COVER_FALLBACK);
    } else {
      setCoverFailed(true);
    }
  };

  return (
    <div className="min-h-screen bg-void text-stone-200 selection:bg-gold selection:text-void paper-texture pt-20 md:pt-28 pb-24 overflow-x-hidden relative z-20">
      <div className="fixed inset-0 pointer-events-none z-50 vignette-overlay opacity-60 hidden md:block" />
      <div className="fixed inset-0 pointer-events-none z-40 bg-grain opacity-5 mix-blend-overlay" />

      <main className="relative z-20">
        {/* ============================================================
            1. HERO EDITORIAL DEL LIBRO
           ============================================================ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-14 md:pb-20">
          <button
            type="button"
            onClick={onBack}
            className="mb-8 min-h-[44px] px-1 group inline-flex items-center gap-2 text-xs sm:text-sm font-display font-semibold tracking-wide text-stone-400 hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 group-hover:-translate-x-0.5 transition-transform" />
            <span>Volver al Inicio</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Portada del libro con presencia editorial */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-xl bg-[radial-gradient(circle_at_center,rgba(212,170,106,0.2)_0%,transparent_68%)] blur-2xl pointer-events-none"
                />
                <div className="relative bg-card-depth border border-gold/35 rounded-md p-3 sm:p-4 shadow-[0_26px_64px_rgba(0,0,0,0.65)]">
                  <div className="relative aspect-[3/4.2] w-full rounded-sm overflow-hidden bg-[#150F0A] border border-gold/20 flex items-center justify-center">
                    {!coverFailed ? (
                      <img
                        src={coverSrc}
                        alt="Tapa del libro Esgrima Criolla, Armas Gauchas y otras yerbas... de Jorge Prina"
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={handleCoverError}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#2A1D13] via-[#1C130C] to-[#120C08]">
                        <BookOpen className="w-10 h-10 text-gold mb-4" />
                        <p className="font-criolloDisplay text-2xl uppercase text-stone-100 leading-tight">
                          Esgrima Criolla, Armas Gauchas y otras yerbas...
                        </p>
                        <p className="font-criolloSerif italic text-sm text-gold mt-3">
                          Maestro Jorge Prina
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Ficha bibliográfica limpia debajo de la tapa */}
                  <div className="mt-3.5 pt-3 border-t border-gold/15 flex flex-wrap items-center justify-between gap-2 text-xs font-display text-stone-400">
                    <span>Ediciones Hespérides</span>
                    <span aria-hidden="true" className="text-gold/50">·</span>
                    <span>118 páginas</span>
                    <span aria-hidden="true" className="text-gold/50">·</span>
                    <span>Ilustrado</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna derecha: Presentación cálida + Precio + Compra directa */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-display font-semibold uppercase tracking-[0.16em] text-gold mb-3">
                Libro Digital Oficial · Maestro Jorge Emilio Prina
              </p>

              <h1
                className="font-criolloDisplay font-bold uppercase text-[clamp(36px,8.5vw,64px)] leading-[0.95] text-stone-100"
                style={{ textWrap: 'balance' }}
              >
                Esgrima Criolla, Armas Gauchas{' '}
                <span className="font-criolloSerif italic font-semibold normal-case text-gold block sm:inline">
                  y otras yerbas...
                </span>
              </h1>

              {/* Presentación humana para quienes no pueden acercarse a clases */}
              <div className="mt-6 space-y-4 font-sans text-base sm:text-lg text-stone-200 leading-relaxed max-w-2xl">
                <p>
                  Esta obra fue pensada con especial cariño para todas aquellas personas que sienten la inquietud de conocer nuestra disciplina, pero que por la distancia, los horarios o el ritmo del día a día hoy no pueden acercarse a una sede presencial.
                </p>
                <p className="text-stone-300 text-sm sm:text-base">
                  Escrito desde más de dos décadas de investigación y práctica real del Maestro Jorge Prina, este libro digital te abre las puertas al universo del facón, el poncho y la cultura gaucha para que puedas leerlo, estudiarlo y disfrutarlo a tu tiempo, estés donde estés.
                </p>
              </div>

              {/* Bloque de compra limpio y directo */}
              <div className="mt-8 bg-card-depth border border-gold/35 rounded-md p-6 sm:p-7 shadow-2xl">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-gold/15">
                  <div>
                    <p className="text-xs font-display font-semibold uppercase tracking-[0.14em] text-gold">
                      Edición Digital Completa
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="font-criolloDisplay text-5xl sm:text-[54px] font-bold text-stone-100 leading-none tabular-nums">
                        {COURSE_CONFIG.precioLibroArs}
                      </span>
                      <span className="text-sm font-display font-bold text-stone-400">
                        ARS · Pago único
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-sans text-stone-300 flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-gold shrink-0" />
                    <span>Leelo desde tu celular, tablet o PC</span>
                  </p>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={COURSE_CONFIG.linkLibroDigital}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group shine-effect flex-1 min-h-[54px] px-7 py-3.5 bg-gold hover:bg-stone-100 text-void font-display text-sm sm:text-base font-extrabold tracking-wide rounded-md inline-flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(212,170,106,0.28)] transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-5 h-5 shrink-0" />
                    <span>Comprar libro digital</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  <a
                    href={WHATSAPP_LIBRO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[54px] px-5 py-3.5 border border-gold/40 hover:border-gold hover:bg-gold/10 text-stone-200 hover:text-gold font-display text-sm font-bold tracking-wide rounded-md inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-gold shrink-0" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>

                <p className="mt-4 text-xs font-sans text-stone-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                  <span>Pago seguro a través de Mercado Pago · ISBN 978-987-1844-47-0</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. QUÉ VAS A ENCONTRAR EN SUS PÁGINAS
           ============================================================ */}
        <section className="py-14 md:py-20 border-t border-gold/15 bg-card-depth/45">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="max-w-2xl mb-10 md:mb-12">
                <p className="text-xs sm:text-sm font-display font-semibold uppercase tracking-[0.16em] text-gold mb-2">
                  Contenido de la obra
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Qué vas a descubrir en sus{' '}
                  <span className="text-gold">páginas</span>
                </h2>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BOOK_TOPICS.map((topic, idx) => {
                const Icon = topic.icon;
                return (
                  <RevealOnScroll key={topic.number} delay={idx * 70}>
                    <article className="bg-card-depth border border-gold/20 hover:border-gold/45 rounded-md p-6 sm:p-7 h-full transition-colors shadow-xl">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="font-display text-xs font-bold tracking-[0.16em] text-gold tabular-nums">
                          {topic.number}
                        </span>
                        <Icon className="w-5 h-5 text-gold shrink-0" />
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-100 leading-snug">
                        {topic.title}
                      </h3>
                      <p className="font-sans text-sm sm:text-base text-stone-300 leading-relaxed mt-2.5">
                        {topic.description}
                      </p>
                    </article>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            3. PARA QUIÉN ES + PUENTE AL CURSO ONLINE
           ============================================================ */}
        <section className="py-14 md:py-20 border-t border-gold/15">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                <div className="md:col-span-7 bg-card-depth border border-gold/25 rounded-md p-6 sm:p-8 shadow-xl flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-display font-semibold uppercase tracking-[0.16em] text-gold mb-2">
                      Tu primer paso en la tradición
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-100 leading-tight">
                      Ideal si querés conocer la Esgrima Criolla a tu ritmo
                    </h2>

                    <ul className="mt-5 space-y-3 font-sans text-sm sm:text-base text-stone-200">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                        <span>Vivís lejos de nuestras sedes presenciales y querés acercarte a la disciplina desde fuentes reales.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                        <span>Por trabajo o familia no te coinciden los horarios de clase, pero querés aprender historia, armas y técnica.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                        <span>Te apasionan la cultura gaucha, la cuchillería criolla y las artes marciales históricas rioplatenses.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-gold/15 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-criolloDisplay text-3xl font-bold text-gold tabular-nums">
                        {COURSE_CONFIG.precioLibroArs}
                      </span>
                      <span className="text-xs font-display font-semibold text-stone-400">
                        ARS · Mercado Pago
                      </span>
                    </div>

                    <a
                      href={COURSE_CONFIG.linkLibroDigital}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-6 py-3 bg-gold hover:bg-stone-100 text-void font-display text-sm font-extrabold tracking-wide rounded-md inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <span>Adquirir el libro</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Puente sutil hacia De Cero a Visteador (donde también viene incluido con el kit) */}
                <div className="md:col-span-5 bg-gradient-to-b from-[#0C1622] via-[#101C2A] to-[#090B0E] border border-[#E2B665]/45 rounded-md p-6 sm:p-8 shadow-xl flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-[#89BEE8] mb-2">
                      ¿Querés también entrenar en video?
                    </p>
                    <h3 className="font-criolloDisplay text-3xl font-bold uppercase text-[#FFFFFF] leading-none">
                      De Cero a{' '}
                      <span className="font-criolloSerif italic font-semibold normal-case text-[#E8C582]">
                        Visteador
                      </span>
                    </h3>
                    <p className="font-sans text-sm sm:text-[15px] text-[#D7DBE4] leading-relaxed mt-3.5">
                      Si además de leer querés practicar facón y poncho paso a paso desde tu casa, conocé nuestro curso online completo en video. En su opción con kit, este libro digital viene incluido de regalo.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenVisteador}
                    className="mt-6 w-full min-h-[48px] px-5 py-3 border border-[#E2B665]/65 hover:bg-[#E2B665] text-[#F5D69B] hover:text-[#090B0E] font-display text-sm font-bold tracking-wide rounded-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Ver el curso online</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LibroDigital;
