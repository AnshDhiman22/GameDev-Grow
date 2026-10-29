import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Layers, Gamepad2, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import ImageWithFallback from '../common/ImageWithFallback';
import Button from '../common/Button';

const iconMap = {
  Box: Box,
  Layers: Layers,
  Gamepad2: Gamepad2,
  Compass: Compass,
};

export default function ServiceCard({ service }) {
  const IconComponent = iconMap[service.icon] || Box;

  return (
    <div className="group relative bg-[#171B24] border border-[#232936] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#B7FF3C]/50 hover:shadow-[0_10px_30px_rgba(183,255,60,0.12)] flex flex-col justify-between">
      {/* Top Image Preview with gradient overlay */}
      <div className="relative">
        <ImageWithFallback
          src={service.image}
          alt={service.title}
          aspectRatio="aspect-[16/10]"
          category={service.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171B24] via-[#171B24]/40 to-transparent" />
        
        {/* Floating Icon Badge */}
        <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-[#11141B]/90 backdrop-blur-md border border-[#232936] flex items-center justify-center text-[#B7FF3C] shadow-lg group-hover:scale-110 group-hover:border-[#B7FF3C]/50 transition-all duration-300">
          <IconComponent className="w-6 h-6" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#B7FF3C]">
            {service.tagline}
          </span>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F7FA] mt-1 mb-3 group-hover:text-[#B7FF3C] transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-[#A1A8B5] leading-relaxed mb-5">
            {service.shortDesc}
          </p>

          {/* Feature checklist */}
          <ul className="space-y-2 mb-6 text-xs text-[#F5F7FA]/90">
            {service.features.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B7FF3C] shrink-0 mt-0.5" />
                <span className="text-[#A1A8B5] group-hover:text-[#F5F7FA] transition-colors">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="pt-4 border-t border-[#232936] flex items-center justify-between">
          <Link
            to="/contact"
            state={{ preselectedService: service.inquiryTag }}
            className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-[#B7FF3C] hover:text-[#C6FF59] transition-colors group/link"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
