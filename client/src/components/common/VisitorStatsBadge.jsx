import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { 
  subscribeToVisitorStats, 
  trackPageView, 
  getISTCountdown 
} from '../../services/visitorTracker';

export default function VisitorStatsBadge({ className = '' }) {
  const [stats, setStats] = useState({
    onlineCount: 1,
    dailyCount: 1,
    monthlyCount: 1,
    istDate: '',
    istMonth: '',
  });
  const [countdown, setCountdown] = useState(() => getISTCountdown());
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const location = useLocation();

  // Instant real-time listener for entries and exits
  useEffect(() => {
    const unsubscribe = subscribeToVisitorStats((data) => {
      if (typeof data === 'function') {
        setStats(data);
      } else if (data) {
        setStats((prev) => ({
          ...prev,
          ...data,
          onlineCount: typeof data.onlineCount === 'number' ? data.onlineCount : prev.onlineCount,
          dailyCount: typeof data.dailyCount === 'number' ? data.dailyCount : prev.dailyCount,
          monthlyCount: typeof data.monthlyCount === 'number' ? data.monthlyCount : prev.monthlyCount,
        }));
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Track page navigation changes
  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  // Tick countdown every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getISTCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdown on click outside or ESC
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Show ONLY at Home page
  if (location.pathname !== '/') {
    return null;
  }

  const onlineDisplay = stats.onlineCount ?? 1;
  const dailyDisplay = stats.dailyCount ?? 1;
  const monthlyDisplay = stats.monthlyCount ?? 1;

  return (
    <div ref={containerRef} className="relative inline-block">
      {/* Home Badge: Shows ONLY Online and 24 Hours */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#0F131C]/90 hover:bg-[#151A26] border ${
          isOpen ? 'border-[#B7FF3C]/60 bg-[#151A26]' : 'border-[#232936] hover:border-[#B7FF3C]/40'
        } text-[10.5px] font-mono transition-all duration-200 cursor-pointer shadow-sm select-none ${className}`}
        aria-expanded={isOpen}
        aria-label="Toggle visitor statistics"
        title="Click to view Online, 24 Hours, and 1 Month numbers"
      >
        {/* 1. Online Now */}
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B7FF3C] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B7FF3C]" />
          </span>
          <span className="font-extrabold text-[#B7FF3C] drop-shadow-[0_0_6px_rgba(183,255,60,0.5)]">
            {onlineDisplay}
          </span>
          <span className="text-[#A1A8B5] text-[9.5px] uppercase font-semibold">
            Online
          </span>
        </div>

        <span className="text-[#232936] font-bold">•</span>

        {/* 2. 24 Hours Visits (IST) */}
        <div className="flex items-center gap-1">
          <span className="text-[#A1A8B5] text-[9.5px] uppercase">
            24h:
          </span>
          <span className="font-bold text-white">
            {dailyDisplay}
          </span>
        </div>

        {/* Dropdown Chevron indicator */}
        <ChevronDown 
          className={`w-3 h-3 text-[#A1A8B5] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#B7FF3C]' : ''
          }`} 
        />
      </button>

      {/* Small Section: Opens on click showing Online right now, 24 Hours, and 1 Month (Only Numbers) */}
      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-1.5 w-64 sm:w-72 p-3 rounded-xl bg-[#0D1017]/95 backdrop-blur-md border border-[#232936] shadow-[0_20px_40px_rgba(0,0,0,0.85)] z-50 animate-in fade-in zoom-in-95 duration-150"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#232936]">
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-[#A1A8B5] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B7FF3C] animate-pulse" />
              Visitor Numbers (IST)
            </span>
            <span className="text-[9.5px] font-mono text-[#7D8597]">
              Asia/Kolkata
            </span>
          </div>

          {/* Pure Numbers Section */}
          <div className="space-y-1.5">
            {/* 1. Online Right Now */}
            <div className="p-2.5 rounded-lg bg-[#131722] border border-[#1E2433] flex items-center justify-between">
              <div>
                <div className="text-[10.5px] font-mono font-bold text-[#F5F7FA] uppercase tracking-wide">
                  Online Right Now
                </div>
                <div className="text-[9.5px] font-mono text-[#7D8597] mt-0.5">
                  Currently active on site
                </div>
              </div>
              <div className="text-2xl font-heading font-extrabold text-[#B7FF3C] drop-shadow-[0_0_8px_rgba(183,255,60,0.4)]">
                {onlineDisplay}
              </div>
            </div>

            {/* 2. 24 Hours */}
            <div className="p-2.5 rounded-lg bg-[#131722] border border-[#1E2433] flex items-center justify-between">
              <div>
                <div className="text-[10.5px] font-mono font-bold text-[#F5F7FA] uppercase tracking-wide">
                  24 Hours
                </div>
                <div className="text-[9.5px] font-mono text-[#8B5CF6] mt-0.5">
                  Resets in {countdown.formatted}
                </div>
              </div>
              <div className="text-2xl font-heading font-extrabold text-white">
                {dailyDisplay}
              </div>
            </div>

            {/* 3. 1 Month */}
            <div className="p-2.5 rounded-lg bg-[#131722] border border-[#1E2433] flex items-center justify-between">
              <div>
                <div className="text-[10.5px] font-mono font-bold text-[#F5F7FA] uppercase tracking-wide">
                  1 Month
                </div>
                <div className="text-[9.5px] font-mono text-[#7D8597] mt-0.5">
                  Monthly unique reach
                </div>
              </div>
              <div className="text-2xl font-heading font-extrabold text-[#38BDF8] drop-shadow-[0_0_8px_rgba(56,189,248,0.3)]">
                {monthlyDisplay}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
