import React from 'react';
import { ExternalLink, BookOpen, Cpu, Layers, Code, Box, Feather, PenTool, Palette, Sparkles, Gauge, Image, GitBranch, CheckCircle2 } from 'lucide-react';
import Badge from '../common/Badge';

const iconMap = {
  Cpu,
  Layers,
  Code,
  Box,
  Feather,
  PenTool,
  Palette,
  Sparkles,
  Gauge,
  Image,
  GitBranch,
  BookOpen,
};

export default function ToolCard({ tool }) {
  const IconComponent = iconMap[tool.icon] || Box;

  return (
    <div className="group relative bg-[#171B24] border border-[#232936] rounded-2xl p-4 sm:p-6 transition-all duration-300 hover:border-[#B7FF3C]/50 hover:shadow-[0_12px_35px_rgba(0,0,0,0.7)] hover:-translate-y-1 flex flex-col justify-between">
      <div>
        {/* Header with Icon & Category Badge */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#11141B] border border-[#232936] flex items-center justify-center text-[#B7FF3C] group-hover:scale-105 group-hover:border-[#B7FF3C]/40 group-hover:text-white transition-all duration-300 shadow-sm">
            <IconComponent className="w-6 h-6" />
          </div>
          {tool.badge && (
            <Badge variant="purple" size="xs">
              {tool.badge}
            </Badge>
          )}
        </div>

        {/* Title & Tagline */}
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#B7FF3C] font-semibold">
          {tool.category}
        </span>
        <h3 className="font-heading text-xl font-bold text-[#F5F7FA] mt-0.5 mb-1 group-hover:text-[#B7FF3C] transition-colors">
          {tool.name}
        </h3>
        <p className="text-xs font-medium text-[#A1A8B5] mb-3">
          {tool.tagline}
        </p>

        {/* Description */}
        <p className="text-xs sm:text-sm text-[#A1A8B5]/90 leading-relaxed mb-4">
          {tool.desc}
        </p>

        {/* How We Use Studio Note */}
        {tool.howWeUse && (
          <div className="mb-5 p-3 rounded-xl bg-[#11141B] border border-[#232936] text-[11px] font-mono text-[#F5F7FA]/90">
            <span className="text-[#B7FF3C] font-bold block mb-0.5">Studio Application:</span>
            <span className="text-[#A1A8B5]">{tool.howWeUse}</span>
          </div>
        )}

        {/* Feature bullets if available (e.g. for plugins) */}
        {tool.features && (
          <ul className="space-y-1.5 mb-5 text-xs text-[#A1A8B5]">
            {tool.features.map((feat, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#B7FF3C] shrink-0 mt-0.5" />
                <span className="text-[11px] font-mono">{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action Links */}
      <div className="pt-4 border-t border-[#232936] flex items-center justify-between gap-3 text-xs font-heading font-semibold">
        {tool.websiteUrl ? (
          <a
            href={tool.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#11141B] border border-[#232936] text-[#F5F7FA] hover:text-[#B7FF3C] hover:border-[#B7FF3C]/50 transition-colors"
          >
            <span>Visit Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-xs font-mono text-[#B7FF3C] bg-[#B7FF3C]/10 px-2.5 py-1 rounded-md border border-[#B7FF3C]/20">
            {tool.status || 'Studio Original'}
          </span>
        )}

        {tool.docsUrl && (
          <a
            href={tool.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#A1A8B5] hover:text-white transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Docs</span>
          </a>
        )}
      </div>
    </div>
  );
}
