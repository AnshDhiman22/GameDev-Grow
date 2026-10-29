import React, { useState } from 'react';
import { ArrowRight, Smartphone, ShieldAlert, Key, Volume2, Cpu, Play, Sparkles, CheckCircle2, Eye, Flame, Layers } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import GameDetailsModal from '../games/GameDetailsModal';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { games } from '../../data/games';

// Reusable Creative Gaming Sticker Component
function Sticker({ children, variant = 'lime', rotate = '-rotate-2', className = '' }) {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/50 text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.2)]',
    purple: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]',
    amber: 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]',
    rose: 'bg-rose-500/10 border-rose-500/40 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.2)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed font-mono text-[11px] font-bold tracking-wider uppercase select-none transition-all duration-300 hover:rotate-0 hover:scale-105 backdrop-blur-md ${rotate} ${variantStyles[variant] || variantStyles.lime} ${className}`}
    >
      {children}
    </span>
  );
}

export default function FeaturedGamesSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);

  const darkestRitual = games[0]; // Our launched game
  if (!darkestRitual) return null;

  const screenshots = darkestRitual.screenshots || [];
  const currentPreview = screenshots[activePreviewIndex] || {
    url: darkestRitual.coverImage,
    title: darkestRitual.title,
    caption: darkestRitual.shortDesc,
  };



  return (
    <section className="py-20 sm:py-28 bg-[#11141B] relative overflow-hidden border-t border-[#232936]">
      {/* Dynamic ambient horror background glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[500px] bg-red-950/25 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[450px] bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header with Stickers & Kicker */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="in-development" dot size="sm">
                Under Development
              </Badge>
              <Sticker variant="rose" rotate="-rotate-2">
                💀 SURVIVAL HORROR
              </Sticker>
              <Sticker variant="amber" rotate="rotate-2">
                ⏳ COMING SOON TO ANDROID
              </Sticker>
              <Sticker variant="cyan" rotate="-rotate-1">
                ⚡ 60 FPS MOBILE
              </Sticker>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#B7FF3C] block font-semibold mb-1">
                // UPCOMING STUDIO TITLE // IN DEVELOPMENT
              </span>
              <h2 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#F5F7FA] leading-tight">
                Our Upcoming Game //{' '}
                <span className="text-gradient-lime drop-shadow-[0_0_20px_rgba(183,255,60,0.45)]">
                  Darkest Ritual
                </span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#A1A8B5] leading-relaxed font-sans">
              Experience GameDev Grow’s flagship mobile horror escape game. Trapped in an ominous occult sanctuary, solve sinister puzzles and evade an entity that hunts your every step.
            </p>
          </div>

          <Button
            to="/games"
            variant="outline"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
            className="shrink-0 self-start lg:self-end shadow-sm"
          >
            Explore Game Page
          </Button>
        </div>

        {/* REDESIGNED CINEMATIC SHOWCASE CONSOLE */}
        <div className="relative bg-[#171B24]/90 border border-[#232936] rounded-3xl p-4 sm:p-8 lg:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] hover:border-[#B7FF3C]/50 transition-all duration-300">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Left 7 Columns: Interactive Screen Stage & Live Screenshot Selector */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Main Screen Preview */}
              <div
                className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#090A0F] border border-[#232936] shadow-2xl group cursor-pointer"
                onClick={() => setIsModalOpen(true)}
              >
                <img
                  src={currentPreview.url}
                  alt={currentPreview.title || darkestRitual.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-transparent to-transparent opacity-80" />

                {/* Floating Corner Stickers on Preview Screen */}
                <div className="absolute top-4 left-4 z-10">
                  <Sticker variant="amber" rotate="-rotate-2" className="shadow-xl">
                    ⏳ COMING SOON
                  </Sticker>
                </div>

                <div className="absolute top-4 right-4 z-10">
                  <Sticker variant="purple" rotate="rotate-2" className="shadow-xl">
                    🛠️ UNDER DEVELOPMENT
                  </Sticker>
                </div>

                {/* Hover Action Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/60 backdrop-blur-xs">
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B7FF3C] text-[#090A0F] font-heading font-extrabold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(183,255,60,0.5)] transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <Play className="w-4 h-4 fill-current" />
                    <span>View Game Details & Screenshots</span>
                  </span>
                </div>

              </div>

              {/* Interactive Screenshot Thumbnails Strip */}
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-[#A1A8B5] uppercase">
                    Preview In-Game Environments:
                  </span>
                  <span className="text-[#B7FF3C]">
                    Scene {activePreviewIndex + 1} of {screenshots.length}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePreviewIndex(idx)}
                      className={`relative aspect-video rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer ${
                        activePreviewIndex === idx
                          ? 'border-[#B7FF3C] shadow-[0_0_12px_rgba(183,255,60,0.4)] scale-105'
                          : 'border-[#232936] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={shot.url}
                        alt={shot.title}
                        className="w-full h-full object-cover"
                      />
                      {activePreviewIndex === idx && (
                        <div className="absolute inset-0 border-2 border-[#B7FF3C] rounded-xl pointer-events-none" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stylish Coming Soon & Under Development Feature Card */}
              <div className="bg-[#11141B]/95 border border-[#232936] rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-xl hover:border-amber-500/40 transition-colors">
                
                {/* Header Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-[#232936]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                      Status: Under Active Development
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono text-[11px] font-extrabold tracking-wide self-start sm:self-auto shadow-sm">
                    ⏳ COMING SOON TO ANDROID
                  </span>
                </div>

                {/* Milestone Progress */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#F5F7FA] font-semibold">
                      Current Milestone: Alpha 0.8.4 Playtesting
                    </span>
                    <span className="text-amber-400 font-bold">85% Complete</span>
                  </div>

                  {/* Gradient Progress Bar */}
                  <div className="w-full h-2 bg-[#090A0F] rounded-full overflow-hidden border border-[#232936]">
                    <div className="h-full bg-gradient-to-r from-amber-500 via-[#B7FF3C] to-[#8B5CF6] rounded-full w-[85%]" />
                  </div>

                  <div className="flex flex-wrap items-center justify-between text-[10px] font-mono text-[#A1A8B5] pt-0.5">
                    <span>✓ Sound-Reactive AI Engine</span>
                    <span>✓ Occult Puzzle Decryption</span>
                    <span className="text-amber-300 font-semibold">⏳ Closed Beta Registration Soon</span>
                  </div>
                </div>

                {/* Compact Technical Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#232936] text-[11px] font-mono text-center">
                  <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                    <span className="text-[#A1A8B5] block text-[9px] uppercase">Platform</span>
                    <span className="text-amber-300 font-bold">Android 8.0+</span>
                  </div>
                  <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                    <span className="text-[#A1A8B5] block text-[9px] uppercase">Audio</span>
                    <span className="text-[#C4B5FD] font-bold">3D Binaural</span>
                  </div>
                  <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                    <span className="text-[#A1A8B5] block text-[9px] uppercase">Target FPS</span>
                    <span className="text-[#B7FF3C] font-bold">60 FPS URP</span>
                  </div>
                  <div className="bg-[#090A0F] p-2.5 rounded-xl border border-[#232936]">
                    <span className="text-[#A1A8B5] block text-[9px] uppercase">Mode</span>
                    <span className="text-white font-bold">Offline Ready</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right 5 Columns: Game Dossier, Mechanics & Telemetry */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              
              <div>
                {/* Dossier Header */}
                <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-[#232936]">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#B7FF3C] font-semibold">
                    SYS::DEVELOPMENT_DOSSIER // 01
                  </span>
                  <span className="text-xs font-mono text-amber-400 flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    Under Development
                  </span>
                </div>

                <h3 className="font-heading text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mb-3">
                  {darkestRitual.title}
                </h3>

                <p className="text-sm text-[#A1A8B5] leading-relaxed mb-6 font-sans">
                  {darkestRitual.synopsis}
                </p>

                {/* 3 Core Mechanics Cards */}
                <div className="space-y-2.5 mb-6">
                  <div className="flex items-start gap-3 bg-[#11141B] p-3.5 rounded-xl border border-[#232936]">
                    <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="text-white font-bold block">Sound-Reactive Entity AI</span>
                      <span className="text-[#A1A8B5]">The entity hunts by hearing: running footsteps and fallen objects attract it instantly.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-[#11141B] p-3.5 rounded-xl border border-[#232936]">
                    <Key className="w-5 h-5 text-[#B7FF3C] shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="text-white font-bold block">Occult Room Escape Puzzles</span>
                      <span className="text-[#A1A8B5]">Decipher ancient runes and collect sacred talismans to unlock exit routes.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-[#11141B] p-3.5 rounded-xl border border-[#232936]">
                    <Volume2 className="w-5 h-5 text-[#8B5CF6] shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="text-white font-bold block">Binaural 3D Spatial Audio</span>
                      <span className="text-[#A1A8B5]">Listen carefully to locate nearby threats before they strike in the dark.</span>
                    </div>
                  </div>
                </div>

                {/* Mobile Telemetry Grid */}
                <div className="bg-[#11141B] rounded-2xl p-4 border border-[#232936] text-xs font-mono space-y-2 mb-6">
                  <div className="flex justify-between pb-1.5 border-b border-[#232936]">
                    <span className="text-[#A1A8B5]">Target OS:</span>
                    <span className="text-white font-semibold">Android 8.0+</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-[#232936]">
                    <span className="text-[#A1A8B5]">Performance:</span>
                    <span className="text-[#B7FF3C] font-semibold">{darkestRitual.techSpecs.targetFps}</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-[#232936]">
                    <span className="text-[#A1A8B5]">Engine:</span>
                    <span className="text-white">{darkestRitual.engine}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A1A8B5]">Download Size:</span>
                    <span className="text-[#8B5CF6] font-semibold">{darkestRitual.techSpecs.fileSize}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Button
                  onClick={() => setIsModalOpen(true)}
                  variant="primary"
                  size="md"
                  icon={Play}
                  iconPosition="right"
                  className="shadow-[0_0_20px_rgba(183,255,60,0.35)] flex-1"
                >
                  View Details & Screenshots
                </Button>

                <Button
                  to="/games"
                  variant="secondary"
                  size="md"
                  className="flex-1"
                >
                  Full Game Page
                </Button>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Game Details & Screenshots Modal */}
      {isModalOpen && (
        <GameDetailsModal
          game={darkestRitual}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
}
