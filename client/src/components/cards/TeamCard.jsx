import React from 'react';
import { Crown, ShieldCheck } from 'lucide-react';

function DiscordIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export default function TeamCard({ member }) {
  if (!member) return null;

  const isFounder = member.position.toLowerCase() === 'founder';
  const PositionIcon = isFounder ? Crown : ShieldCheck;

  const badgePositionStyles = {
    Founder: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/40 text-[#B7FF3C]',
    Partner: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/40 text-[#C4B5FD]',
  };

  return (
    <div className="group bg-[#171B24] border border-[#232936] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#B7FF3C]/50 hover:-translate-y-1.5 shadow-lg flex flex-col">
      {/* 1. Photo Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#11141B] border-b border-[#232936]">
        <img
          src={member.photo}
          alt={`${member.realName} (${member.discord}) - ${member.position} and Game Dev at GameDev Grow Studio`}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-out"
          loading="lazy"
        />

        {/* Bottom subtle gradient blend */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#171B24] via-transparent to-transparent pointer-events-none" />

        {/* Single Badge: CORE TEAM */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#090A0F]/85 backdrop-blur-md border border-[#232936] text-[10px] font-mono font-bold text-[#F5F7FA]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B7FF3C] animate-pulse" />
            <span>CORE TEAM</span>
          </span>
        </div>
      </div>

      {/* 2. Card Content (Compact & Short) */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
        <div>
          {/* Real Name (clean, no glow) */}
          <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#F5F7FA] tracking-tight leading-tight mb-2">
            {member.realName}
          </h3>

          {/* Position & Discord Username */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Position badge (Founder / Partner without @ GameDev Grow) */}
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold uppercase tracking-wider border ${
                badgePositionStyles[member.position] || badgePositionStyles.Partner
              }`}
            >
              <PositionIcon className="w-3.5 h-3.5" />
              <span>{member.position}</span>
            </span>

            {/* Discord Username */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#5865F2]/10 border border-[#5865F2]/30 text-xs font-mono text-[#C4B5FD]">
              <DiscordIcon className="w-3.5 h-3.5 text-[#5865F2] shrink-0" />
              <span>discord: {member.discord}</span>
            </div>
          </div>
        </div>

        {/* 3. Specialization */}
        <div className="pt-3 border-t border-[#232936] space-y-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#B7FF3C] font-semibold block mb-0.5">
              // SPECIALIZATION
            </span>
            <p className="font-heading text-sm font-bold text-[#F5F7FA] leading-snug">
              {member.specialization}
            </p>
          </div>

          {/* Skill Pills */}
          <div className="flex flex-wrap gap-1.5">
            {member.skills?.map((skill, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#11141B] border border-[#232936] text-[#A1A8B5]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
