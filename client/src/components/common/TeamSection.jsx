import React from 'react';
import { Terminal } from 'lucide-react';
import SectionHeading from './SectionHeading';
import TeamCard from '../cards/TeamCard';
import { coreTeamMembers } from '../../data/team';

// Reusable Creative Gaming Sticker
function Sticker({ children, variant = 'lime', rotate = '-rotate-2', className = '' }) {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/50 text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.2)]',
    purple: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]',
    amber: 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed font-mono text-[11px] font-bold tracking-wider uppercase select-none transition-all duration-300 hover:rotate-0 hover:scale-105 backdrop-blur-md ${rotate} ${variantStyles[variant] || variantStyles.lime} ${className}`}
    >
      {children}
    </span>
  );
}

export default function TeamSection({
  id = 'team',
  bg = 'bg-[#11141B]',
  showStickers = true,
  className = '',
}) {
  return (
    <section
      id={id}
      className={`py-20 sm:py-28 ${bg} relative overflow-hidden border-t border-[#232936] ${className}`}
    >
      {/* Tech Grid Background Pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

      {/* Atmospheric Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#B7FF3C]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#8B5CF6]/12 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Stickers */}
        {showStickers && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
            <Sticker variant="lime" rotate="-rotate-2">
              ✦ CORE DEVELOPMENT CREW
            </Sticker>
            <Sticker variant="purple" rotate="rotate-2">
              🎮 100% IN-HOUSE PASSION
            </Sticker>
            <Sticker variant="cyan" rotate="-rotate-1">
              ⚡ LIVE PIPELINE
            </Sticker>
          </div>
        )}

        {/* Section Heading */}
        <SectionHeading
          badge="STUDIO CORE"
          title="MEET OUR CORE TEAM"
          subtitle="The Creators, Designers & Engineers Behind GameDev Grow"
          description="Crafting immersive 3D worlds, architecting fluid game systems, and engineering real-time interactions with surgical technical precision."
          align="center"
        />

        {/* 3 Team Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-12">
          {coreTeamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>

        {/* Studio Philosophy Callout Bar */}
        <div className="mt-12 sm:mt-16 p-5 sm:p-6 rounded-2xl bg-[#171B24]/90 border border-[#232936] backdrop-blur-md relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#B7FF3C]/5 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#11141B] border border-[#B7FF3C]/30 flex items-center justify-center text-[#B7FF3C] shrink-0">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#B7FF3C] block font-bold">
                  // COLLABORATIVE PHILOSOPHY
                </span>
                <p className="text-xs sm:text-sm font-mono text-[#F5F7FA]">
                  "We build games from the inside out — starting with playable mechanics, refined level architecture, and player-centric design."
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="px-3 py-1 rounded-lg bg-[#11141B] border border-[#232936] text-[11px] font-mono text-[#B7FF3C] font-semibold">
                3 Specialists
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#11141B] border border-[#232936] text-[11px] font-mono text-[#A1A8B5]">
                Full-Cycle 3D & Code
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
