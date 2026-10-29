import React from 'react';

export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
  dot = false,
}) {
  const sizeStyles = {
    xs: 'text-[10px] px-2 py-0.5 font-mono',
    sm: 'text-xs px-2.5 py-1 font-mono',
    md: 'text-sm px-3 py-1.5 font-sans',
  };

  const variantStyles = {
    default: 'bg-[#171B24] text-[#A1A8B5] border border-[#232936]',
    lime: 'bg-[#B7FF3C]/10 text-[#B7FF3C] border border-[#B7FF3C]/30 shadow-[0_0_10px_rgba(183,255,60,0.15)]',
    purple: 'bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/30 shadow-[0_0_10px_rgba(139,92,246,0.15)]',
    'in-development': 'bg-amber-500/10 text-amber-400 border border-amber-500/30',
    prototype: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30',
    released: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30',
  };

  const dotColors = {
    default: 'bg-[#A1A8B5]',
    lime: 'bg-[#B7FF3C] animate-pulse',
    purple: 'bg-[#8B5CF6]',
    'in-development': 'bg-amber-400 animate-pulse',
    prototype: 'bg-cyan-400 animate-pulse',
    released: 'bg-emerald-400',
  };

  const mappedVariant =
    typeof children === 'string' && children.toLowerCase().includes('in development')
      ? 'in-development'
      : typeof children === 'string' && children.toLowerCase().includes('prototype')
      ? 'prototype'
      : typeof children === 'string' && children.toLowerCase().includes('released')
      ? 'released'
      : variant;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide uppercase transition-colors ${sizeStyles[size]} ${variantStyles[mappedVariant] || variantStyles.default} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[mappedVariant] || 'bg-[#B7FF3C]'}`} />}
      {children}
    </span>
  );
}
