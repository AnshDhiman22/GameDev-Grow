import React from 'react';
import { ArrowUpRight, Smartphone, Eye, Sparkles, ShieldAlert, Cpu } from 'lucide-react';
import ImageWithFallback from '../common/ImageWithFallback';
import Badge from '../common/Badge';

export default function GameCard({ game, onSelect }) {
  if (!game) return null;

  return (
    <div
      onClick={() => onSelect(game)}
      className="group relative bg-[#171B24] border border-[#232936] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#B7FF3C]/60 hover:shadow-[0_15px_40px_rgba(0,0,0,0.8)] hover:-translate-y-1.5 flex flex-col justify-between"
    >
      {/* Top Banner / Cover Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#11141B]">
        <ImageWithFallback
          src={game.coverImage}
          alt={game.title}
          aspectRatio="aspect-[16/9]"
          category={game.genre}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171B24] via-[#171B24]/30 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
          <Badge variant="in-development" dot size="xs">
            {game.status} • Android
          </Badge>
          <Badge variant="purple" size="xs">
            {game.genre}
          </Badge>
        </div>

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-[#090A0F]/65 backdrop-blur-xs">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B7FF3C] text-[#090A0F] font-heading font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(183,255,60,0.4)] transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-4 h-4" />
            <span>View Details & Screenshots</span>
          </span>
        </div>

        {/* Engine watermark */}
        <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#090A0F]/85 backdrop-blur-md border border-[#232936] text-[11px] font-mono text-[#F5F7FA]">
          <Smartphone className="w-3.5 h-3.5 text-[#B7FF3C]" />
          <span>Android Mobile</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold">
              In Development // Coming Soon
            </span>
            <span className="text-[11px] font-mono text-[#A1A8B5]">
              {game.screenshots?.length || 4} Screenshots
            </span>
          </div>

          <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#F5F7FA] mb-2.5 group-hover:text-[#B7FF3C] transition-colors">
            {game.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed line-clamp-3 mb-5">
            {game.shortDesc}
          </p>

          {/* Quick Telemetry Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#11141B] border border-[#232936] text-[#F5F7FA] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B7FF3C]" />
              60 FPS Mobile
            </span>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#11141B] border border-[#232936] text-[#A1A8B5]">
              Sound-Reactive AI
            </span>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#11141B] border border-[#232936] text-[#A1A8B5]">
              Occult Puzzles
            </span>
          </div>
        </div>

        {/* Card Footer CTA */}
        <div className="pt-4 border-t border-[#232936] flex items-center justify-between">
          <span className="text-xs font-mono text-[#A1A8B5]">
            Target: <span className="text-white font-semibold">Android Devices</span>
          </span>

          <div className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#B7FF3C] group-hover:text-[#C6FF59] transition-colors">
            <span>Open Showcase</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
