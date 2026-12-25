import React, { useEffect, useRef, useState } from 'react';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  className = '',
  threshold = 0.08,
  delay = 0,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<'pending' | 'visible'>('visible');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setState('visible');
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setState('visible');
      return;
    }

    setState('pending');

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState('visible');
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -4% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const offsetX = direction === 'left' ? '22px' : direction === 'right' ? '-22px' : '0px';
  const offsetY = direction === 'up' ? '20px' : direction === 'down' ? '-16px' : '0px';

  return (
    <div
      ref={ref}
      className={`reveal-block ${state === 'pending' ? 'reveal-pending' : 'reveal-visible'} ${className}`}
      style={
        {
          '--reveal-x': offsetX,
          '--reveal-y': offsetY,
          transitionDelay: state === 'visible' && delay > 0 ? `${Math.min(delay, 240)}ms` : '0ms',
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};

export default RevealOnScroll;
