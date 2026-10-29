import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import InteractiveGamingLabSection from '../components/home/InteractiveGamingLabSection';
import FeaturedGamesSection from '../components/home/FeaturedGamesSection';
import FeaturedAssetsSection from '../components/home/FeaturedAssetsSection';
import CapabilitiesSection from '../components/home/CapabilitiesSection';
import ProcessSection from '../components/home/ProcessSection';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <ServicesSection />
      <InteractiveGamingLabSection />
      <FeaturedGamesSection />
      <FeaturedAssetsSection />
      <CapabilitiesSection />
      <ProcessSection />
      <CTASection />
    </div>
  );
}
