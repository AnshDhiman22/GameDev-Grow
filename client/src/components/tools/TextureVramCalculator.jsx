import React, { useState } from 'react';
import { Layers, HardDrive, Sparkles } from 'lucide-react';
import Badge from '../common/Badge';

export default function TextureVramCalculator() {
  const [resolution, setResolution] = useState(2048);
  const [textureCount, setTextureCount] = useState(4); // e.g. Albedo, Normal, ORM, Emissive
  const [format, setFormat] = useState('bc7'); // 'bc7', 'dxt1', 'rgba8', 'rgba16f'

  // Bytes per pixel / block calculation with Mipmaps (Mipmaps add 33.3% memory)
  const formatMultipliers = {
    bc7: { name: 'BC7 / DXT5 (1 byte/px compressed)', bytesPerPixel: 1.0, bppNote: 'Standard PBR color & normal compression' },
    bc1: { name: 'BC1 / DXT1 (0.5 byte/px compressed)', bytesPerPixel: 0.5, bppNote: 'No alpha / channel masks' },
    rgba8: { name: 'RGBA8 Uncompressed (4 bytes/px)', bytesPerPixel: 4.0, bppNote: 'High memory uncompressed UI / LUTs' },
    rgba16f: { name: 'RGBA16F HDR (8 bytes/px)', bytesPerPixel: 8.0, bppNote: 'Float precision render targets' },
  };

  const selectedFormat = formatMultipliers[format];

  // Base texture memory in bytes = width * height * bytesPerPixel
  const baseBytes = resolution * resolution * selectedFormat.bytesPerPixel;
  // With Mipmaps = base * 1.3333
  const withMipmapsBytes = baseBytes * 1.3333;
  // Total for N textures in MegaBytes
  const totalMb = ((withMipmapsBytes * textureCount) / (1024 * 1024)).toFixed(2);
  const rawTotalMb = (((resolution * resolution * 4 * 1.3333) * textureCount) / (1024 * 1024)).toFixed(2);
  const savedMb = (parseFloat(rawTotalMb) - parseFloat(totalMb)).toFixed(2);

  return (
    <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <HardDrive className="w-5 h-5 text-[#8B5CF6]" />
            <h3 className="font-heading text-xl font-bold text-[#F5F7FA]">
              Texture VRAM & Memory Footprint Calculator
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#A1A8B5]">
            Calculate real GPU video memory consumption for texture sets with mipmaps in Unreal Engine & Unity.
          </p>
        </div>
        <Badge variant="purple" size="xs">
          Engine Optimization
        </Badge>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {/* Resolution */}
        <div>
          <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
            Texture Resolution
          </label>
          <select
            value={resolution}
            onChange={(e) => setResolution(Number(e.target.value))}
            className="w-full bg-[#11141B] border border-[#232936] rounded-xl px-4 py-2.5 text-sm text-[#F5F7FA] focus:outline-none focus:border-[#8B5CF6] font-mono cursor-pointer"
          >
            <option value={512}>512 x 512 (Props/Foliage)</option>
            <option value={1024}>1024 x 1024 (1K Standard)</option>
            <option value={2048}>2048 x 2048 (2K Standard Hero)</option>
            <option value={4096}>4096 x 4096 (4K Cinematic)</option>
            <option value={8192}>8192 x 8192 (8K Massive Trim)</option>
          </select>
        </div>

        {/* Texture Count */}
        <div>
          <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
            Maps in Set: <span className="text-[#B7FF3C]">{textureCount}</span>
          </label>
          <select
            value={textureCount}
            onChange={(e) => setTextureCount(Number(e.target.value))}
            className="w-full bg-[#11141B] border border-[#232936] rounded-xl px-4 py-2.5 text-sm text-[#F5F7FA] focus:outline-none focus:border-[#8B5CF6] font-mono cursor-pointer"
          >
            <option value={1}>1 Map (Albedo only)</option>
            <option value={3}>3 Maps (Albedo, Normal, ORM Packed)</option>
            <option value={4}>4 Maps (Albedo, Normal, ORM, Emissive)</option>
            <option value={5}>5 Maps (Full Studio PBR + Detail Normal)</option>
          </select>
        </div>

        {/* Compression Format */}
        <div>
          <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
            Texture Compression
          </label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full bg-[#11141B] border border-[#232936] rounded-xl px-4 py-2.5 text-sm text-[#F5F7FA] focus:outline-none focus:border-[#8B5CF6] font-mono cursor-pointer"
          >
            <option value="bc7">BC7 / DXT5 (Standard PBR)</option>
            <option value="bc1">BC1 / DXT1 (Masks / No Alpha)</option>
            <option value="rgba8">RGBA8 (Uncompressed 32-bit)</option>
            <option value="rgba16f">RGBA16F (HDR 64-bit)</option>
          </select>
        </div>
      </div>

      {/* Result Card */}
      <div className="bg-[#11141B] rounded-xl p-5 border border-[#232936] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-mono text-[#8B5CF6] uppercase tracking-wider block">
            Estimated Active GPU VRAM
          </span>
          <div className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F7FA] mt-1 flex items-baseline gap-2">
            <span>{totalMb} MB</span>
            <span className="text-xs font-mono text-[#A1A8B5]">({resolution}x{resolution} × {textureCount} maps)</span>
          </div>
          <p className="text-xs text-[#A1A8B5] mt-1">{selectedFormat.bppNote}</p>
        </div>

        {format !== 'rgba8' && (
          <div className="sm:border-l sm:border-[#232936] sm:pl-6 text-left sm:text-right">
            <span className="text-xs font-mono text-[#B7FF3C] uppercase block">
              VRAM Saved vs Uncompressed
            </span>
            <span className="text-xl font-heading font-bold text-[#B7FF3C]">
              +{savedMb} MB saved
            </span>
            <span className="text-[11px] block font-mono text-[#A1A8B5] mt-0.5">
              (~{((1 - totalMb / rawTotalMb) * 100).toFixed(0)}% reduction)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
