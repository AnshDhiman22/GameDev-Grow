import React from 'react';
import { Layers, ArrowRight, Sparkles, CheckCircle2, Box } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { Interactive3DVoxelIslandSVG } from '../interactive/GamingSvgDecals';

// Reusable Creative Gaming Sticker Component
function Sticker({ children, variant = 'lime', rotate = '-rotate-2', className = '' }) {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/50 text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.2)]',
    purple: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed font-mono text-[11px] font-bold tracking-wider uppercase select-none transition-all duration-300 hover:rotate-0 hover:scale-105 backdrop-blur-md ${rotate} ${variantStyles[variant] || variantStyles.lime} ${className}`}
    >
      {children}
    </span>
  );
}

export default function InteractiveGamingLabSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#090A0F] relative overflow-hidden border-t border-[#232936]">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[400px] bg-[#B7FF3C]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[350px] bg-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4">
            <Badge variant="lime" dot size="sm">
              Interactive 3D Level Engineering
            </Badge>
            <Sticker variant="purple" rotate="-rotate-2">
              ✦ ISOMETRIC VOXEL CHUNKS
            </Sticker>
            <Sticker variant="cyan" rotate="rotate-2">
              ⚡ LIVE LAYER TOGGLES
            </Sticker>
          </div>

          <h2 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#F5F7FA] leading-tight">
            Interactive 3D //{' '}
            <span className="text-gradient-lime drop-shadow-[0_0_20px_rgba(183,255,60,0.45)]">
              Voxel World Lab.
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#A1A8B5] leading-relaxed font-sans">
            Inspect our modular isometric level geometry, collision boundaries, and navmesh pathfinding grid in real time.
          </p>
        </div>

        {/* ISOMETRIC VOXEL WORLD SHOWCASE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#171B24] border border-[#232936] rounded-3xl p-4 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
          
          {/* Left 7 Cols: The Interactive 3D Voxel World SVG */}
          <div className="lg:col-span-7">
            <Interactive3DVoxelIslandSVG />
          </div>

          {/* Right 5 Cols: Level Design Specs & Controls */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#06B6D4] uppercase font-bold">
              <Layers className="w-4 h-4" />
              <span>Modular Level Design Pipeline</span>
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase text-white">
              Isometric & Modular Environments
            </h3>

            <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
              We build grid-snapped modular kits and diorama chunks engineered for rapid level assembly. Toggle the <strong>Collision</strong> and <strong>Navmesh</strong> layers on the left to inspect passability and physics bounding geometry.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-1">
              <div className="bg-[#11141B] p-3 rounded-xl border border-[#232936]">
                <span className="text-[#A1A8B5] block text-[10px]">GRID SYSTEM</span>
                <span className="text-white font-bold">1m / 2m Snapping</span>
              </div>
              <div className="bg-[#11141B] p-3 rounded-xl border border-[#232936]">
                <span className="text-[#A1A8B5] block text-[10px]">TEXTURE TEXEL</span>
                <span className="text-[#B7FF3C] font-bold">10.24 px/cm</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 text-xs font-mono text-[#F5F7FA]">
              <div className="p-2.5 rounded-xl bg-[#11141B] border border-[#232936] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#B7FF3C] shrink-0" />
                <span>Custom Simplified UCX Collision Meshes</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#11141B] border border-[#232936] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#B7FF3C] shrink-0" />
                <span>Zero Lightmap Seams / Clean Lightmap UVs</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                to="/contact"
                state={{ preselectedService: 'Environment & World Design' }}
                variant="primary"
                size="md"
                icon={ArrowRight}
                iconPosition="right"
                className="w-full shadow-[0_0_20px_rgba(183,255,60,0.3)]"
              >
                Request Level Graybox Quote
              </Button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
