import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Layers, Gamepad2, Compass, ArrowRight } from 'lucide-react';
import ImageWithFallback from '../common/ImageWithFallback';

const iconMap = {
  Box: Box,
  Layers: Layers,
  Gamepad2: Gamepad2,
  Compass: Compass,
};

export default function ServiceCard({ service }) {
  const IconComponent = iconMap[service.icon] || Box;

  return (
    <div className="group relative bg-[#171B24] border border-[#232936] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#B7FF3C]/50 hover:-translate-y-1.5 shadow-lg flex flex-col justify-between">
      {/* 1. Gaming Image Banner */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#11141B] border-b border-[#232936]">
        <ImageWithFallback
          src={service.image}
          alt={service.title}
          aspectRatio="aspect-[16/9]"
          category={service.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171B24] via-transparent to-transparent pointer-events-none" />

        {/* Compact Floating Icon Badge */}
        <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-[#090A0F]/85 backdrop-blur-md border border-[#232936] flex items-center justify-center text-[#B7FF3C] shadow-md group-hover:scale-110 group-hover:border-[#B7FF3C]/50 transition-all duration-300">
          <IconComponent className="w-4 h-4" />
        </div>

        {/* Top-Right HUD Badge */}
        <div className="absolute top-3 right-3">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#090A0F]/85 backdrop-blur-md border border-[#232936] text-[#A1A8B5]">
            STUDIO CRAFT
          </span>
        </div>
      </div>

      {/* 2. Compact Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#B7FF3C] font-semibold block mb-1">
            // {service.tagline}
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-[#F5F7FA] mb-2 group-hover:text-[#B7FF3C] transition-colors leading-snug">
            {service.title}
          </h3>
          <p className="text-xs text-[#A1A8B5] leading-relaxed line-clamp-2">
            {service.shortDesc}
          </p>
        </div>

        {/* 3. Compact Action Footer */}
        <div className="mt-3.5 pt-3 border-t border-[#232936] flex items-center justify-between">
          <Link
            to="/contact"
            state={{ preselectedService: service.inquiryTag }}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#B7FF3C] hover:text-[#C6FF59] transition-colors group/link"
          >
            <span>Discuss Service</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
          </Link>
          <span className="text-[10px] font-mono text-[#A1A8B5]/70">
            0{service.id === '3d-modeling' ? 1 : service.id === 'game-ready-assets' ? 2 : service.id === 'game-development' ? 3 : 4}
          </span>
        </div>
      </div>
    </div>
  );
}
