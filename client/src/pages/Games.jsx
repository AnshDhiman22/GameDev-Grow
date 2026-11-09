import React, { useState } from 'react';
import { Smartphone, ShieldAlert, Key, Volume2, Cpu, ArrowRight, Play, CheckCircle2, Sparkles, Layers, SlidersHorizontal, Gamepad2, Eye, Flame, Skull, Radio, Lock } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import GameCard from '../components/cards/GameCard';
import GameDetailsModal from '../components/games/GameDetailsModal';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import { games } from '../data/games';

// Reusable Creative Gaming Sticker Component (Matching About & Tools Page)
function Sticker({ children, variant = 'lime', rotate = '-rotate-2', className = '' }) {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/50 text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.2)]',
    purple: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]',
    amber: 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]',
    rose: 'bg-rose-500/15 border-rose-500/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.25)]',
    crimson: 'bg-red-950/40 border-red-500/50 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.25)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed font-mono text-[11px] font-bold tracking-wider uppercase select-none transition-all duration-300 hover:rotate-0 hover:scale-105 backdrop-blur-md ${rotate} ${variantStyles[variant] || variantStyles.lime} ${className}`}
    >
      {children}
    </span>
  );
}

// Custom Occult Glyph SVG Background Decal
function OccultGlyphSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
    >
      {/* Outer concentric dashed circles */}
      <circle cx="100" cy="100" r="90" stroke="#FF4444" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.4" />
      <circle cx="100" cy="100" r="82" stroke="#8B5CF6" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="100" cy="100" r="64" stroke="#B7FF3C" strokeWidth="1.5" strokeOpacity="0.35" />
      
      {/* Occult Triangles & Inverted Star Geometric Lattice */}
      <polygon points="100,20 178,155 22,155" stroke="#FF4444" strokeWidth="1.2" strokeOpacity="0.35" />
      <polygon points="100,180 22,45 178,45" stroke="#8B5CF6" strokeWidth="1.2" strokeOpacity="0.35" />
      
      {/* Central Runes and Node points */}
      <circle cx="100" cy="100" r="14" stroke="#B7FF3C" strokeWidth="1.8" strokeOpacity="0.5" fill="#11141B" fillOpacity="0.6" />
      <circle cx="100" cy="100" r="4" fill="#FF4444" />
      <circle cx="100" cy="20" r="3" fill="#B7FF3C" />
      <circle cx="178" cy="155" r="3" fill="#8B5CF6" />
      <circle cx="22" cy="155" r="3" fill="#8B5CF6" />
    </svg>
  );
}

// Custom Android Robot SVG Decal
function AndroidRobotSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v6c0 .83.67 1.5 1.5 1.5S5 16.33 5 15.5v-6C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5zm-4.97-4.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.85 2.23 12.95 2 12 2c-.96 0-1.86.23-2.66.63L7.85 1.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.31 1.3C6.72 4.26 5.51 6.01 5.25 8h13.5c-.26-1.99-1.47-3.74-3.22-4.84zM9 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
    </svg>
  );
}

// Soundwave Audio Frequency SVG Visualizer
function SoundwaveSVG({ className = '' }) {
  return (
    <svg viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="2" y="6" width="2" height="4" rx="1" fill="#B7FF3C" className="animate-pulse" />
      <rect x="7" y="3" width="2" height="10" rx="1" fill="#B7FF3C" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
      <rect x="12" y="1" width="2" height="14" rx="1" fill="#8B5CF6" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
      <rect x="17" y="5" width="2" height="6" rx="1" fill="#8B5CF6" className="animate-pulse" style={{ animationDelay: '0.1s' }} />
      <rect x="22" y="2" width="2" height="12" rx="1" fill="#FF4444" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
      <rect x="27" y="6" width="2" height="4" rx="1" fill="#FF4444" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
      <rect x="32" y="3" width="2" height="10" rx="1" fill="#B7FF3C" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
      <rect x="37" y="1" width="2" height="14" rx="1" fill="#8B5CF6" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
      <rect x="42" y="5" width="2" height="6" rx="1" fill="#B7FF3C" className="animate-pulse" style={{ animationDelay: '0.15s' }} />
    </svg>
  );
}

export default function Games() {
  const [selectedGame, setSelectedGame] = useState(null);
  const darkestRitual = games[0]; // Our launched game

  return (
    <div className="pt-24 pb-20 bg-[#090A0F] text-[#F5F7FA] relative overflow-hidden">
      <SEO
        title="Our Games | Darkest Ritual Mobile Horror Game | GameDev Grow"
        description="Discover games created by GameDev Grow studio. Featuring Darkest Ritual, our flagship 3D horror escape game for Android. High-performance 60 FPS mobile gaming."
        keywords="Darkest Ritual, GameDev Grow games, indie game studio, Android horror game, mobile horror escape, Unity game dev, 60 fps game"
        canonicalPath="/games"
      />
      {/* Background Occult Glyph Watermarks */}
      <OccultGlyphSVG className="absolute -top-16 -right-16 w-[450px] h-[450px] opacity-15" />
      <OccultGlyphSVG className="absolute bottom-1/3 -left-24 w-[500px] h-[500px] opacity-10" />

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#232936]">
        {/* Background ambient lighting */}
        <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-red-950/30 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#B7FF3C]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Top Stickers Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4">
            <Badge variant="in-development" dot size="sm">
              Under Development
            </Badge>
            <Sticker variant="rose" rotate="-rotate-2">
              <Skull className="w-3.5 h-3.5" />
              <span>SURVIVAL HORROR ESCAPE</span>
            </Sticker>
            <Sticker variant="amber" rotate="rotate-2">
              <AndroidRobotSVG className="w-3.5 h-3.5" />
              <span>COMING SOON TO ANDROID</span>
            </Sticker>
            <Sticker variant="cyan" rotate="-rotate-1">
              <span>⚡ 60 FPS MOBILE</span>
            </Sticker>
          </div>

          {/* Heading with Gradient & Glowing Drop-Shadow */}
          <div className="space-y-1 mb-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#B7FF3C] block font-semibold">
              // GAME DEV PRODUCTION // TITLE_01
            </span>
            <h1 className="font-heading text-3xl min-[380px]:text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-[#F5F7FA] leading-[1.05]">
              Darkest{' '}
              <span className="text-gradient-lime drop-shadow-[0_0_20px_rgba(183,255,60,0.5)]">
                Ritual.
              </span>
            </h1>
          </div>

          <p className="mt-4 text-base sm:text-xl text-[#A1A8B5] max-w-2xl mx-auto leading-relaxed font-sans">
            Explore our studio's premier released horror title. Click on the game card to inspect the full lore synopsis, in-game screenshot gallery, and mobile technical telemetry.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Sticker variant="purple" rotate="-rotate-2">
              <SoundwaveSVG className="w-8 h-3 text-[#C4B5FD]" />
              <span>BINAURAL 3D SPATIAL AUDIO</span>
            </Sticker>
            <Sticker variant="amber" rotate="rotate-2">
              <Lock className="w-3 h-3 text-amber-300" />
              <span>TACTILE OCCULT PUZZLES</span>
            </Sticker>
          </div>
        </div>
      </section>

      {/* Card Showcase Section with Decorative Stamps & SVGs */}
      <section className="py-14 sm:py-20 bg-[#11141B] border-b border-[#232936] relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Card Header Label Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-[#232936]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-[#B7FF3C] uppercase tracking-wider font-semibold">
                  Official Released Title
                </span>
                <Sticker variant="rose" rotate="-rotate-1" className="text-[10px] py-0.5 px-2">
                  🔥 PLAYABLE ON ANDROID
                </Sticker>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-white">
                Darkest Ritual Showcase
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#A1A8B5] hidden sm:inline">
                Tap card to inspect:
              </span>
              <Badge variant="lime" size="xs">
                Interactive Showcase
              </Badge>
            </div>
          </div>

          {/* Central Showcase Card with Floating Decal Stickers */}
          <div className="relative max-w-2xl mx-auto">
            
            {/* Top Right Floating Sticker Stamp */}
            <div className="absolute -top-4 -right-3 z-20">
              <Sticker variant="amber" rotate="rotate-3" className="shadow-2xl">
                <AndroidRobotSVG className="w-3.5 h-3.5" />
                <span>COMING SOON TO GOOGLE PLAY</span>
              </Sticker>
            </div>

            {/* Bottom Left Floating Sticker Stamp */}
            <div className="absolute -bottom-4 -left-3 z-20">
              <Sticker variant="purple" rotate="-rotate-3" className="shadow-2xl">
                💀 SOUND-REACTIVE AI
              </Sticker>
            </div>

            {/* The GameCard */}
            {darkestRitual && (
              <GameCard
                game={darkestRitual}
                onSelect={(game) => setSelectedGame(game)}
              />
            )}
          </div>

          {/* Helper Note with Micro-Glyph */}
          <div className="flex items-center justify-center gap-2 text-center text-xs font-mono text-[#A1A8B5] mt-8">
            <Sparkles className="w-3.5 h-3.5 text-[#B7FF3C]" />
            <span>Click on the game card above to view story premise, screenshot carousel, and mobile specs.</span>
          </div>

        </div>
      </section>

      {/* Studio Development & Engineering Pillars with SVGs */}
      <section className="py-16 sm:py-24 bg-[#090A0F] border-b border-[#232936] relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <SectionHeading
            badge="MOBILE HORROR ENGINEERING"
            title="HOW WE BUILT DARKEST RITUAL"
            subtitle="Engineered for High Tension, Immersion & Fluid Touch Controls"
            description="Our studio manages the entire game creation pipeline, from concept mechanics and level grayboxing to optimized Android deployment."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-10">
            
            {/* Pillar 1: AI */}
            <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-7 hover:border-red-500/50 hover:shadow-[0_10px_30px_rgba(239,68,68,0.15)] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#11141B] border border-red-500/30 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <Sticker variant="rose" rotate="-rotate-2" className="text-[10px] py-0.5">
                    💀 ENTITY AI
                  </Sticker>
                </div>

                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-mono text-red-400">SYS::HEARING_PERCEPTION</span>
                  <SoundwaveSVG className="w-6 h-2.5" />
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                  Sound-Reactive AI
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
                  Custom hearing perception algorithm where the demonic entity reacts dynamically to footstep velocity, dropped objects, and creaky floorboards.
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#232936] text-[11px] font-mono text-red-400 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Real-Time Acoustic Traversal</span>
              </div>
            </div>

            {/* Pillar 2: Occult Puzzles */}
            <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-7 hover:border-[#B7FF3C]/50 hover:shadow-[0_10px_30px_rgba(183,255,60,0.15)] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#11141B] border border-[#B7FF3C]/30 flex items-center justify-center text-[#B7FF3C] group-hover:scale-110 transition-transform">
                    <Key className="w-6 h-6" />
                  </div>
                  <Sticker variant="lime" rotate="rotate-2" className="text-[10px] py-0.5">
                    🧩 OCCULT LOCKS
                  </Sticker>
                </div>

                <span className="text-[10px] font-mono text-[#B7FF3C] block mb-1.5">
                  SYS::RUNE_DECRYPTION
                </span>

                <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-[#B7FF3C] transition-colors">
                  Occult Puzzle Design
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
                  Multi-tier room-escape mechanics including rune translation, hidden talismans, and environment lock-and-key puzzles designed for tactile mobile interaction.
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#232936] text-[11px] font-mono text-[#B7FF3C] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Tactile Mobile Interactions</span>
              </div>
            </div>

            {/* Pillar 3: 60 FPS Mobile Pipeline */}
            <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-7 hover:border-[#8B5CF6]/50 hover:shadow-[0_10px_30px_rgba(139,92,246,0.15)] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#11141B] border border-[#8B5CF6]/30 flex items-center justify-center text-[#8B5CF6] group-hover:scale-110 transition-transform">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <Sticker variant="purple" rotate="-rotate-1" className="text-[10px] py-0.5">
                    ⚡ 60 FPS LOCKED
                  </Sticker>
                </div>

                <span className="text-[10px] font-mono text-[#C4B5FD] block mb-1.5">
                  SYS::URP_MOBILE_SHADERS
                </span>

                <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-[#8B5CF6] transition-colors">
                  60 FPS Mobile Pipeline
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
                  Universal Render Pipeline with baked ambient occlusion, simplified collision geometry, and memory management tuned for smooth Android performance.
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#232936] text-[11px] font-mono text-[#8B5CF6] flex items-center gap-1.5">
                <AndroidRobotSVG className="w-3.5 h-3.5 text-emerald-400" />
                <span>Calibrated for Android Devices</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Collaboration Call to Action with Tilted Stickers */}
      <section className="py-16 sm:py-24 bg-[#11141B] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#B7FF3C]/10 via-red-950/20 to-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <Sticker variant="lime" rotate="-rotate-3">
              🚀 GAME PRODUCTION OPEN
            </Sticker>
            <Sticker variant="rose" rotate="rotate-2">
              💀 MOBILE HORROR EXPERTS
            </Sticker>
          </div>

          <h2 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl font-extrabold uppercase text-white mb-4">
            Have a Game Idea or Need Development Support?{' '}
            <span className="text-gradient-lime block mt-1">
              Let's Build It.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#A1A8B5] max-w-xl mx-auto mb-8 leading-relaxed font-sans">
            We partner with indie developers and gaming companies to build custom 3D models, game mechanics, and complete mobile or desktop titles.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button
              to="/contact"
              state={{
                preselectedService: 'Game Development',
                inquirySubject: `Game Development Collaboration`,
              }}
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              className="w-full sm:w-auto shadow-[0_0_25px_rgba(183,255,60,0.4)]"
            >
              Discuss Your Project
            </Button>
            <Button
              to="/assets"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Browse 3D Assets
            </Button>
          </div>
        </div>
      </section>

      {/* Game Details & Screenshots Modal */}
      {selectedGame && (
        <GameDetailsModal
          game={selectedGame}
          isOpen={!!selectedGame}
          onClose={() => setSelectedGame(null)}
        />
      )}
    </div>
  );
}
