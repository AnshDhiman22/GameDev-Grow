import React, { useState } from 'react';
import { Smartphone, ChevronLeft, ChevronRight, X, ShieldAlert, Key, Volume2, Cpu, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import Modal from '../common/Modal';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function GameDetailsModal({ game, isOpen, onClose }) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  if (!game || !isOpen) return null;

  const screenshots = game.screenshots || [];
  const currentScreenshot = screenshots[activeShotIndex] || {
    url: game.coverImage,
    title: game.title,
    caption: game.shortDesc,
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveShotIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveShotIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={game.title} maxWidth="max-w-5xl">
      <div className="space-y-8">
        
        {/* Top: Interactive Screenshot Showcase */}
        <div>
          <div className="flex items-center justify-between mb-3 text-xs font-mono">
            <span className="text-[#B7FF3C] uppercase tracking-wider font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B7FF3C] animate-pulse" />
              In-Game Capture Preview
            </span>
            <span className="text-[#A1A8B5]">
              {activeShotIndex + 1} of {screenshots.length}
            </span>
          </div>

          {/* Main Active Screenshot Stage */}
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#090A0F] border border-[#232936] group">
            <img
              src={currentScreenshot.url}
              alt={currentScreenshot.title || game.title}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            
            {/* Dark gradient for caption readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-transparent to-transparent opacity-90" />

            {/* Previous Screenshot Button */}
            {screenshots.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#11141B]/80 hover:bg-[#B7FF3C] hover:text-[#090A0F] text-white border border-[#232936] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Next Screenshot Button */}
            {screenshots.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#11141B]/80 hover:bg-[#B7FF3C] hover:text-[#090A0F] text-white border border-[#232936] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg"
                aria-label="Next screenshot"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Screenshot Title and Caption Overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <h4 className="font-heading font-bold text-base sm:text-lg text-white">
                {currentScreenshot.title}
              </h4>
              <p className="text-xs text-[#A1A8B5] mt-0.5 line-clamp-2">
                {currentScreenshot.caption}
              </p>
            </div>
          </div>

          {/* Thumbnails Row */}
          {screenshots.length > 1 && (
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4 mt-3">
              {screenshots.map((shot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveShotIndex(idx)}
                  className={`relative aspect-video rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer ${
                    activeShotIndex === idx
                      ? 'border-[#B7FF3C] shadow-[0_0_12px_rgba(183,255,60,0.4)] scale-[1.02]'
                      : 'border-[#232936] opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={shot.url}
                    alt={shot.title}
                    className="w-full h-full object-cover"
                  />
                  {activeShotIndex === idx && (
                    <div className="absolute inset-0 border-2 border-[#B7FF3C] rounded-xl pointer-events-none" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Middle: Game Identity & Premise */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2 border-t border-[#232936]">
          
          {/* Synopsis & Features (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="in-development" dot size="xs">
                  {game.status} • Android
                </Badge>
                <Badge variant="purple" size="xs">
                  {game.genre}
                </Badge>
                <span className="text-xs font-mono text-[#A1A8B5]">
                  Engine: {game.engine}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white uppercase">
                {game.title}
              </h3>
            </div>

            <div>
              <h4 className="font-heading font-bold uppercase text-xs tracking-wider text-[#B7FF3C] mb-2">
                Game Premise & Story
              </h4>
              <p className="text-sm sm:text-base text-[#A1A8B5] leading-relaxed">
                {game.synopsis}
              </p>
            </div>

            {/* Gameplay Features Grid */}
            <div>
              <h4 className="font-heading font-bold uppercase text-xs tracking-wider text-[#B7FF3C] mb-3">
                Key Gameplay Mechanics
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {game.features?.map((item, idx) => {
                  const title = typeof item === 'string' ? item : item.title;
                  const desc = typeof item === 'string' ? '' : item.desc;
                  return (
                    <div
                      key={idx}
                      className="bg-[#171B24] border border-[#232936] p-4 rounded-xl text-xs space-y-1"
                    >
                      <span className="font-heading font-bold text-white block">
                        › {title}
                      </span>
                      {desc && <p className="text-[#A1A8B5] text-[11px] leading-relaxed">{desc}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Technical Specs & Actions Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-5 space-y-3">
              <span className="text-xs font-mono text-[#B7FF3C] uppercase tracking-wider block font-bold">
                Technical Specifications
              </span>

              <div className="space-y-2.5 text-xs font-mono">
                <div className="flex justify-between pb-2 border-b border-[#232936]">
                  <span className="text-[#A1A8B5]">Target OS:</span>
                  <span className="text-white font-semibold">Android 8.0+</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#232936]">
                  <span className="text-[#A1A8B5]">Engine:</span>
                  <span className="text-white">{game.engine}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#232936]">
                  <span className="text-[#A1A8B5]">Performance:</span>
                  <span className="text-[#B7FF3C] font-semibold">{game.techSpecs?.targetFps || '60 FPS'}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#232936]">
                  <span className="text-[#A1A8B5]">Audio Pipeline:</span>
                  <span className="text-white">Binaural 3D</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#232936]">
                  <span className="text-[#A1A8B5]">Download Size:</span>
                  <span className="text-[#8B5CF6] font-semibold">{game.techSpecs?.fileSize || '~120 MB'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A1A8B5]">Control Scheme:</span>
                  <span className="text-white">Dual-Touch / Gyro</span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="space-y-2.5">
              <Button
                to="/contact"
                state={{
                  preselectedService: 'Game Development',
                  inquirySubject: `Inquiry regarding Darkest Ritual`,
                }}
                variant="primary"
                size="md"
                className="w-full shadow-[0_0_20px_rgba(183,255,60,0.35)]"
                onClick={onClose}
              >
                Discuss Similar Game Project
              </Button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-lg bg-[#11141B] border border-[#232936] text-xs font-mono text-[#A1A8B5] hover:text-white hover:border-[#B7FF3C]/40 transition-colors cursor-pointer"
              >
                Close Showcase
              </button>
            </div>
          </div>

        </div>

      </div>
    </Modal>
  );
}
