import React from 'react';
import { Box, Eye, ExternalLink, ArrowUpRight, CheckCircle2, ShoppingCart, Briefcase, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageWithFallback from '../common/ImageWithFallback';
import Badge from '../common/Badge';

export default function AssetCard({ asset, onSelect }) {
  const isClient = asset.isClientAsset;

  return (
    <div
      onClick={() => onSelect(asset)}
      className="group relative bg-[#171B24] border border-[#232936] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#B7FF3C]/50 hover:shadow-[0_16px_40px_rgba(0,0,0,0.75)] hover:-translate-y-1 flex flex-col justify-between"
    >
      {/* Preview Image Stage */}
      <div className="relative">
        <ImageWithFallback
          src={asset.previewImage}
          alt={asset.title}
          aspectRatio="aspect-square sm:aspect-[4/3]"
          category={asset.category}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171B24] via-transparent to-transparent opacity-90" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          {isClient ? (
            <Badge variant="purple" size="xs">
              Client Project
            </Badge>
          ) : (
            <Badge variant="purple" size="xs">
              {asset.category}
            </Badge>
          )}

          {/* Price or Delivery Badge */}
          {isClient ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
              <CheckCircle2 className="w-3 h-3" />
              {asset.status || 'Delivered'}
            </span>
          ) : (
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                asset.isFree
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.25)]'
                  : 'bg-[#B7FF3C]/15 border-[#B7FF3C]/40 text-[#B7FF3C] shadow-[0_0_12px_rgba(183,255,60,0.25)]'
              }`}
            >
              {asset.price || '$19.99'}
            </span>
          )}
        </div>

        {/* 3D Inspect Hover Indicator */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#090A0F]/65 backdrop-blur-xs">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B7FF3C] text-[#090A0F] font-heading font-extrabold text-xs uppercase tracking-wide shadow-[0_0_20px_rgba(183,255,60,0.4)] transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Box className="w-4 h-4" />
            <span>Inspect 3D Model</span>
          </span>
        </div>
      </div>

      {/* Card Body Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Header Subtitle: Client Name or Art Style */}
          <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A8B5] mb-1.5">
            {isClient ? (
              <span className="text-[#C4B5FD] font-semibold truncate">
                Client: {asset.clientName}
              </span>
            ) : (
              <span className="text-[#A1A8B5] truncate">
                {asset.artStyle}
              </span>
            )}

            {!isClient && asset.storeBadge && (
              <span className="text-[10px] text-[#B7FF3C] font-mono px-2 py-0.5 rounded bg-[#11141B] border border-[#232936] shrink-0 ml-2">
                {asset.storeBadge}
              </span>
            )}
          </div>

          <h3 className="font-heading text-lg font-bold text-[#F5F7FA] mb-2 group-hover:text-[#B7FF3C] transition-colors line-clamp-1">
            {asset.title}
          </h3>

          <p className="text-xs text-[#A1A8B5] line-clamp-2 leading-relaxed mb-3">
            {asset.description}
          </p>

          {/* Quick Technical Specs Pill Row */}
          <div className="bg-[#11141B] border border-[#232936] rounded-xl p-2.5 text-[11px] font-mono space-y-1 text-[#A1A8B5]">
            <div className="flex justify-between items-center">
              <span>Geometry:</span>
              <span className="text-white font-medium">{asset.polyCount?.split('|')?.[0]?.trim() || 'Game Ready'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Target:</span>
              <span className="text-[#B7FF3C] truncate max-w-[170px] text-right">
                {asset.engineCompatibility?.split('&')?.[0]?.trim() || 'Unity / Unreal'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons Section */}
        <div className="pt-3 border-t border-[#232936] flex items-center gap-2">
          {/* Option A: Our Assets - Buy / Redirect to Store Button */}
          {!isClient && asset.storeUrl && (
            <a
              href={asset.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#B7FF3C] text-[#090A0F] font-heading font-extrabold text-xs uppercase tracking-wider hover:bg-[#a6ec31] shadow-[0_0_15px_rgba(183,255,60,0.3)] transition-all cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{asset.isFree ? 'Get Free' : `Buy (${asset.price})`}</span>
              <ExternalLink className="w-3 h-3 ml-0.5" />
            </a>
          )}

          {/* Option B: Client Assets - Commission Similar Button */}
          {isClient && (
            <Link
              to="/contact"
              state={{
                preselectedService: '3D Modeling',
                inquirySubject: `Custom 3D Asset Inquiry: Similar to ${asset.title}`,
              }}
              onClick={(e) => e.stopPropagation()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#8B5CF6] text-white font-heading font-extrabold text-xs uppercase tracking-wider hover:bg-[#7c3aed] shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Commission</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
            </Link>
          )}

          {/* 3D Inspect Quick Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(asset);
            }}
            className="px-3 py-2 rounded-xl bg-[#11141B] border border-[#232936] text-xs font-mono text-[#A1A8B5] hover:text-white hover:border-[#B7FF3C]/50 transition-colors inline-flex items-center gap-1 cursor-pointer shrink-0"
            title="Inspect 3D Geometry"
          >
            <Box className="w-3.5 h-3.5 text-[#B7FF3C]" />
            <span className="hidden sm:inline">3D</span>
          </button>
        </div>
      </div>
    </div>
  );
}
