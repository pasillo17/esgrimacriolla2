import React, { useEffect, useRef, useState } from 'react';

interface ScrollTextRevealProps {
  paragraphs: string[];
  className?: string;
}

/**
 * Animación A — Reveal de texto por scroll (solo opacity, sin desplazamiento).
 * Todo el texto está completo y legible en el HTML desde el primer pintado.
 * En navegadores con `animation-timeline: view()`, cada palabra pasa a opacidad 1
 * en orden de lectura ligado al scroll. Como fallback, IntersectionObserver
 * ilumina el bloque suavemente al entrar en pantalla.
 * Con `prefers-reduced-motion: reduce`, CSS fuerza opacity: 1 sin animación.
 */
const ScrollTextReveal: React.FC<ScrollTextRevealProps> = ({
  paragraphs,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsRevealed(true);
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const tokenized = paragraphs.map((p) => p.trim().split(/\s+/));
  const totalWords = Math.max(
    1,
    tokenized.reduce((sum, words) => sum + words.length, 0)
  );

  let runningIndex = 0;

  return (
    <div
      ref={containerRef}
      className={`legacy-reveal-group ${isRevealed ? 'is-revealed' : ''} ${className}`}
    >
      {tokenized.map((words, pIdx) => (
        <p key={pIdx}>
          {words.map((word, wIdx) => {
            const currentIdx = runningIndex;
            runningIndex += 1;
            const progress = currentIdx / totalWords;
            return (
              <React.Fragment key={`${pIdx}-${wIdx}`}>
                <span
                  className="legacy-reveal-word"
                  style={
                    {
                      '--word-progress': progress.toFixed(4),
                      '--word-index': currentIdx,
                    } as React.CSSProperties
                  }
                >
                  {word}
                </span>
                {wIdx < words.length - 1 ? ' ' : ''}
              </React.Fragment>
            );
          })}
        </p>
      ))}
    </div>
  );
};

export default ScrollTextReveal;
