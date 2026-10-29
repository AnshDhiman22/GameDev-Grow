import React, { useState } from 'react';
import { Gauge, Info, Layers } from 'lucide-react';
import Badge from '../common/Badge';

const budgetProfiles = {
  pc_aaa: {
    name: 'Current-Gen PC / PS5 / Xbox Series X',
    note: 'Nanite and high-memory profiles. Prioritizes silhouette fidelity and micro-details.',
    budgets: {
      character: { lod0: '80,000 – 140,000 Tris', lod1: '40,000 Tris', lod2: '15,000 Tris', lod3: '4,000 Tris', texel: '10.24 px/cm' },
      weapon: { lod0: '25,000 – 45,000 Tris', lod1: '12,000 Tris', lod2: '5,000 Tris', lod3: '1,500 Tris', texel: '20.48 px/cm (FPS FOV)' },
      vehicle: { lod0: '60,000 – 120,000 Tris', lod1: '30,000 Tris', lod2: '10,000 Tris', lod3: '3,000 Tris', texel: '5.12 px/cm' },
      hero_prop: { lod0: '15,000 – 35,000 Tris', lod1: '8,000 Tris', lod2: '2,500 Tris', lod3: '800 Tris', texel: '10.24 px/cm' },
      environment_modular: { lod0: '2,000 – 8,000 Tris', lod1: '1,200 Tris', lod2: '500 Tris', lod3: '150 Tris', texel: '5.12 – 10.24 px/cm' },
    },
  },
  mid_pc: {
    name: 'Mainstream PC / Xbox Series S',
    note: 'Standard rasterization pipeline. Balances vertex shading cost with performance.',
    budgets: {
      character: { lod0: '35,000 – 60,000 Tris', lod1: '20,000 Tris', lod2: '8,000 Tris', lod3: '2,500 Tris', texel: '5.12 – 10.24 px/cm' },
      weapon: { lod0: '12,000 – 20,000 Tris', lod1: '6,000 Tris', lod2: '2,500 Tris', lod3: '800 Tris', texel: '10.24 – 20.48 px/cm' },
      vehicle: { lod0: '30,000 – 50,000 Tris', lod1: '15,000 Tris', lod2: '6,000 Tris', lod3: '1,800 Tris', texel: '5.12 px/cm' },
      hero_prop: { lod0: '8,000 – 16,000 Tris', lod1: '4,000 Tris', lod2: '1,500 Tris', lod3: '400 Tris', texel: '5.12 px/cm' },
      environment_modular: { lod0: '1,000 – 4,000 Tris', lod1: '600 Tris', lod2: '250 Tris', lod3: '80 Tris', texel: '5.12 px/cm' },
    },
  },
  nintendo_switch: {
    name: 'Nintendo Switch',
    note: 'Mobile GPU architecture with fill-rate and bandwidth constraints. Conservative budgets.',
    budgets: {
      character: { lod0: '12,000 – 25,000 Tris', lod1: '7,000 Tris', lod2: '3,000 Tris', lod3: '900 Tris', texel: '2.56 – 5.12 px/cm' },
      weapon: { lod0: '4,000 – 8,000 Tris', lod1: '2,000 Tris', lod2: '800 Tris', lod3: '250 Tris', texel: '5.12 px/cm' },
      vehicle: { lod0: '15,000 – 25,000 Tris', lod1: '8,000 Tris', lod2: '3,000 Tris', lod3: '800 Tris', texel: '2.56 px/cm' },
      hero_prop: { lod0: '3,000 – 6,000 Tris', lod1: '1,500 Tris', lod2: '600 Tris', lod3: '200 Tris', texel: '2.56 px/cm' },
      environment_modular: { lod0: '400 – 1,800 Tris', lod1: '250 Tris', lod2: '100 Tris', lod3: '40 Tris', texel: '2.56 px/cm' },
    },
  },
  mobile: {
    name: 'Mobile (iOS & Android)',
    note: 'Battery, thermal throttling, and tiled-GPU rendering optimizations.',
    budgets: {
      character: { lod0: '8,000 – 18,000 Tris', lod1: '4,500 Tris', lod2: '1,800 Tris', lod3: '600 Tris', texel: '2.56 px/cm' },
      weapon: { lod0: '2,500 – 6,000 Tris', lod1: '1,200 Tris', lod2: '500 Tris', lod3: '150 Tris', texel: '5.12 px/cm' },
      vehicle: { lod0: '8,000 – 16,000 Tris', lod1: '4,000 Tris', lod2: '1,500 Tris', lod3: '400 Tris', texel: '2.56 px/cm' },
      hero_prop: { lod0: '1,500 – 4,000 Tris', lod1: '800 Tris', lod2: '300 Tris', lod3: '100 Tris', texel: '2.56 px/cm' },
      environment_modular: { lod0: '200 – 1,000 Tris', lod1: '120 Tris', lod2: '50 Tris', lod3: '20 Tris', texel: '1.28 – 2.56 px/cm' },
    },
  },
};

export default function PolyBudgetCalculator() {
  const [platform, setPlatform] = useState('pc_aaa');
  const [assetType, setAssetType] = useState('character');

  const selectedProfile = budgetProfiles[platform];
  const spec = selectedProfile.budgets[assetType];

  return (
    <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Gauge className="w-5 h-5 text-[#B7FF3C]" />
            <h3 className="font-heading text-xl font-bold text-[#F5F7FA]">
              Polygon & LOD Budget Estimator
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#A1A8B5]">
            Industry standard target polygon budgets based on hardware profile and asset category.
          </p>
        </div>
        <Badge variant="lime" size="xs">
          Interactive Utility
        </Badge>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Platform Selector */}
        <div>
          <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
            Target Hardware Platform
          </label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full bg-[#11141B] border border-[#232936] rounded-xl px-4 py-2.5 text-sm text-[#F5F7FA] focus:outline-none focus:border-[#B7FF3C] font-mono cursor-pointer"
          >
            <option value="pc_aaa">Current-Gen PC / PS5 / Xbox Series X</option>
            <option value="mid_pc">Mainstream PC / Xbox Series S</option>
            <option value="nintendo_switch">Nintendo Switch</option>
            <option value="mobile">Mobile (iOS & Android)</option>
          </select>
        </div>

        {/* Asset Category Selector */}
        <div>
          <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
            Asset Category
          </label>
          <select
            value={assetType}
            onChange={(e) => setAssetType(e.target.value)}
            className="w-full bg-[#11141B] border border-[#232936] rounded-xl px-4 py-2.5 text-sm text-[#F5F7FA] focus:outline-none focus:border-[#B7FF3C] font-mono cursor-pointer"
          >
            <option value="character">Hero Character / Boss</option>
            <option value="weapon">Primary Weapon (FPS / TPS)</option>
            <option value="vehicle">Drivable Vehicle / Rig</option>
            <option value="hero_prop">Hero Prop / Interactive Setpiece</option>
            <option value="environment_modular">Modular Environment Piece</option>
          </select>
        </div>
      </div>

      {/* Target Spec Display */}
      <div className="bg-[#11141B] rounded-xl p-5 border border-[#232936]">
        <div className="mb-4 pb-4 border-b border-[#232936]">
          <span className="text-xs font-mono text-[#B7FF3C] uppercase tracking-wider block">
            Recommended Base Budget (LOD0)
          </span>
          <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F5F7FA] mt-1">
            {spec.lod0}
          </div>
          <p className="text-xs text-[#A1A8B5] mt-1">{selectedProfile.note}</p>
        </div>

        {/* LOD Hierarchy Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs mb-4">
          <div className="bg-[#171B24] p-3 rounded-lg border border-[#232936]">
            <span className="text-[#A1A8B5] block text-[10px]">LOD1 (~50%)</span>
            <span className="text-[#F5F7FA] font-bold">{spec.lod1}</span>
          </div>
          <div className="bg-[#171B24] p-3 rounded-lg border border-[#232936]">
            <span className="text-[#A1A8B5] block text-[10px]">LOD2 (~20%)</span>
            <span className="text-[#F5F7FA] font-bold">{spec.lod2}</span>
          </div>
          <div className="bg-[#171B24] p-3 rounded-lg border border-[#232936]">
            <span className="text-[#A1A8B5] block text-[10px]">LOD3 (~5%)</span>
            <span className="text-[#F5F7FA] font-bold">{spec.lod3}</span>
          </div>
          <div className="bg-[#171B24] p-3 rounded-lg border border-[#232936]">
            <span className="text-[#A1A8B5] block text-[10px]">Target Texel Density</span>
            <span className="text-[#B7FF3C] font-bold">{spec.texel}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-[#A1A8B5]/80 italic">
          <Info className="w-3.5 h-3.5 text-[#B7FF3C] shrink-0" />
          <span>Note: Estimates are guidelines for standard rasterization engines. Nanite virtualized geometry can scale higher if overdraw is managed.</span>
        </div>
      </div>
    </div>
  );
}
