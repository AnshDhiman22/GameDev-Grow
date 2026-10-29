import React, { useState } from 'react';
import { ShoppingCart, Briefcase, Sparkles, ArrowRight, Clock, Box, Layers, CheckCircle2, Terminal, ShieldCheck } from 'lucide-react';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';

// Reusable Creative Gaming Sticker Component (Matching About, Tools & Home styling)
function Sticker({ children, variant = 'lime', rotate = '-rotate-2', className = '' }) {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/50 text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.2)]',
    purple: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]',
    amber: 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]',
    emerald: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed font-mono text-[11px] font-bold tracking-wider uppercase select-none transition-all duration-300 hover:rotate-0 hover:scale-105 backdrop-blur-md ${rotate} ${variantStyles[variant] || variantStyles.lime} ${className}`}
    >
      {children}
    </span>
  );
}

export default function Assets() {
  // Two primary options requested: 'our-assets' vs 'client-assets'
  const [mainTab, setMainTab] = useState('our-assets');

  return (
    <div className="pt-24 pb-20 bg-[#090A0F] text-[#F5F7FA]">
      
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#232936]">
        {/* Ambient background glows */}
        <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[#B7FF3C]/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Top Stickers Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <Badge variant="lime" dot size="sm">
              3D Game Asset Repository & Client Works
            </Badge>
            <Sticker variant="purple" rotate="-rotate-2">
              ✦ GAME-READY 3D ASSETS
            </Sticker>
            <Sticker variant="cyan" rotate="rotate-3">
              🛒 UNITY & ASSET STORES
            </Sticker>
            <Sticker variant="amber" rotate="-rotate-1">
              🤝 BESPOKE CLIENT COMMISSIONS
            </Sticker>
          </div>

          {/* Main Hero Heading */}
          <div className="space-y-1 mb-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#B7FF3C] block font-semibold">
              // 3D MODEL REPOSITORY & PRODUCTION WORKS
            </span>
            <h1 className="font-heading text-3xl min-[380px]:text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-[#F5F7FA] leading-[1.05]">
              Assets &{' '}
              <span className="text-gradient-lime drop-shadow-[0_0_20px_rgba(183,255,60,0.45)]">
                Creations.
              </span>
            </h1>
          </div>

          <p className="mt-4 text-base sm:text-xl text-[#A1A8B5] max-w-2xl mx-auto leading-relaxed font-sans">
            Explore our ready-to-use 3D models available for purchase and download on the Unity Asset Store, or discover bespoke game assets crafted for our client studios.
          </p>

          {/* TWO PRIMARY OPTIONS: Our Assets vs Client Assets Made By Us */}
          <div className="mt-8 sm:mt-10 inline-flex flex-col sm:flex-row items-stretch sm:items-center justify-center p-1.5 sm:p-2 rounded-2xl bg-[#11141B] border border-[#232936] shadow-[0_15px_40px_rgba(0,0,0,0.6)] gap-2 w-full sm:w-auto max-w-md sm:max-w-none">
            
            {/* Option 1: Our Assets */}
            <button
              type="button"
              onClick={() => setMainTab('our-assets')}
              className={`relative flex items-center justify-center gap-2.5 px-4 sm:px-8 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-heading font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer w-full sm:w-auto ${
                mainTab === 'our-assets'
                  ? 'bg-[#B7FF3C] text-[#090A0F] shadow-[0_0_25px_rgba(183,255,60,0.45)] scale-[1.01]'
                  : 'text-[#A1A8B5] hover:text-white hover:bg-[#171B24]'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Our Assets</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${mainTab === 'our-assets' ? 'bg-black/20 text-[#090A0F] font-bold' : 'bg-[#171B24] text-[#B7FF3C]'}`}>
                Coming Soon
              </span>
            </button>

            {/* Option 2: Client Assets Made By Us */}
            <button
              type="button"
              onClick={() => setMainTab('client-assets')}
              className={`relative flex items-center justify-center gap-2.5 px-4 sm:px-8 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-heading font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer w-full sm:w-auto ${
                mainTab === 'client-assets'
                  ? 'bg-[#8B5CF6] text-white shadow-[0_0_25px_rgba(139,92,246,0.45)] scale-[1.01]'
                  : 'text-[#A1A8B5] hover:text-white hover:bg-[#171B24]'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Client Assets Made By Us</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${mainTab === 'client-assets' ? 'bg-black/20 text-white font-bold' : 'bg-[#171B24] text-[#8B5CF6]'}`}>
                Coming Soon
              </span>
            </button>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* OPTION 1: OUR ASSETS // COMING SOON DISPLAY                               */}
      {/* ========================================================================= */}
      {mainTab === 'our-assets' && (
        <section className="py-16 sm:py-20 animate-fadeIn">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="relative bg-[#171B24] border border-[#232936] rounded-3xl p-5 sm:p-14 text-center shadow-[0_25px_60px_rgba(0,0,0,0.85)] hover:border-[#B7FF3C]/50 transition-all duration-300 overflow-hidden">
              {/* Top ambient corner glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#B7FF3C]/10 rounded-full blur-[130px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#8B5CF6]/10 rounded-full blur-[130px] pointer-events-none" />

              <div className="relative z-10 space-y-6">
                
                {/* Creative Stickers Row */}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <Sticker variant="amber" rotate="-rotate-2">
                    ⏳ COMING SOON TO UNITY ASSET STORE
                  </Sticker>
                  <Sticker variant="lime" rotate="rotate-2">
                    🛠️ UNDER DEVELOPMENT & PACKAGING
                  </Sticker>
                  <Sticker variant="cyan" rotate="-rotate-1">
                    📦 GAME-READY 3D PACKS
                  </Sticker>
                </div>

                {/* Glowing Center Icon */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#11141B] border border-[#B7FF3C]/40 flex items-center justify-center text-[#B7FF3C] mx-auto shadow-[0_0_30px_rgba(183,255,60,0.25)]">
                  <ShoppingCart className="w-8 h-8 sm:w-10 sm:h-10 animate-pulse text-[#B7FF3C]" />
                </div>

                {/* Headings */}
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#B7FF3C] font-semibold block">
                    // OFFICIAL STUDIO STORE PIPELINE
                  </span>
                  <h2 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
                    Our 3D Assets Are Coming Soon
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#A1A8B5] max-w-2xl mx-auto leading-relaxed font-sans">
                  We are currently packaging, optimizing, and testing our custom 3D asset libraries, modular environment kits, and hero character rigs for public release on the Unity Asset Store and digital marketplaces. Check back soon for the official launch!
                </p>

                {/* Technical Specifications & Readiness Card */}
                <div className="max-w-2xl mx-auto bg-[#11141B]/95 border border-[#232936] rounded-2xl p-5 text-left font-mono text-xs space-y-3 shadow-inner">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#232936]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                      <span className="text-amber-300 font-bold uppercase tracking-wider">
                        Store Deployment Status
                      </span>
                    </div>
                    <span className="text-[#A1A8B5] text-[11px]">Milestone: Packaging & QA</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center pt-1 text-[11px]">
                    <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                      <span className="text-[#A1A8B5] block text-[9px] uppercase">Marketplace</span>
                      <span className="text-[#B7FF3C] font-bold">Unity Store</span>
                    </div>
                    <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                      <span className="text-[#A1A8B5] block text-[9px] uppercase">Quality</span>
                      <span className="text-white font-bold">4K PBR / LODs</span>
                    </div>
                    <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                      <span className="text-[#A1A8B5] block text-[9px] uppercase">Topology</span>
                      <span className="text-[#C4B5FD] font-bold">Clean Quads</span>
                    </div>
                    <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                      <span className="text-[#A1A8B5] block text-[9px] uppercase">Licensing</span>
                      <span className="text-amber-300 font-bold">Commercial</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <Button
                    to="/contact"
                    state={{
                      preselectedService: '3D Modeling',
                      inquirySubject: 'Notification Request: Upcoming 3D Asset Store Launch',
                    }}
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto shadow-[0_0_20px_rgba(183,255,60,0.35)]"
                  >
                    Notify Me When Assets Drop
                  </Button>

                  <Button
                    to="/contact"
                    state={{
                      preselectedService: '3D Modeling',
                      inquirySubject: 'Custom 3D Asset Request',
                    }}
                    variant="outline"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    Need Custom Assets Now?
                  </Button>
                </div>

              </div>
            </div>

          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* OPTION 2: CLIENT ASSETS // COMING SOON DISPLAY                            */}
      {/* ========================================================================= */}
      {mainTab === 'client-assets' && (
        <section className="py-16 sm:py-20 animate-fadeIn">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="relative bg-[#171B24] border border-[#232936] rounded-3xl p-5 sm:p-14 text-center shadow-[0_25px_60px_rgba(0,0,0,0.85)] hover:border-[#8B5CF6]/50 transition-all duration-300 overflow-hidden">
              {/* Top ambient corner glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#8B5CF6]/15 rounded-full blur-[130px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#B7FF3C]/10 rounded-full blur-[130px] pointer-events-none" />

              <div className="relative z-10 space-y-6">
                
                {/* Creative Stickers Row */}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <Sticker variant="purple" rotate="-rotate-2">
                    ⏳ COMING SOON
                  </Sticker>
                  <Sticker variant="cyan" rotate="rotate-2">
                    📂 PORTFOLIO REVEAL IN PROGRESS
                  </Sticker>
                  <Sticker variant="amber" rotate="-rotate-1">
                    🤝 BESPOKE CLIENT COMMISSIONS
                  </Sticker>
                </div>

                {/* Glowing Center Icon */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#11141B] border border-[#8B5CF6]/40 flex items-center justify-center text-[#8B5CF6] mx-auto shadow-[0_0_30px_rgba(139,92,246,0.25)]">
                  <Briefcase className="w-8 h-8 sm:w-10 sm:h-10 animate-pulse text-[#C4B5FD]" />
                </div>

                {/* Headings */}
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-semibold block">
                    // STUDIO CLIENT ARCHIVE & CASE STUDIES
                  </span>
                  <h2 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
                    Client Assets Portfolio Coming Soon
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#A1A8B5] max-w-2xl mx-auto leading-relaxed font-sans">
                  We are curating our production portfolio of bespoke 3D characters, weapon suites, and modular environments crafted under custom contract for partner studios and indie teams. Case studies and interactive breakdowns will be published here soon.
                </p>

                {/* Technical Specifications & Readiness Card */}
                <div className="max-w-2xl mx-auto bg-[#11141B]/95 border border-[#232936] rounded-2xl p-5 text-left font-mono text-xs space-y-3 shadow-inner">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#232936]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
                      <span className="text-[#C4B5FD] font-bold uppercase tracking-wider">
                        Production Showcase Status
                      </span>
                    </div>
                    <span className="text-[#A1A8B5] text-[11px]">Milestone: Client Clearances & Renders</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center pt-1 text-[11px]">
                    <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                      <span className="text-[#A1A8B5] block text-[9px] uppercase">Services</span>
                      <span className="text-[#B7FF3C] font-bold">Characters & Kits</span>
                    </div>
                    <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                      <span className="text-[#A1A8B5] block text-[9px] uppercase">Engines</span>
                      <span className="text-white font-bold">Unreal & Unity</span>
                    </div>
                    <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                      <span className="text-[#A1A8B5] block text-[9px] uppercase">Contract</span>
                      <span className="text-[#C4B5FD] font-bold">Strict NDA</span>
                    </div>
                    <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                      <span className="text-[#A1A8B5] block text-[9px] uppercase">Delivery</span>
                      <span className="text-amber-300 font-bold">Sprint Cycles</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <Button
                    to="/contact"
                    state={{
                      preselectedService: '3D Modeling',
                      inquirySubject: 'Custom 3D Asset Commission Inquiry',
                    }}
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                  >
                    Commission Custom 3D Assets
                  </Button>

                  <Button
                    to="/contact"
                    state={{
                      preselectedService: 'Game Development',
                      inquirySubject: 'Full Game Co-Development Inquiry',
                    }}
                    variant="outline"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    Discuss Full Game Project
                  </Button>
                </div>

              </div>
            </div>

          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* STUDIO COMMISSION & CUSTOM ASSETS CTA BANNER                             */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#11141B] border-t border-[#232936] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#B7FF3C]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171B24] border border-[#232936] text-xs font-mono text-[#B7FF3C]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CUSTOM 3D ASSET COMMISSIONS</span>
          </div>

          <h2 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
            Need Custom 3D Assets For Your Game?
          </h2>

          <p className="text-[#A1A8B5] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans">
            Whether you need low-poly mobile props, stylized animated creatures, or photorealistic Nanite-ready hero characters, our studio pipeline delivers clean topology, PBR textures, and engine-ready rigs tailored to your deadline.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
            <Button
              to="/contact"
              state={{
                preselectedService: '3D Modeling',
                inquirySubject: 'Custom 3D Asset Commission Inquiry',
              }}
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              className="w-full sm:w-auto shadow-[0_0_25px_rgba(183,255,60,0.35)]"
            >
              Commission Custom 3D Assets
            </Button>

            <Button
              to="/contact"
              state={{
                preselectedService: 'Game Development',
                inquirySubject: 'Full Game Co-Development Inquiry',
              }}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              Discuss Full Project
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
