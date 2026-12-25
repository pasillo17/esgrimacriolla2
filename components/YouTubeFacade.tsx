import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { ResponsiveImageAsset } from '../data/mediaAssets';

interface YouTubeFacadeProps {
  videoId: string;
  title: string;
  poster: ResponsiveImageAsset;
  posterAlt: string;
  sizes?: string;
  className?: string;
  playLabel?: string;
  overlayContent?: React.ReactNode;
}

const YouTubeFacade: React.FC<YouTubeFacadeProps> = ({
  videoId,
  title,
  poster,
  posterAlt,
  sizes = '(min-width: 1024px) 660px, 100vw',
  className = '',
  playLabel = 'Reproducir video',
  overlayContent,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <div className={`relative w-full h-full bg-black ${className}`}>
        <iframe
          className="w-full h-full border-0"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-black group ${className}`}>
      <img
        src={poster.src}
        srcSet={poster.srcSet}
        sizes={sizes}
        width={poster.width}
        height={poster.height}
        alt={posterAlt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center opacity-85 group-hover:opacity-95 transition-opacity duration-300"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20 pointer-events-none"
      />

      <button
        type="button"
        onClick={() => setIsPlaying(true)}
        aria-label={`${playLabel}: ${title}`}
        className="absolute inset-0 z-10 w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold"
      >
        <span className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-gold/95 text-void flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.65)] group-hover:scale-105 active:scale-95 transition-transform duration-200 border-2 border-[#FCF8F2]/30">
          <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" aria-hidden="true" />
        </span>
      </button>

      {overlayContent && (
        <div className="pointer-events-none relative z-20">{overlayContent}</div>
      )}
    </div>
  );
};

export default YouTubeFacade;
