import React, { useState } from 'react';
import { CheckSquare, Square, CheckCircle, RotateCcw, Copy, Check } from 'lucide-react';
import Badge from '../common/Badge';

const defaultChecklist = [
  { id: 1, text: 'Pivot point placed intentionally at world origin (0,0,0) or model base', checked: false },
  { id: 2, text: 'Transforms frozen (Scale at 1.0, 1.0, 1.0, Rotation at 0, 0, 0)', checked: false },
  { id: 3, text: 'No N-gons present (All faces are clean Quads or Triangulated)', checked: false },
  { id: 4, text: 'UV layout strictly packed within 0-1 UV space with zero overlapping islands', checked: false },
  { id: 5, text: 'Texel density uniform across asset surfaces and matching project budget', checked: false },
  { id: 6, text: 'Custom UCX or Box collision hull created and properly named (e.g. UCX_AssetName)', checked: false },
  { id: 7, text: 'Vertex normals unlocked, smoothed, and matching baked normal tangent space (MikkTSpace)', checked: false },
  { id: 8, text: 'LOD hierarchy created, verified for silhouette popping, and named (LOD0 to LOD3)', checked: false },
  { id: 9, text: 'Material slots consolidated (Minimizing material count to reduce draw calls)', checked: false },
  { id: 10, text: 'PBR channel packing verified (R: Ambient Occlusion, G: Roughness, B: Metallic)', checked: false },
];

export default function AssetPreflightChecklist() {
  const [items, setItems] = useState(defaultChecklist);
  const [copied, setCopied] = useState(false);

  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const resetAll = () => {
    setItems(defaultChecklist);
  };

  const checkAll = () => {
    setItems((prev) => prev.map((item) => ({ ...item, checked: true })));
  };

  const checkedCount = items.filter((i) => i.checked).length;
  const progressPercent = Math.round((checkedCount / items.length) * 100);

  const copyStatus = () => {
    const text = items
      .map((item) => `[${item.checked ? 'X' : ' '}] ${item.text}`)
      .join('\n');
    navigator.clipboard.writeText(`GameDev Grow Pre-Flight Asset Verification (${progressPercent}% Complete):\n\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="w-5 h-5 text-[#B7FF3C]" />
            <h3 className="font-heading text-xl font-bold text-[#F5F7FA]">
              Game Asset Pre-Flight QA Checklist
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#A1A8B5]">
            Run through our studio verification pipeline before exporting FBX/GLTF assets to game engines.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={progressPercent === 100 ? 'lime' : 'default'} size="sm">
            {progressPercent}% Engine Ready
          </Badge>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#11141B] h-2 rounded-full overflow-hidden mb-6 border border-[#232936]">
        <div
          className="h-full bg-gradient-to-r from-[#B7FF3C] to-[#8B5CF6] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Interactive Item List */}
      <div className="space-y-2.5 mb-6">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none text-xs sm:text-sm ${
              item.checked
                ? 'bg-[#B7FF3C]/5 border-[#B7FF3C]/30 text-[#F5F7FA]'
                : 'bg-[#11141B] border-[#232936] text-[#A1A8B5] hover:border-[#232936]/80 hover:text-white'
            }`}
          >
            <button
              type="button"
              className="mt-0.5 shrink-0 text-[#B7FF3C] focus:outline-none"
              aria-label="Toggle item"
            >
              {item.checked ? (
                <CheckSquare className="w-4 h-4 text-[#B7FF3C]" />
              ) : (
                <Square className="w-4 h-4 text-[#A1A8B5]" />
              )}
            </button>
            <span className={item.checked ? 'line-through text-[#A1A8B5]' : ''}>
              {item.text}
            </span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#232936] text-xs font-mono">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={checkAll}
            className="text-[#B7FF3C] hover:underline"
          >
            Mark All Pass
          </button>
          <span className="text-[#232936]">|</span>
          <button
            type="button"
            onClick={resetAll}
            className="text-[#A1A8B5] hover:text-white flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <button
          type="button"
          onClick={copyStatus}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#11141B] border border-[#232936] text-[#F5F7FA] hover:text-[#B7FF3C] transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#B7FF3C]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied Log!' : 'Copy Verification Log'}</span>
        </button>
      </div>
    </div>
  );
}
