import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteConfig } from '../../data/siteConfig';

export default function ProcessSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#090A0F] relative overflow-hidden border-t border-[#232936]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="PRODUCTION PIPELINE"
          title="FROM IDEA TO IN-GAME"
          subtitle="A Structured, Transparent Milestone Workflow"
          description="We minimize revision cycles with clear pre-production benchmarks, interactive sprint check-ins, and rigorous engine verification."
          align="center"
        />

        {/* Process Timeline */}
        <div className="relative mt-12 sm:mt-16">
          {/* Horizontal connecting line on desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#B7FF3C] via-[#8B5CF6] to-[#B7FF3C] -translate-y-12 z-0 opacity-40" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {siteConfig.processSteps.map((step, idx) => (
              <div
                key={step.step}
                className="group bg-[#171B24] border border-[#232936] rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:border-[#B7FF3C]/50 hover:shadow-[0_10px_30px_rgba(183,255,60,0.12)] relative"
              >
                {/* Step indicator circle */}
                <div className="w-12 h-12 rounded-xl bg-[#11141B] border-2 border-[#B7FF3C] text-[#B7FF3C] font-heading font-extrabold text-lg flex items-center justify-center mb-5 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(183,255,60,0.4)] transition-all">
                  {step.step}
                </div>

                {/* Tag & Title */}
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#B7FF3C]">
                  {step.tag}
                </span>
                <h3 className="font-heading text-2xl font-bold text-[#F5F7FA] mt-1 mb-3 group-hover:text-[#B7FF3C] transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#A1A8B5] leading-relaxed">
                  {step.desc}
                </p>

                {/* Arrow indicator between steps on desktop */}
                {idx < siteConfig.processSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-12 z-20 text-[#B7FF3C]">
                    <div className="w-8 h-8 rounded-full bg-[#11141B] border border-[#232936] flex items-center justify-center shadow-md">
                      <ArrowRight className="w-4 h-4 text-[#B7FF3C]" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
