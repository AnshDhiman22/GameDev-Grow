import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  disabled = false,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  type = 'button',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-heading font-semibold tracking-wide transition-all duration-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B7FF3C]/50 focus:ring-offset-2 focus:ring-offset-[#090A0F] disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-[#B7FF3C] text-[#090A0F] hover:bg-[#C6FF59] hover:shadow-[0_0_20px_rgba(183,255,60,0.5)] active:scale-[0.98]',
    secondary:
      'bg-[#171B24] text-[#F5F7FA] border border-[#232936] hover:border-[#B7FF3C]/50 hover:text-[#B7FF3C] hover:bg-[#1F2532] active:scale-[0.98]',
    purple:
      'bg-[#8B5CF6] text-white hover:bg-[#7C3AED] hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] active:scale-[0.98]',
    outline:
      'bg-transparent text-[#B7FF3C] border border-[#B7FF3C]/60 hover:bg-[#B7FF3C]/10 hover:border-[#B7FF3C] hover:shadow-[0_0_15px_rgba(183,255,60,0.25)] active:scale-[0.98]',
    ghost:
      'bg-transparent text-[#A1A8B5] hover:text-[#F5F7FA] hover:bg-[#171B24] active:scale-[0.98]',
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`group ${combinedStyles}`} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    const isDownload = Boolean(props.download);
    return (
      <a
        href={href}
        target={isDownload ? undefined : (props.target || '_blank')}
        rel={isDownload ? undefined : (props.rel || 'noopener noreferrer')}
        className={`group ${combinedStyles}`}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group ${combinedStyles}`}
      {...props}
    >
      {content}
    </button>
  );
}
