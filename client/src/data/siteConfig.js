/**
 * Central site configuration for GameDev Grow.
 * Edit all brand details, placeholders, social URLs, and contact info here.
 */

export const siteConfig = {
  name: 'GameDev Grow',
  shortName: 'GDG',
  tagline: 'We Build Worlds. You Imagine Them.',
  subTagline: 'From game-ready 3D assets to complete interactive experiences, GameDev Grow helps indie developers and game studios turn ambitious ideas into reality.',
  studioType: 'Game Development & 3D Art Studio',
  
  // Contact & Inquiries (Configurable placeholders)
  contactEmail: 'contact@gamedevgrow.com',
  businessEmail: 'business@gamedevgrow.com',
  turnaroundTime: '24-48 hours',
  availabilityStatus: 'Available for New Projects (Q1-Q2)',
  location: 'Remote Studio / Global Collaborations',
  discordUrl: 'https://discord.gg/kcs6S4Fwav',
  discordPurpose: 'Work Opportunities & Game Dev Community',

  // Social Links (Placeholders - easily replaceable)
  socials: [
    { name: 'ArtStation', url: 'https://artstation.com', handle: 'gamedevgrow' },
    { name: 'X / Twitter', url: 'https://twitter.com', handle: '@gamedevgrow' },
    { name: 'GitHub', url: 'https://github.com', handle: 'gamedevgrow' },
    { name: 'Discord', url: 'https://discord.gg/kcs6S4Fwav', handle: 'GameDevGrow' },
    { name: 'YouTube', url: 'https://youtube.com', handle: '@GameDevGrowStudio' },
    { name: 'Sketchfab', url: 'https://sketchfab.com', handle: 'gamedevgrow' },
  ],

  // Core navigation routes
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Our Games', path: '/games' },
    { label: 'Assets', path: '/assets' },
    { label: 'Tools', path: '/tools' },
    { label: 'Contact', path: '/contact' },
  ],

  // Studio Capabilities / Pillars
  capabilities: [
    {
      title: 'Custom-Made 3D Models',
      desc: 'Bespoke high-to-low poly modeling built specifically for your visual art style, from hard-surface sci-fi to stylized hand-painted fantasy.',
      icon: 'Box',
    },
    {
      title: 'Game-Ready Optimization',
      desc: 'Clean manifold topology, optimized UV unwrap layouts, efficient draw calls, baked normal maps, and multi-tier LOD generations.',
      icon: 'Zap',
    },
    {
      title: 'Engine-Agnostic Workflows',
      desc: 'Full compatibility with Unreal Engine 5 (Nanite/Lumen), Unity (URP/HDRP), and Godot 4. Rigged and tested in target engines.',
      icon: 'Cpu',
    },
    {
      title: 'Indie-Friendly Collaboration',
      desc: 'Milestone-based sprints, transparent versioning, and flexible scopes tailored for indie teams and scaling game studios.',
      icon: 'Users',
    },
    {
      title: 'Clear Technical Pipeline',
      desc: 'Consistent naming conventions, standardized collision meshes, socket placements, and PBR channel packing (ORM/RMA).',
      icon: 'Layers',
    },
    {
      title: 'Performance Conscious',
      desc: 'Strict polygon budgets, draw-call reduction, and texture compression strategies to ensure smooth 60+ FPS on target hardware.',
      icon: 'Gauge',
    },
  ],

  // 4-step development process
  processSteps: [
    {
      step: '01',
      title: 'Discover',
      tag: 'Concept & Scoping',
      desc: 'We analyze your concept art, game design documents, target art direction, hardware specs, and milestone timelines.',
    },
    {
      step: '02',
      title: 'Design',
      tag: 'Technical Pre-viz',
      desc: 'Establish geometry benchmarks, UV density standards, PBR material palettes, and prototype graybox test meshes.',
    },
    {
      step: '03',
      title: 'Create',
      tag: 'High-Fidelity Production',
      desc: 'Sculpt, retopologize, bake, texture, rig, and implement gameplay mechanics with periodic test builds for your feedback.',
    },
    {
      step: '04',
      title: 'Deliver',
      tag: 'Engine Ready Package',
      desc: 'Deliver production-ready FBX/OBJ/Blend files, packaged Unreal/Unity projects, LOD sets, and documentation.',
    },
  ],

  // Disclaimer / Transparent note
  disclaimer: 'Demonstration portfolio assets & project concepts displayed for studio showcase and capability visualization purposes. All rights and trademarks belong to their respective creators.',
};
