import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle({
  variant = 'icon', // 'icon' | 'pill' | 'full'
  className = '',
}) {
  const { theme, isDark, toggleTheme, setTheme } = useTheme();

  if (variant === 'pill') {
    return (
      <div
        className={`inline-flex items-center p-1 rounded-full bg-[#11141B] border border-[#232936] shadow-inner transition-colors ${className}`}
        role="group"
        aria-label="Theme mode switcher"
      >
        <button
          type="button"
          onClick={() => setTheme('dark')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer ${
            isDark
              ? 'bg-[#B7FF3C] text-[#090A0F] font-bold shadow-[0_0_12px_rgba(183,255,60,0.4)]'
              : 'text-[#A1A8B5] hover:text-[#F5F7FA]'
          }`}
          aria-label="Dark mode"
          aria-pressed={isDark}
        >
          <Moon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Dark</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme('light')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer ${
            !isDark
              ? 'bg-[#0F172A] text-white font-bold shadow-[0_0_12px_rgba(15,23,42,0.25)]'
              : 'text-[#A1A8B5] hover:text-[#F5F7FA]'
          }`}
          aria-label="Light mode"
          aria-pressed={!isDark}
        >
          <Sun className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Light</span>
        </button>
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#11141B] border border-[#232936] hover:border-[#B7FF3C]/40 text-[#A1A8B5] hover:text-[#F5F7FA] transition-all duration-200 cursor-pointer group ${className}`}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#171B24] border border-[#232936] flex items-center justify-center group-hover:border-[#B7FF3C]/50 transition-colors">
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-300 transition-transform group-hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600 transition-transform group-hover:-rotate-12" />
            )}
          </div>
          <div className="text-left">
            <span className="block text-xs font-mono uppercase tracking-wider text-[#A1A8B5]">
              Theme Mode
            </span>
            <span className="block text-sm font-heading font-bold text-[#F5F7FA]">
              {isDark ? 'Dark Mode (Active)' : 'Light Mode (Active)'}
            </span>
          </div>
        </div>

        {/* Tactical toggle indicator switch */}
        <div className="relative w-11 h-6 rounded-full bg-[#171B24] border border-[#232936] p-0.5 transition-colors">
          <div
            className={`w-4 h-4 rounded-full transition-transform duration-200 flex items-center justify-center ${
              isDark
                ? 'translate-x-0 bg-[#B7FF3C] text-[#090A0F]'
                : 'translate-x-5 bg-[#7C3AED] text-white'
            }`}
          >
            {isDark ? (
              <Moon className="w-2.5 h-2.5" />
            ) : (
              <Sun className="w-2.5 h-2.5" />
            )}
          </div>
        </div>
      </button>
    );
  }

  // Default 'icon' button variant
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`relative items-center justify-center rounded-xl bg-[#11141B] border border-[#232936] text-[#A1A8B5] hover:text-[#F5F7FA] hover:border-[#B7FF3C]/50 transition-all duration-300 shadow-sm active:scale-95 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#B7FF3C]/40 ${
        className || 'inline-flex w-9 h-9 sm:w-10 sm:h-10'
      }`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        {isDark ? (
          <Sun className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300 transition-all duration-300 group-hover:scale-110 group-hover:rotate-45 drop-shadow-[0_0_8px_rgba(252,211,77,0.5)]" />
        ) : (
          <Moon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-indigo-600 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-12 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
        )}
      </div>
    </button>
  );
}
