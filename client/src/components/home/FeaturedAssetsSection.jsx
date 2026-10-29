import React, { useState } from 'react';
import { ArrowRight, Box } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import AssetCard from '../cards/AssetCard';
import Button from '../common/Button';
import ModelViewerModal from '../3d/ModelViewerModal';
import { assets } from '../../data/assets';

export default function FeaturedAssetsSection() {
  const [activeAsset, setActiveAsset] = useState(null);
  const featuredAssets = assets.filter((a) => a.featured).slice(0, 4);

  return (
    <section className="py-20 sm:py-28 bg-[#090A0F] relative overflow-hidden border-t border-[#232936]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <SectionHeading
            badge="PRODUCTION ASSETS"
            title="BUILT FOR GAME WORLDS"
            subtitle="Custom 3D Models, Environment Pieces & Interactive Props"
            description="Crafted with clean edge flow, baked PBR materials, multi-tier LODs, and strict polygon budgets ready for direct drop-in integration."
            align="left"
            className="mb-0 max-w-2xl"
          />

          <Button
            to="/assets"
            variant="outline"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
            className="shrink-0 self-start md:self-end"
          >
            Explore All Assets
          </Button>
        </div>

        {/* Grid of 4 Featured Assets or Coming Soon Card */}
        {featuredAssets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAssets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} onSelect={setActiveAsset} />
            ))}
          </div>
        ) : (
          <div className="relative bg-[#171B24] border border-[#232936] rounded-3xl p-5 sm:p-12 text-center max-w-3xl mx-auto shadow-2xl overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#B7FF3C]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed border-amber-500/50 bg-amber-500/10 text-amber-300 font-mono text-[11px] font-bold tracking-wider uppercase -rotate-1">
                  ⏳ COMING SOON TO ASSET STORES
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed border-[#B7FF3C]/50 bg-[#B7FF3C]/10 text-[#B7FF3C] font-mono text-[11px] font-bold tracking-wider uppercase rotate-1">
                  🛠️ PRODUCTION ASSETS IN PREPARATION
                </span>
              </div>
              <h3 className="font-heading text-xl min-[380px]:text-2xl sm:text-3xl font-extrabold uppercase text-white">
                3D Asset Library Launching Soon
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A8B5] max-w-xl mx-auto leading-relaxed font-sans">
                We are finalizing our official Unity Asset Store and digital marketplace collections. In the meantime, you can commission bespoke 3D assets directly for your studio projects.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <Button to="/assets" variant="primary" size="md" className="w-full sm:w-auto">
                  View Assets Hub
                </Button>
                <Button
                  to="/contact"
                  state={{
                    preselectedService: '3D Modeling',
                    inquirySubject: 'Custom 3D Asset Commission Inquiry',
                  }}
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  Commission Custom Assets
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive 3D Model Viewer Modal */}
      {activeAsset && (
        <ModelViewerModal
          asset={activeAsset}
          isOpen={!!activeAsset}
          onClose={() => setActiveAsset(null)}
        />
      )}
    </section>
  );
}
