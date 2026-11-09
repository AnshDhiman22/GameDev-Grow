import React, { useState } from 'react';
import { ArrowRight, Compass, Box, Cpu, Sparkles, Layers, ShieldCheck, HeartHandshake, Zap, Target, Flame, Smartphone, Check, Terminal } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import ImageWithFallback from '../components/common/ImageWithFallback';
import InteractiveMeshInspector3D from '../components/interactive/InteractiveMeshInspector3D';
import TeamSection from '../components/common/TeamSection';
import SEO from '../components/common/SEO';
import { siteConfig } from '../data/siteConfig';

// Reusable Creative Gaming Sticker Component
function Sticker({ children, variant = 'lime', rotate = '-rotate-2', className = '' }) {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 border-[#B7FF3C]/50 text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.2)]',
    purple: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.2)]',
    cyan: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]',
    amber: 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed font-mono text-[11px] font-bold tracking-wider uppercase select-none transition-all duration-300 hover:rotate-0 hover:scale-105 backdrop-blur-md ${rotate} ${variantStyles[variant] || variantStyles.lime} ${className}`}
    >
      {children}
    </span>
  );
}

export default function About() {
  const [heroVisual, setHeroVisual] = useState('3d-mesh'); // '3d-mesh' or 'workspace'
  const workflowPhases = [
    {
      phase: 'Phase 01',
      code: 'SYS::CONCEPT_DISCOVERY',
      sticker: '01 // SPEC_SCOPED',
      title: 'Concept & Technical Discovery',
      desc: 'We examine your game design document, reference boards, target platform limitations, and engine specifications before modeling a single vertex.',
    },
    {
      phase: 'Phase 02',
      code: 'SYS::GRAYBOX_TEST',
      sticker: '02 // PROPORTIONS_OK',
      title: 'Grayboxing & Proportions',
      desc: 'Rapid blockouts and test meshes tested directly inside your game engine to ensure gameplay scale, silhouette readability, and camera FOV match.',
    },
    {
      phase: 'Phase 03',
      code: 'SYS::SCULPT_TOPO',
      sticker: '03 // CLEAN_QUADS',
      title: 'High-Poly Sculpt & Topology',
      desc: 'Detailed subdivision or ZBrush sculpting followed by clean manual retopology with deliberate edge loops for smooth deformations and normal bakes.',
    },
    {
      phase: 'Phase 04',
      code: 'SYS::PBR_MATERIALIZE',
      sticker: '04 // 4K_BAKED',
      title: 'PBR Texturing & Shaders',
      desc: 'Substance 3D texturing adhering strictly to PBR energy conservation, texel density requirements, and ORM channel packing for target engines.',
    },
    {
      phase: 'Phase 05',
      code: 'SYS::ENGINE_VERIFY',
      sticker: '05 // RUNTIME_PASSED',
      title: 'Engine QA & Final Delivery',
      desc: 'Complete inspection of pivots, transforms, collision meshes, LOD tiers, and lightmap UVs before handing off production-ready assets.',
    },
  ];

  const corePillars = [
    {
      icon: Target,
      tag: 'BENCHMARK: 60+ FPS',
      sticker: '⚡ 60 FPS CERTIFIED',
      stickerVariant: 'lime',
      title: 'Performance First',
      desc: 'We respect frametime budgets. High polycounts mean nothing if an asset tanks performance on player hardware.',
    },
    {
      icon: Sparkles,
      tag: 'ART: STYLE LOCK',
      sticker: '🎨 BESPOKE TOON / REALISM',
      stickerVariant: 'purple',
      title: 'Artistic Fidelity',
      desc: 'From hyper-stylized hand-painted textures to gritty hard-surface sci-fi, we match your project’s bespoke art style.',
    },
    {
      icon: HeartHandshake,
      tag: 'AGILE: SPRINT SESSIONS',
      sticker: '🤝 ZERO RED TAPE',
      stickerVariant: 'amber',
      title: 'Indie Partnership',
      desc: 'We collaborate closely with solo developers and indie studios through agile milestone sprints without bureaucratic overhead.',
    },
    {
      icon: Cpu,
      tag: 'ENGINE: NATIVE IMPORT',
      sticker: '🚀 UNREAL • UNITY • GODOT',
      stickerVariant: 'cyan',
      title: 'Engine Fluency',
      desc: 'Deep familiarity with Unreal Engine 5, Unity, and Godot 4 ensures assets drop into your project without translation errors.',
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#090A0F] text-[#F5F7FA]">
      <SEO
        title="About Us | GameDev Grow - Game Dev Studio & Core Team | Ansh Dhiman"
        description="Learn about GameDev Grow game development studio. Meet Founder Ansh Dhiman (lazy piece), Partner Jaimin Morabiya (leon), and Partner Shakti (Monk). Available for game dev work, 3D modeling, and interactive production."
        keywords="about GameDev Grow, game dev, game dev for work, hire game dev, Ansh Dhiman, lazy piece, Jaimin Morabiya, Shakti, Monk, game development studio, indie game studio, level designer, systems designer"
        canonicalPath="/about"
      />
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#232936]">
        <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#B7FF3C]/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left 7 Columns: Stunning Typography & Stickers */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Studio Terminal & Top Sticker Row */}
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="lime" dot size="sm">
                  About GameDev Grow Studio
                </Badge>
                <Sticker variant="purple" rotate="rotate-2">
                  ✦ 3D ART & GAME LAB
                </Sticker>
                <Sticker variant="lime" rotate="-rotate-3">
                  🔥 SHIPPED ON ANDROID
                </Sticker>
              </div>

              {/* Main Headline with Gradient & Neon Drop-Shadow */}
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-[#B7FF3C] block font-semibold">
                  // STUDIO MANIFESTO 01
                </span>
                <h1 className="font-heading text-3xl min-[380px]:text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-[#F5F7FA] leading-[1.05]">
                  Small Ideas.{' '}
                  <span className="text-gradient-lime drop-shadow-[0_0_20px_rgba(183,255,60,0.45)] block mt-1">
                    Big Worlds.
                  </span>
                </h1>
              </div>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg lg:text-xl text-[#A1A8B5] leading-relaxed max-w-2xl font-sans">
                We create the 3D models, atmospheric environments, and interactive gameplay mechanics that help developers transform raw imagination into memorable player experiences.
              </p>

              {/* Creative Studio Quote Callout Box */}
              <div className="relative p-4 sm:p-5 rounded-xl bg-[#11141B]/90 border-l-4 border-l-[#B7FF3C] border border-[#232936] backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <Terminal className="w-5 h-5 text-[#B7FF3C] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-mono text-[#F5F7FA] italic leading-relaxed">
                    "We don't just export geometry. We engineer runtime-ready assets with deliberate edge loops, clean UVs, and optimized draw-call budgets."
                  </p>
                </div>
              </div>

              {/* Action Buttons & Stickers */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <Button
                  to="/contact"
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  iconPosition="right"
                  className="w-full sm:w-auto shadow-[0_0_20px_rgba(183,255,60,0.35)]"
                >
                  Work With Us
                </Button>
                <Button
                  to="/games"
                  variant="secondary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  View Darkest Ritual
                </Button>

                <Sticker variant="cyan" rotate="rotate-3" className="self-start sm:self-auto">
                  👾 100% INDIE-FRIENDLY
                </Sticker>
              </div>
            </div>

            {/* Right 5 Columns: Creative 3D Engine & Workspace Showcase with Floating Stickers */}
            <div className="lg:col-span-5 relative">
              
              {/* Floating Sticker: Top Right */}
              <div className="absolute -top-5 -right-3 z-20 flex items-center gap-2">
                <Sticker variant="lime" rotate="rotate-6" className="shadow-2xl">
                  ⚡ 3D ENGINE VIEWPORT
                </Sticker>
                <Sticker variant="purple" rotate="-rotate-3" className="shadow-2xl">
                  🎮 INTERACTIVE 3D
                </Sticker>
              </div>

              {/* Card Container with Visual Mode Switcher */}
              <div className="rounded-3xl border border-[#232936] bg-[#11141B] p-4 shadow-[0_25px_60px_rgba(0,0,0,0.85)] relative">
                
                {/* Header View Switcher */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#232936]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B7FF3C] animate-pulse" />
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      {heroVisual === '3d-mesh' ? '3D Engine Geometry' : 'Studio Workspace'}
                    </span>
                  </div>

                  <div className="inline-flex items-center p-1 rounded-xl bg-[#090A0F] border border-[#232936] text-[10px] font-mono">
                    <button
                      type="button"
                      onClick={() => setHeroVisual('3d-mesh')}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
                        heroVisual === '3d-mesh' ? 'bg-[#B7FF3C] text-[#090A0F] font-bold' : 'text-[#A1A8B5] hover:text-white'
                      }`}
                    >
                      3D Mesh
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroVisual('workspace')}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
                        heroVisual === 'workspace' ? 'bg-[#B7FF3C] text-[#090A0F] font-bold' : 'text-[#A1A8B5] hover:text-white'
                      }`}
                    >
                      Workspace
                    </button>
                  </div>
                </div>

                {/* View Content */}
                {heroVisual === '3d-mesh' ? (
                  <div className="rounded-2xl overflow-hidden">
                    <InteractiveMeshInspector3D className="border-0 p-0 shadow-none bg-transparent" />
                  </div>
                ) : (
                  <div className="rounded-2xl overflow-hidden relative group">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80"
                      alt="GameDev Grow Studio Workspace & 3D Art Pipeline"
                      aspectRatio="aspect-[4/3]"
                      category="Studio Environment"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#11141B] via-transparent to-transparent opacity-60" />
                  </div>
                )}
              </div>

              {/* Floating Sticker: Bottom Left */}
              <div className="absolute -bottom-5 -left-4 z-20">
                <Sticker variant="purple" rotate="-rotate-3" className="shadow-2xl">
                  🎮 CREATORS OF DARKEST RITUAL
                </Sticker>
              </div>

              {/* Floating Tech Pill */}
              <div className="absolute -bottom-5 right-2 z-10 bg-[#090A0F]/90 backdrop-blur-md border border-[#232936] rounded-xl px-3 py-1.5 text-[10px] font-mono text-[#F5F7FA] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#B7FF3C] animate-pulse" />
                <span>Active 3D Production Pipeline</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Who We Are & Our Mission Section */}
      <section className="py-20 sm:py-24 bg-[#11141B] border-b border-[#232936] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-stretch">
            
            {/* Who We Are Card */}
            <div className="bg-[#171B24] p-8 sm:p-10 rounded-3xl border border-[#232936] space-y-5 relative hover:border-[#B7FF3C]/50 transition-all duration-300 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#11141B] border border-[#B7FF3C]/30 flex items-center justify-center text-[#B7FF3C] shadow-[0_0_15px_rgba(183,255,60,0.15)]">
                    <Box className="w-7 h-7" />
                  </div>
                  <Sticker variant="lime" rotate="rotate-2">
                    // STUDIO IDENTITY
                  </Sticker>
                </div>

                <span className="text-xs font-mono uppercase tracking-wider text-[#B7FF3C] font-semibold">
                  SYS::IDENTITY_CORE
                </span>
                <h2 className="font-heading text-3xl font-extrabold text-white uppercase mt-1 mb-4">
                  Who We Are
                </h2>
                <p className="text-sm sm:text-base text-[#A1A8B5] leading-relaxed">
                  GameDev Grow is a dedicated game development and 3D art studio founded on a passion for interactive worlds. We partner with solo indie creators, mid-sized studios, and virtual production teams to provide flexible 3D asset creation, environment kitbashing, and game systems engineering.
                </p>
                <p className="text-sm sm:text-base text-[#A1A8B5] leading-relaxed mt-3">
                  Rather than acting like an impersonal agency, we operate as an embedded extension of your team, respecting your lore, art direction, and engine pipeline constraints.
                </p>
              </div>

              <div className="pt-5 border-t border-[#232936] flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono text-[#A1A8B5]">Toolkit:</span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#11141B] border border-[#232936] text-white">Blender 4</span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#11141B] border border-[#232936] text-white">ZBrush</span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#11141B] border border-[#232936] text-white">Substance 3D</span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#11141B] border border-[#232936] text-[#B7FF3C]">Unity & Unreal</span>
              </div>
            </div>

            {/* Our Mission Card */}
            <div className="bg-[#171B24] p-8 sm:p-10 rounded-3xl border border-[#232936] space-y-5 relative hover:border-[#8B5CF6]/50 transition-all duration-300 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#11141B] border border-[#8B5CF6]/30 flex items-center justify-center text-[#8B5CF6] shadow-[0_0_15px_rgba(139,92,246,0.15)]">
                    <Compass className="w-7 h-7" />
                  </div>
                  <Sticker variant="purple" rotate="-rotate-2">
                    // GUIDING PURPOSE
                  </Sticker>
                </div>

                <span className="text-xs font-mono uppercase tracking-wider text-[#8B5CF6] font-semibold">
                  SYS::MISSION_TARGET
                </span>
                <h2 className="font-heading text-3xl font-extrabold text-white uppercase mt-1 mb-4">
                  Our Mission
                </h2>
                <p className="text-sm sm:text-base text-[#A1A8B5] leading-relaxed">
                  To empower game creators with production-grade 3D art, optimized modular kits, and gameplay mechanics that remove technical bottlenecks and accelerate release timelines.
                </p>
                <p className="text-sm sm:text-base text-[#A1A8B5] leading-relaxed mt-3">
                  We believe great games should not be held back by broken topologies, poorly baked normals, or chaotic asset structures. We build assets that work right the first time you drag them into your project viewport.
                </p>
              </div>

              <div className="pt-5 border-t border-[#232936] flex items-center justify-between text-xs font-mono text-[#B7FF3C]">
                <span>✓ Production-Grade Assets</span>
                <span className="text-[#8B5CF6]">✓ Zero Broken Normal Seams</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Team Members Section */}
      <TeamSection bg="bg-[#090A0F]" />

      {/* What We Do - Core Specializations */}
      <section className="py-20 sm:py-24 bg-[#11141B] border-b border-[#232936]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="OUR CRAFT"
            title="WHAT WE DO"
            subtitle="Comprehensive 3D Modeling & Interactive Production"
            description="Our services cover the full trajectory of game asset creation, from first concept silhouette to final engine integration."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Service 1 */}
            <div className="group bg-[#171B24] border border-[#232936] p-7 rounded-2xl hover:border-[#B7FF3C]/50 hover:shadow-[0_10px_30px_rgba(183,255,60,0.1)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-mono text-[#B7FF3C] font-extrabold">01</span>
                  <Sticker variant="lime" rotate="rotate-1" className="text-[10px] py-0.5">
                    HIGH-TO-LOW
                  </Sticker>
                </div>
                <span className="text-[10px] font-mono text-[#A1A8B5] block mb-1">
                  // SCULPT_CORE
                </span>
                <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-[#B7FF3C] transition-colors">
                  3D Modeling
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
                  Hard-surface armor, mechanical weapons, hero props, and organic characters sculpted in ZBrush and Blender.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#232936] text-[11px] font-mono text-[#B7FF3C]">
                ZBrush • Blender Quad Mesh
              </div>
            </div>

            {/* Service 2 */}
            <div className="group bg-[#171B24] border border-[#232936] p-7 rounded-2xl hover:border-[#8B5CF6]/50 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-mono text-[#8B5CF6] font-extrabold">02</span>
                  <Sticker variant="purple" rotate="-rotate-2" className="text-[10px] py-0.5">
                    PBR OPTIMIZED
                  </Sticker>
                </div>
                <span className="text-[10px] font-mono text-[#A1A8B5] block mb-1">
                  // PBR_MAPS
                </span>
                <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-[#8B5CF6] transition-colors">
                  Asset Creation
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
                  Clean low-poly meshes with baked curvature, ambient occlusion, normal maps, and channel-packed PBR textures.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#232936] text-[11px] font-mono text-[#8B5CF6]">
                Substance 3D • ORM Channels
              </div>
            </div>

            {/* Service 3 */}
            <div className="group bg-[#171B24] border border-[#232936] p-7 rounded-2xl hover:border-[#B7FF3C]/50 hover:shadow-[0_10px_30px_rgba(183,255,60,0.1)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-mono text-[#B7FF3C] font-extrabold">03</span>
                  <Sticker variant="lime" rotate="rotate-2" className="text-[10px] py-0.5">
                    MODULAR SETS
                  </Sticker>
                </div>
                <span className="text-[10px] font-mono text-[#A1A8B5] block mb-1">
                  // BIOME_KIT
                </span>
                <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-[#B7FF3C] transition-colors">
                  Environment Design
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
                  Modular architecture kits, terrain blending, atmospheric lighting, and scene composition for immersive levels.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#232936] text-[11px] font-mono text-[#B7FF3C]">
                Grid-Snapped • Nanite Ready
              </div>
            </div>

            {/* Service 4 */}
            <div className="group bg-[#171B24] border border-[#232936] p-7 rounded-2xl hover:border-[#8B5CF6]/50 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-mono text-[#8B5CF6] font-extrabold">04</span>
                  <Sticker variant="purple" rotate="-rotate-1" className="text-[10px] py-0.5">
                    MOBILE & DESKTOP
                  </Sticker>
                </div>
                <span className="text-[10px] font-mono text-[#A1A8B5] block mb-1">
                  // LOGIC_RIG
                </span>
                <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-[#8B5CF6] transition-colors">
                  Game Systems
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
                  Prototyping player controllers, interaction logic, inventory systems, and sound-reactive AI in Unreal & Unity.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#232936] text-[11px] font-mono text-[#8B5CF6]">
                Blueprints • C# Systems
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Workflow */}
      <section className="py-20 sm:py-24 bg-[#090A0F] border-b border-[#232936]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="STUDIO METHODOLOGY"
            title="OUR PRODUCTION WORKFLOW"
            subtitle="Structured Checkpoints Ensuring Zero Guesswork"
            description="Every asset passes through structured quality checkpoints to catch topology, baking, or scale errors early."
            align="center"
          />

          <div className="space-y-4 max-w-4xl mx-auto mt-10">
            {workflowPhases.map((phase, idx) => (
              <div
                key={idx}
                className="group bg-[#171B24] border border-[#232936] rounded-2xl p-6 transition-all hover:border-[#B7FF3C]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <span className="font-mono text-xs text-[#B7FF3C] bg-[#B7FF3C]/10 px-3 py-1.5 rounded-lg border border-[#B7FF3C]/30 shrink-0 font-bold">
                    {phase.phase}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-mono text-[#A1A8B5]">{phase.code}</span>
                      <Sticker variant="lime" rotate="rotate-1" className="text-[9px] py-0 px-2">
                        {phase.sticker}
                      </Sticker>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white group-hover:text-[#B7FF3C] transition-colors">
                      {phase.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A8B5] mt-1 leading-relaxed">
                      {phase.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Creative Approach / Core Pillars */}
      <section className="py-20 sm:py-24 bg-[#11141B] border-b border-[#232936]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="STUDIO VALUES"
            title="OUR CREATIVE APPROACH"
            subtitle="Four Principles that Guide Every Vertex We Sculpt"
            description="We bridge the gap between concept art vision and real-time execution."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {corePillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#171B24] border border-[#232936] rounded-2xl p-7 hover:border-[#B7FF3C]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#11141B] border border-[#232936] flex items-center justify-center text-[#B7FF3C]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <Sticker variant={pillar.stickerVariant} rotate="rotate-2" className="text-[10px]">
                        {pillar.sticker}
                      </Sticker>
                    </div>

                    <span className="text-[10px] font-mono text-[#A1A8B5] block mb-1">
                      {pillar.tag}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#232936] flex items-center gap-1.5 text-[11px] font-mono text-[#B7FF3C]">
                    <Check className="w-3.5 h-3.5" />
                    <span>Studio Standard</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Creative Call to Action with Tilted Stickers */}
      <section className="py-16 sm:py-24 bg-[#090A0F] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#B7FF3C]/10 via-[#8B5CF6]/15 to-[#B7FF3C]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <Sticker variant="lime" rotate="-rotate-3">
              🚀 NEW PROJECTS OPEN
            </Sticker>
            <Sticker variant="purple" rotate="rotate-2">
              ✦ SPRINT COLLABORATIONS
            </Sticker>
          </div>

          <h2 className="font-heading text-2xl min-[380px]:text-3xl sm:text-5xl font-extrabold uppercase text-white mb-4">
            Have a Project in Mind?{' '}
            <span className="text-gradient-lime block mt-1">
              Let's Bring It To Life.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#A1A8B5] max-w-xl mx-auto mb-8 leading-relaxed font-sans">
            Tell us about your game world, technical constraints, and milestone targets. We'd love to explore how we can collaborate.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              className="w-full sm:w-auto shadow-[0_0_25px_rgba(183,255,60,0.4)]"
            >
              Work With Us
            </Button>
            <Button
              to="/games"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore Darkest Ritual
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
