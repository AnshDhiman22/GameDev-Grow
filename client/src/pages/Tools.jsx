import React, { useState, useMemo } from 'react';
import { Search, Wrench, Sparkles, Box, Cpu, Layers, Code, Palette, Feather, PenTool, Gauge, Image, GitBranch, ArrowRight, CheckCircle2, Clock, Terminal, ExternalLink, ShieldCheck, Flame, Download } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import ToolCard from '../components/cards/ToolCard';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import { ourToolsData, industryTools, industryToolCategories } from '../data/tools';

// Reusable Creative Gaming Sticker Component (Matching About Page Style)
function Sticker({ children, variant = 'lime', rotate = '-rotate-2', className = '' }) {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/50 text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.2)]',
    purple: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]',
    amber: 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]',
    emerald: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed font-mono text-[11px] font-bold tracking-wider uppercase select-none transition-all duration-300 hover:rotate-0 hover:scale-105 backdrop-blur-md ${rotate} ${variantStyles[variant] || variantStyles.lime} ${className}`}
    >
      {children}
    </span>
  );
}

export default function Tools() {
  // Only two primary top-level options: 'our-tools' and 'industry-tools'
  const [mainTab, setMainTab] = useState('our-tools');

  // Sub-tabs for 'Our Tools': 'plugins' or 'software'
  const [ourToolsSubTab, setOurToolsSubTab] = useState('plugins');

  // Filters for 'Industry Tools We Use'
  const [selectedIndustryCategory, setSelectedIndustryCategory] = useState('All Industry Tools');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered industry tools
  const filteredIndustryTools = useMemo(() => {
    return industryTools.filter((tool) => {
      const matchesCategory =
        selectedIndustryCategory === 'All Industry Tools' ||
        tool.category.toLowerCase() === selectedIndustryCategory.toLowerCase();

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        tool.name.toLowerCase().includes(query) ||
        tool.tagline.toLowerCase().includes(query) ||
        tool.desc.toLowerCase().includes(query) ||
        (tool.howWeUse && tool.howWeUse.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedIndustryCategory, searchQuery]);

  return (
    <div className="pt-24 pb-20 bg-[#090A0F] text-[#F5F7FA]">
      <SEO
        title="Game Dev Tools & Free Calculators | GameDev Grow"
        description="Free game development tools, texel density calculators, and curated game engine pipelines created by GameDev Grow studio."
        keywords="game dev tools, game development calculators, texel density, polycount calculator, GameDev Grow, 3D art tools, Blender plugins"
        canonicalPath="/tools"
      />
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#232936]">
        {/* Ambient background glows */}
        <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[#B7FF3C]/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Top Stickers Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <Badge variant="lime" dot size="sm">
              Studio Toolkit & Software Ecosystem
            </Badge>
            <Sticker variant="purple" rotate="-rotate-2">
              ✦ CUSTOM ADDONS & PIPELINE
            </Sticker>
            <Sticker variant="cyan" rotate="rotate-3">
              ⚡ 60 FPS RUNTIME WORKFLOW
            </Sticker>
          </div>

          {/* Heading with Gradient & Glowing Drop-Shadow */}
          <div className="space-y-1 mb-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#B7FF3C] block font-semibold">
              // PIPELINE ARCHITECTURE & TOOL LAB
            </span>
            <h1 className="font-heading text-3xl min-[380px]:text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-[#F5F7FA] leading-[1.05]">
              Tools &{' '}
              <span className="text-gradient-lime drop-shadow-[0_0_20px_rgba(183,255,60,0.45)]">
                Technology.
              </span>
            </h1>
          </div>

          <p className="mt-4 text-base sm:text-xl text-[#A1A8B5] max-w-2xl mx-auto leading-relaxed font-sans">
            Explore our proprietary in-house addons and workflow extensions alongside the industry-standard game engines and 3D creation suites powering our production pipeline.
          </p>

          {/* TWO PRIMARY OPTIONS: Our Tools vs Industry Tools We Use */}
          <div className="mt-8 sm:mt-10 inline-flex flex-col sm:flex-row items-stretch sm:items-center justify-center p-1.5 sm:p-2 rounded-2xl bg-[#11141B] border border-[#232936] shadow-[0_15px_40px_rgba(0,0,0,0.6)] gap-2 w-full sm:w-auto max-w-md sm:max-w-none">
            
            {/* Tab 1: Our Tools */}
            <button
              type="button"
              onClick={() => setMainTab('our-tools')}
              className={`relative flex items-center justify-center gap-2.5 px-4 sm:px-8 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-heading font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer w-full sm:w-auto ${
                mainTab === 'our-tools'
                  ? 'bg-[#B7FF3C] text-[#090A0F] shadow-[0_0_25px_rgba(183,255,60,0.45)] scale-[1.01]'
                  : 'text-[#A1A8B5] hover:text-white hover:bg-[#171B24]'
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>Our Tools</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${mainTab === 'our-tools' ? 'bg-black/20 text-[#090A0F] font-bold' : 'bg-[#171B24] text-[#B7FF3C]'}`}>
                Studio Made
              </span>
            </button>

            {/* Tab 2: Industry Tools We Use */}
            <button
              type="button"
              onClick={() => setMainTab('industry-tools')}
              className={`relative flex items-center justify-center gap-2.5 px-4 sm:px-8 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-heading font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer w-full sm:w-auto ${
                mainTab === 'industry-tools'
                  ? 'bg-[#B7FF3C] text-[#090A0F] shadow-[0_0_25px_rgba(183,255,60,0.45)] scale-[1.01]'
                  : 'text-[#A1A8B5] hover:text-white hover:bg-[#171B24]'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Industry Tools We Use</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${mainTab === 'industry-tools' ? 'bg-black/20 text-[#090A0F] font-bold' : 'bg-[#171B24] text-[#8B5CF6]'}`}>
                Pipeline Stack
              </span>
            </button>

          </div>
        </div>
      </section>

      {/* OPTION 1: OUR TOOLS (Plugins & Software) */}
      {mainTab === 'our-tools' && (
        <section className="py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Sub-Tabs: Plugins vs Software with Stickers */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#232936]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-[#B7FF3C] uppercase tracking-wider font-semibold">
                    Studio Creations & Extensions
                  </span>
                  <Sticker variant="lime" rotate="rotate-1" className="text-[10px] py-0.5">
                    // PROPRIETARY
                  </Sticker>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-white">
                  Custom Tools & Plugins
                </h2>
              </div>

              {/* Sub-tab switcher */}
              <div className="inline-flex items-center justify-center p-1.5 rounded-2xl bg-[#11141B] border border-[#232936] shadow-md w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setOurToolsSubTab('plugins')}
                  className={`flex-1 sm:flex-none justify-center px-4 sm:px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                    ourToolsSubTab === 'plugins'
                      ? 'bg-[#8B5CF6] text-white shadow-[0_0_15px_rgba(139,92,246,0.35)] scale-[1.02]'
                      : 'text-[#A1A8B5] hover:text-white hover:bg-[#171B24]'
                  }`}
                >
                  <Box className="w-3.5 h-3.5 text-[#B7FF3C]" />
                  <span>Plugins</span>
                  <span className="text-[10px] bg-black/40 px-2 py-0.5 rounded-full font-bold">1</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOurToolsSubTab('software')}
                  className={`flex-1 sm:flex-none justify-center px-4 sm:px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                    ourToolsSubTab === 'software'
                      ? 'bg-[#8B5CF6] text-white shadow-[0_0_15px_rgba(139,92,246,0.35)] scale-[1.02]'
                      : 'text-[#A1A8B5] hover:text-white hover:bg-[#171B24]'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5 text-amber-300" />
                  <span>Software</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-bold">Soon</span>
                </button>
              </div>
            </div>

            {/* Sub-Tab 1: PLUGINS (Pro Beginners Lite) */}
            {ourToolsSubTab === 'plugins' && (
              <div className="space-y-8">
                {ourToolsData.plugins.map((plugin) => (
                  <div
                    key={plugin.id}
                    className="relative bg-[#171B24] border border-[#232936] rounded-3xl p-4 sm:p-10 hover:border-[#B7FF3C]/50 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
                  >
                    {/* Top ambient corner glow */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-[#B7FF3C]/5 rounded-full blur-[120px] pointer-events-none" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                      
                      {/* Left 8 Cols: Overview, Stickers & Capabilities */}
                      <div className="lg:col-span-8 space-y-5">
                        
                        {/* Sticker Badges Row */}
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Sticker variant="amber" rotate="-rotate-2">
                            🧪 BETA RELEASE
                          </Sticker>
                          <Sticker variant="lime" rotate="rotate-2">
                            🐍 BLENDER 4.x PYTHON ADDON
                          </Sticker>
                          <Sticker variant="purple" rotate="-rotate-1">
                            ⚡ 1-CLICK UV & ORIGIN
                          </Sticker>
                          <Sticker variant="cyan" rotate="rotate-1">
                            🚀 UNREAL & UNITY SCALE PRESET
                          </Sticker>
                        </div>

                        <div>
                          <span className="text-xs font-mono uppercase tracking-widest text-[#B7FF3C] block font-semibold mb-1">
                            MOD::PRO_BEGINNERS_LITE // REVISION_BETA
                          </span>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
                              {plugin.name}
                            </h3>
                            <Badge variant="in-development" size="sm" dot>
                              Beta
                            </Badge>
                          </div>
                          <p className="text-xs sm:text-sm font-mono text-[#C4B5FD] mt-1.5 flex items-center gap-2">
                            <span>{plugin.tagline}</span>
                          </p>
                        </div>

                        <p className="text-sm sm:text-base text-[#A1A8B5] leading-relaxed">
                          {plugin.desc}
                        </p>

                        {/* Features Grid */}
                        <div className="space-y-2 pt-2">
                          <span className="text-xs font-mono uppercase text-white font-bold block mb-2">
                            Addon Core Capabilities:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {plugin.features.map((feat, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-2.5 bg-[#11141B] p-3.5 rounded-xl border border-[#232936] text-xs font-mono text-[#F5F7FA] hover:border-[#B7FF3C]/30 transition-colors"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#B7FF3C] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right 4 Cols: Telemetry Box & Action */}
                      <div className="lg:col-span-4 bg-[#11141B] border border-[#232936] rounded-2xl p-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-[#B7FF3C] uppercase tracking-wider block font-bold">
                            Addon Telemetry
                          </span>
                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 font-bold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                            {plugin.tag || 'Beta'}
                          </span>
                        </div>

                        <div className="space-y-2.5 text-xs font-mono">
                          <div className="flex justify-between pb-2 border-b border-[#232936]">
                            <span className="text-[#A1A8B5]">Platform:</span>
                            <span className="text-white font-semibold">Blender 3.6 – 4.2+</span>
                          </div>
                          <div className="flex justify-between pb-2 border-b border-[#232936]">
                            <span className="text-[#A1A8B5]">Status:</span>
                            <span className="text-amber-400 font-semibold">{plugin.status}</span>
                          </div>
                          <div className="flex justify-between pb-2 border-b border-[#232936]">
                            <span className="text-[#A1A8B5]">Version:</span>
                            <span className="text-[#B7FF3C] font-semibold">{plugin.version}</span>
                          </div>
                          <div className="flex justify-between pb-2 border-b border-[#232936]">
                            <span className="text-[#A1A8B5]">Language:</span>
                            <span className="text-white">Python (Blender API)</span>
                          </div>
                          <div className="flex justify-between pb-2 border-b border-[#232936]">
                            <span className="text-[#A1A8B5]">Engine Presets:</span>
                            <span className="text-[#B7FF3C]">Unreal 5 & Unity</span>
                          </div>
                          <div className="flex justify-between pb-2 border-b border-[#232936]">
                            <span className="text-[#A1A8B5]">Package:</span>
                            <span className="text-white">.ZIP ({plugin.fileSize || '84 KB'})</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#A1A8B5]">Licensing:</span>
                            <span className="text-white">Free / Studio Open</span>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-[#232936] space-y-2.5">
                          <Button
                            href={plugin.downloadUrl}
                            download={plugin.downloadFilename || "pro_beginners_lite_v1.0.0.zip"}
                            variant="primary"
                            size="md"
                            icon={Download}
                            iconPosition="left"
                            className="w-full shadow-[0_0_20px_rgba(183,255,60,0.4)] cursor-pointer"
                          >
                            Download Pro Beginners Lite
                          </Button>
                          <p className="text-[11px] text-center font-mono text-[#A1A8B5]">
                            Free download (.zip) • Includes Blender Addon & Setup
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Sub-Tab 2: SOFTWARE (Left empty with Testing / Coming Soon stage) */}
            {ourToolsSubTab === 'software' && (
              <div className="py-16 sm:py-24 text-center max-w-xl mx-auto bg-[#171B24] rounded-3xl border border-[#232936] p-8 sm:p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#8B5CF6]/15 rounded-full blur-[110px] pointer-events-none" />

                {/* Stickers on Coming Soon Box */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                  <Sticker variant="amber" rotate="-rotate-3">
                    🧪 IN TESTING & QA
                  </Sticker>
                  <Sticker variant="purple" rotate="rotate-2">
                    ⚙️ STANDALONE UTILITIES
                  </Sticker>
                  <Sticker variant="cyan" rotate="-rotate-1">
                    🚀 LAUNCHING SOON
                  </Sticker>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-[#11141B] border border-[#8B5CF6]/40 flex items-center justify-center text-[#8B5CF6] mx-auto mb-5 shadow-[0_0_20px_rgba(139,92,246,0.25)]">
                  <Terminal className="w-8 h-8 animate-pulse text-[#B7FF3C]" />
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-white mb-2">
                  Custom Software Coming Soon
                </h3>

                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed mb-6 font-sans">
                  Our proprietary standalone game development utilities, automated LOD baking scripts, and asset verification tools are currently undergoing internal testing. We will be releasing them soon for creators.
                </p>

                <Button
                  to="/contact"
                  state={{ inquirySubject: `Notification request for upcoming Studio Software` }}
                  variant="secondary"
                  size="md"
                >
                  Notify Me When Released
                </Button>
              </div>
            )}

          </div>
        </section>
      )}

      {/* OPTION 2: INDUSTRY TOOLS WE USE */}
      {mainTab === 'industry-tools' && (
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header & Categories Bar with Stickers */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#232936]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-[#B7FF3C] uppercase tracking-wider font-semibold">
                    Production Pipeline Stack
                  </span>
                  <Sticker variant="cyan" rotate="-rotate-1" className="text-[10px] py-0.5">
                    // BATTLE-TESTED
                  </Sticker>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-white">
                  Industry Software We Rely On
                </h2>
              </div>

              {/* Search */}
              <div className="relative w-full lg:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A8B5]" />
                <input
                  type="text"
                  placeholder="Search engines, modeling tools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#171B24] border border-[#232936] rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder-[#A1A8B5]/60 focus:outline-none focus:border-[#B7FF3C] font-mono transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#A1A8B5] hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills with Stickers (Game Engines, 3D Modeling, Texturing, Dev) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
              {industryToolCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedIndustryCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    selectedIndustryCategory === cat
                      ? 'bg-[#B7FF3C] text-[#090A0F] font-bold shadow-[0_0_15px_rgba(183,255,60,0.35)] scale-[1.02]'
                      : 'bg-[#171B24] text-[#A1A8B5] hover:text-white border border-[#232936]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Tools Grid */}
            {filteredIndustryTools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredIndustryTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center max-w-md mx-auto bg-[#171B24] rounded-2xl border border-[#232936] p-8">
                <div className="w-12 h-12 rounded-xl bg-[#11141B] border border-[#232936] flex items-center justify-center text-[#B7FF3C] mx-auto mb-4">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-1">
                  No Software Found
                </h3>
                <p className="text-xs text-[#A1A8B5] mb-5">
                  No industry tools match your search "{searchQuery}".
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIndustryCategory('All Industry Tools');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#B7FF3C] text-[#090A0F] font-heading font-semibold text-xs tracking-wide"
                >
                  Reset Filter
                </button>
              </div>
            )}

          </div>
        </section>
      )}

      {/* Collaboration Callout with Tilted Stickers */}
      <section className="py-16 sm:py-24 bg-[#11141B] text-center border-t border-[#232936] relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#B7FF3C]/10 via-[#8B5CF6]/15 to-[#B7FF3C]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <Sticker variant="lime" rotate="-rotate-3">
              🚀 CUSTOM PIPELINE
            </Sticker>
            <Sticker variant="purple" rotate="rotate-2">
              ✦ BESPOKE AUTOMATION
            </Sticker>
          </div>

          <h2 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl font-extrabold uppercase text-white mb-4">
            Need Custom Plugins or Asset Optimization?{' '}
            <span className="text-gradient-lime block mt-1">
              Let's Build It.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#A1A8B5] max-w-xl mx-auto mb-8 leading-relaxed font-sans">
            We build bespoke pipeline automation scripts, custom Blender addons, and engine import presets for game studios and developers.
          </p>

          <Button
            to="/contact"
            state={{
              preselectedService: '3D Modeling',
              inquirySubject: `Custom Tool / Pipeline Inquiries`,
            }}
            variant="primary"
            size="lg"
            icon={ArrowRight}
            iconPosition="right"
            className="w-full sm:w-auto shadow-[0_0_25px_rgba(183,255,60,0.4)]"
          >
            Discuss Custom Tooling
          </Button>
        </div>
      </section>
    </div>
  );
}
