import React from 'react';
import { ArrowRight, Sparkles, MessageSquare, ExternalLink } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { siteConfig } from '../../data/siteConfig';

function DiscordIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export default function CTASection() {
  const discordLink = siteConfig.discordUrl || 'https://discord.gg/kcs6S4Fwav';

  return (
    <section className="py-20 sm:py-28 bg-[#11141B] relative overflow-hidden border-t border-[#232936]">
      {/* Dynamic background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-[#B7FF3C]/10 via-[#8B5CF6]/15 to-[#B7FF3C]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center justify-center mb-6">
          <Badge variant="lime" dot size="sm">
            {siteConfig.availabilityStatus}
          </Badge>
        </div>

        <h2 className="font-heading text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#F5F7FA] leading-tight">
          Your Next Game{' '}
          <span className="text-[#B7FF3C] drop-shadow-[0_0_15px_rgba(183,255,60,0.5)]">
            Starts Here.
          </span>
        </h2>

        <p className="mt-5 text-base sm:text-xl text-[#A1A8B5] max-w-2xl mx-auto leading-relaxed">
          Have a world to build, a model to create, or a game idea to develop? Connect with us for work opportunities, custom contract production, and game dev networking.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <Button
            to="/contact"
            variant="primary"
            size="lg"
            icon={ArrowRight}
            iconPosition="right"
            className="w-full sm:w-auto shadow-[0_0_30px_rgba(183,255,60,0.4)] px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base"
          >
            Hire Our Studio
          </Button>

          <a
            href={discordLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#5865F2] hover:bg-[#4752c4] text-white font-heading font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(88,101,242,0.4)] hover:scale-[1.02] cursor-pointer"
          >
            <DiscordIcon className="w-5 h-5 fill-current" />
            <span>Join Discord Community</span>
            <ExternalLink className="w-4 h-4 opacity-80" />
          </a>

          <Button
            to="/about"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base"
          >
            About The Studio
          </Button>
        </div>

        {/* Studio turnaround promise */}
        <p className="mt-6 text-xs font-mono text-[#A1A8B5]">
          Discord Purpose: <span className="text-[#C4B5FD] font-bold">Work Opportunities & Game Dev Community</span> • Direct collaboration channel
        </p>
      </div>
    </section>
  );
}
