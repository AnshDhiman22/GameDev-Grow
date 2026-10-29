import React from 'react';
import { Box, Zap, Cpu, Users, Layers, Gauge, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteConfig } from '../../data/siteConfig';

const iconMap = {
  Box,
  Zap,
  Cpu,
  Users,
  Layers,
  Gauge,
};

export default function CapabilitiesSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#11141B] relative overflow-hidden border-t border-[#232936]">
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="STUDIO CAPABILITIES"
          title="ENGINEERED FOR REAL RUNTIMES"
          subtitle="Why Indie Developers and Game Studios Partner with GameDev Grow"
          description="We combine artistic vision with rigorous technical standards to ensure assets don't just look cinematic in renders, but run smoothly in live game loops."
          align="center"
        />

        {/* 6 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {siteConfig.capabilities.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Box;

            return (
              <div
                key={idx}
                className="group bg-[#171B24] border border-[#232936] rounded-2xl p-5 sm:p-7 transition-all duration-300 hover:border-[#B7FF3C]/50 hover:shadow-[0_10px_30px_rgba(183,255,60,0.1)] flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Index */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#11141B] border border-[#232936] flex items-center justify-center text-[#B7FF3C] group-hover:scale-110 group-hover:border-[#B7FF3C]/40 transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs text-[#A1A8B5]/50 group-hover:text-[#B7FF3C] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-heading text-xl font-bold text-[#F5F7FA] mb-2.5 group-hover:text-[#B7FF3C] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A1A8B5] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#232936] flex items-center gap-2 text-xs font-mono text-[#B7FF3C]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
