import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, ShieldCheck, ExternalLink, Sparkles } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { siteConfig } from '../../data/siteConfig';
import { services } from '../../data/services';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-[#090A0F] border-t border-[#232936] text-[#A1A8B5] overflow-hidden pt-16 pb-12">
      {/* Decorative top ambient glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#B7FF3C]/50 to-transparent" />
      
      {/* Background subtle grid pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#232936]">
          {/* Col 1 & 2: Brand & Studio Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" />
            <p className="text-sm leading-relaxed text-[#A1A8B5] max-w-sm mt-3">
              GameDev Grow is a dedicated game development and 3D art studio. We partner with indie creators, solo developers, and expanding game studios to build game-ready 3D assets, optimized environments, and mechanics.
            </p>
            
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#11141B] border border-[#232936] text-xs font-mono text-[#F5F7FA]">
              <span className="w-2 h-2 rounded-full bg-[#B7FF3C] animate-pulse" />
              <span>{siteConfig.availabilityStatus}</span>
            </div>

            {/* Direct Email link */}
            <div className="pt-2">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center gap-2 text-sm text-[#F5F7FA] hover:text-[#B7FF3C] transition-colors group font-mono"
              >
                <Mail className="w-4 h-4 text-[#B7FF3C]" />
                <span>{siteConfig.contactEmail}</span>
              </a>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="font-heading text-sm font-bold tracking-wider uppercase text-[#F5F7FA] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B7FF3C]" />
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.filter((l) => l.path !== '/assets').map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-[#B7FF3C] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Studio Services */}
          <div>
            <h4 className="font-heading text-sm font-bold tracking-wider uppercase text-[#F5F7FA] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to="/contact"
                    state={{ preselectedService: svc.inquiryTag }}
                    className="hover:text-[#B7FF3C] transition-colors inline-block"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="hover:text-[#B7FF3C] transition-colors inline-block text-xs font-mono text-[#B7FF3C]/80"
                >
                  → Dev Calculators & Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Social & Community */}
          <div>
            <h4 className="font-heading text-sm font-bold tracking-wider uppercase text-[#F5F7FA] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B7FF3C]" />
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B7FF3C] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{social.name}</span>
                    {social.name === 'Discord' && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#5865F2]/20 text-[#C4B5FD] border border-[#5865F2]/30 font-semibold">
                        Community & Jobs
                      </span>
                    )}
                    <ExternalLink className="w-3 h-3 text-[#A1A8B5] group-hover:text-[#B7FF3C] opacity-60 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A1A8B5]">
          <div className="text-center sm:text-left">
            <p>© {new Date().getFullYear()} GameDev Grow. All rights reserved.</p>
            <p className="text-[11px] text-[#A1A8B5]/70 mt-1 max-w-xl">
              Demonstration showcase & game development studio portfolio. Inquiries processed securely.
            </p>
          </div>

          {/* Theme Switcher & Back to top button */}
          <div className="flex items-center gap-3">
            <ThemeToggle variant="pill" />
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#11141B] border border-[#232936] text-[#F5F7FA] hover:text-[#B7FF3C] hover:border-[#B7FF3C]/40 transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-[#B7FF3C]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
