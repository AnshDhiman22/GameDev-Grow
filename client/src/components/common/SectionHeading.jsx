import React from 'react';
import Badge from './Badge';

export default function SectionHeading({
  badge,
  title,
  subtitle,
  description,
  align = 'center',
  className = '',
  titleClassName = '',
}) {
  const isCenter = align === 'center';

  return (
    <div className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'} ${className}`}>
      {badge && (
        <div className={`mb-4 flex ${isCenter ? 'justify-center' : 'justify-start'}`}>
          <Badge variant="lime" dot size="sm">
            {badge}
          </Badge>
        </div>
      )}

      {title && (
        <h2
          className={`font-heading text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F5F7FA] uppercase leading-tight ${titleClassName}`}
        >
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="mt-2 text-lg sm:text-xl font-medium text-[#B7FF3C]">
          {subtitle}
        </p>
      )}

      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#A1A8B5] leading-relaxed">
          {description}
        </p>
      )}

      {/* Decorative cyber line indicator */}
      <div className={`mt-5 flex items-center gap-1.5 ${isCenter ? 'justify-center' : 'justify-start'}`}>
        <div className="w-12 h-0.5 bg-[#B7FF3C]" />
        <div className="w-2 h-0.5 bg-[#8B5CF6]" />
        <div className="w-1 h-0.5 bg-white/40" />
      </div>
    </div>
  );
}
