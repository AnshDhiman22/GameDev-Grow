import React from 'react';
import SectionHeading from '../common/SectionHeading';
import ServiceCard from '../cards/ServiceCard';
import { services } from '../../data/services';

export default function ServicesSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#090A0F] relative overflow-hidden border-t border-[#232936]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#B7FF3C]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="STUDIO SERVICES"
          title="WHAT WE BRING TO YOUR GAME"
          subtitle="Precision Craftsmanship Across the Entire 3D Pipeline"
          description="Whether you need a solitary hero character sculpted or complete modular environment kits with gameplay mechanics, we engineer assets tailored to your engine specifications."
          align="center"
        />

        {/* 4 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
