import React, { useState } from 'react';
import { Image as ImageIcon, Box } from 'lucide-react';

export default function ImageWithFallback({
  src,
  alt = 'GameDev Grow artwork',
  className = '',
  aspectRatio = 'aspect-video',
  category = '3D Asset',
}) {
  const [hasError, setHasError] = useState(!src);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden bg-[#11141B] ${aspectRatio} ${className}`}>
      {/* Loading Skeleton */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 bg-[#171B24] animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#B7FF3C]/20 border-t-[#B7FF3C] animate-spin" />
        </div>
      )}

      {/* Actual Image */}
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setHasError(true);
            setIsLoading(false);
          }}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
        />
      ) : (
        /* Cyberpunk Tech Fallback Graphic */
        <div className="absolute inset-0 bg-[#11141B] bg-tech-grid flex flex-col items-center justify-center p-6 text-center border border-[#232936]">
          <div className="w-12 h-12 rounded-xl bg-[#171B24] border border-[#B7FF3C]/30 flex items-center justify-center text-[#B7FF3C] mb-3 shadow-[0_0_15px_rgba(183,255,60,0.15)]">
            <Box className="w-6 h-6 animate-pulse" />
          </div>
          <span className="text-xs uppercase tracking-wider font-mono text-[#B7FF3C] bg-[#B7FF3C]/10 px-2.5 py-0.5 rounded-full mb-1">
            {category}
          </span>
          <span className="text-sm font-medium text-[#F5F7FA] line-clamp-1">{alt}</span>
          <span className="text-[11px] font-mono text-[#A1A8B5] mt-1">GameDev Grow Asset</span>
        </div>
      )}
    </div>
  );
}
