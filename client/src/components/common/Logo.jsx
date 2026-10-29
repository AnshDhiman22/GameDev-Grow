import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ size = 'md', className = '', showText = true }) {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group transition-transform duration-300 hover:scale-[1.02] ${className}`}
      aria-label="GameDev Grow Home"
    >
      {/* Custom Isometric 3D Polygon & Growth Motif Icon */}
      <div className={`relative flex items-center justify-center ${iconSizes[size]} transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(183,255,60,0.6)]`}>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer isometric hexagon frame */}
          <path
            d="M24 6L40 15V33L24 42L8 33V15L24 6Z"
            fill="#11141B"
            stroke="#B7FF3C"
            strokeWidth="2"
            strokeLinejoin="round"
            className="logo-hexagon transition-colors duration-300 group-hover:stroke-[#C6FF59]"
          />
          {/* 3D Internal Axes */}
          <path
            d="M24 6V24M40 15L24 24M8 15L24 24"
            stroke="#8B5CF6"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeOpacity="0.85"
          />
          {/* Growth vector / Stylized G stroke */}
          <path
            d="M24 24V42M24 24L40 33"
            stroke="#B7FF3C"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="transition-all duration-300"
          />
          {/* Subtle neon vertex nodes */}
          <circle cx="24" cy="6" r="2.2" fill="#B7FF3C" />
          <circle cx="40" cy="15" r="2" fill="#8B5CF6" />
          <circle cx="8" cy="15" r="2" fill="#8B5CF6" />
          <circle cx="24" cy="24" r="2.8" fill="#B7FF3C" />
          <circle cx="40" cy="33" r="2.2" fill="#B7FF3C" />
          <circle cx="24" cy="42" r="2.2" fill="#B7FF3C" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className={`font-heading font-bold tracking-tight text-white flex items-center gap-1 ${textSizes[size]}`}>
            <span>GameDev</span>
            <span className="text-[#B7FF3C] drop-shadow-[0_0_8px_rgba(183,255,60,0.5)]">Grow</span>
          </div>
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#A1A8B5] group-hover:text-[#B7FF3C] transition-colors -mt-1 hidden sm:block">
            Studio
          </span>
        </div>
      )}
    </Link>
  );
}
