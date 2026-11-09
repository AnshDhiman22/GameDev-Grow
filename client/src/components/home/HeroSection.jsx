import React from 'react';
import { ArrowRight, Sparkles, Box, ShieldCheck, Zap, Layers, Play } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import HeroCanvas from '../3d/HeroCanvas';
import { siteConfig } from '../../data/siteConfig';

// Reusable Creative Gaming Sticker Component
function Sticker({ children, variant = 'lime', rotate = '-rotate-2', className = '' }) {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/50 text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.2)]',
    purple: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border border-dashed font-mono text-[10px] font-bold tracking-wider uppercase select-none transition-all duration-300 hover:rotate-0 hover:scale-105 backdrop-blur-md ${rotate} ${variantStyles[variant] || variantStyles.lime} ${className}`}
    >
      {children}
    </span>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#090A0F]">
      {/* 3D Interactive Three.js Wireframe Canvas */}
      <HeroCanvas />

      {/* Ambient background gradients and grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#B7FF3C]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-[#8B5CF6]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Studio Availability Badge */}
            <div className="inline-flex items-center gap-2">
              <Badge variant="lime" dot size="sm">
                Game Dev Studio • Available For Work
              </Badge>
              <span className="hidden sm:inline-block text-xs font-mono text-[#A1A8B5]">
                {siteConfig.availabilityStatus}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-3xl min-[400px]:text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase leading-[1.05] text-[#F5F7FA]">
              We Build Worlds.{' '}
              <span className="text-gradient-lime block mt-1">
                You Imagine Them.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg lg:text-xl text-[#A1A8B5] max-w-2xl leading-relaxed font-sans">
              GameDev Grow is an independent game dev studio available for work. From game-ready 3D assets to complete interactive gameplay systems, we help indie developers and creators turn ambitious ideas into reality.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Button
                to="/games"
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                className="w-full sm:w-auto shadow-[0_0_25px_rgba(183,255,60,0.4)]"
              >
                Explore Our Work
              </Button>
              <Button
                to="/contact"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Start a Project
              </Button>
            </div>

            {/* Quick Engine Badges */}
            <div className="pt-6 border-t border-[#232936] flex flex-wrap items-center gap-3 sm:gap-6 text-xs font-mono text-[#A1A8B5]">
              <span className="text-[#F5F7FA] font-semibold uppercase tracking-wider">Engine Native:</span>
              <span className="flex items-center gap-1.5 hover:text-[#B7FF3C] transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" /> Unreal Engine 5 (Nanite/Lumen)
              </span>
              <span className="flex items-center gap-1.5 hover:text-[#B7FF3C] transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B7FF3C]" /> Unity (URP / HDRP)
              </span>
              <span className="flex items-center gap-1.5 hover:text-[#B7FF3C] transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4B5FD]" /> Godot 4
              </span>
            </div>
          </div>

          {/* Right Column: Floating 3D Tech Card Composition */}
          <div className="lg:col-span-5 relative hidden lg:block">
            
            {/* Top Floating Stickers */}
            <div className="absolute -top-6 -right-2 z-20 flex items-center gap-2">
              <Sticker variant="lime" rotate="rotate-3" className="shadow-2xl">
                ⚡ 60 FPS ENGINE-READY
              </Sticker>
              <Sticker variant="purple" rotate="-rotate-2">
                ✦ 4K ORM PACKED
              </Sticker>
            </div>

            {/* Hero Main Asset Card */}
            <div className="relative bg-[#171B24]/90 backdrop-blur-xl border border-[#232936] rounded-3xl p-6 shadow-[0_25px_60px_rgba(0,0,0,0.85)] hover:border-[#B7FF3C]/50 transition-all duration-500">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#232936]">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-[#B7FF3C] animate-pulse" />
                  <span className="font-heading font-bold text-sm tracking-wide text-white uppercase">
                    Titan Core // Asset Spec
                  </span>
                </div>
                <Badge variant="purple" size="xs">
                  Production Verified
                </Badge>
              </div>

              {/* Cinematic Preview Image */}
              <div className="my-4 relative rounded-xl overflow-hidden aspect-[16/10] border border-[#232936]">
                <img
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
                  alt="3D Game Asset Showcase"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11141B] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white">
                  <span>Shader: PBR Metallic-Roughness</span>
                  <span className="text-[#B7FF3C]">4K ORM Packed</span>
                </div>
              </div>

              {/* Technical Telemetry Grid */}
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                <div className="bg-[#11141B] p-2.5 rounded-lg border border-[#232936]">
                  <span className="text-[#A1A8B5] block text-[10px]">POLYCOUNT</span>
                  <span className="text-[#B7FF3C] font-bold">42,500 Tris</span>
                </div>
                <div className="bg-[#11141B] p-2.5 rounded-lg border border-[#232936]">
                  <span className="text-[#A1A8B5] block text-[10px]">LOD STAGES</span>
                  <span className="text-white font-bold">4 Tiers</span>
                </div>
                <div className="bg-[#11141B] p-2.5 rounded-lg border border-[#232936]">
                  <span className="text-[#A1A8B5] block text-[10px]">COLLISION</span>
                  <span className="text-[#8B5CF6] font-bold">UCX Ready</span>
                </div>
              </div>
            </div>

            {/* Floating Wireframe Spec Pill */}
            <div className="absolute -top-6 -left-8 bg-[#11141B]/95 border border-[#B7FF3C]/40 rounded-xl p-3 shadow-xl backdrop-blur-md flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="w-8 h-8 rounded-lg bg-[#B7FF3C]/10 flex items-center justify-center text-[#B7FF3C]">
                <Box className="w-4 h-4" />
              </div>
              <div className="text-xs font-mono">
                <span className="text-white font-bold block">Engine Ready FBX</span>
                <span className="text-[#A1A8B5] text-[10px]">Clean Quad Topology</span>
              </div>
            </div>

            {/* Floating Sprints Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#11141B]/95 border border-[#8B5CF6]/40 rounded-xl p-3 shadow-xl backdrop-blur-md flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#8B5CF6]/15 flex items-center justify-center text-[#8B5CF6]">
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-xs font-mono">
                <span className="text-white font-bold block">Sprint-Based</span>
                <span className="text-[#A1A8B5] text-[10px]">Transparent Milestones</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
