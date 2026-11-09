import React from 'react';
import SEO from '../components/common/SEO';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import InteractiveGamingLabSection from '../components/home/InteractiveGamingLabSection';
import FeaturedGamesSection from '../components/home/FeaturedGamesSection';
import ProcessSection from '../components/home/ProcessSection';
import TeamSection from '../components/common/TeamSection';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title="GameDev Grow | Game Development Studio & 3D Art | Hire Game Dev"
        description="Looking for a game dev studio for work? GameDev Grow is an independent game development studio founded by Ansh Dhiman (lazy piece), Jaimin Morabiya (leon), and Shakti (Monk). We engineer 3D game models, level environments, and full gameplay systems."
        keywords="game dev, game development, game dev for work, hire game dev, game development studio, GameDev Grow, GameDevGrow, Ansh Dhiman, lazy piece, Jaimin Morabiya, leon, Shakti, Monk, 3D modeling, game art studio, Darkest Ritual, Unity, Unreal Engine"
        canonicalPath="/"
      />
      <HeroSection />
      <ServicesSection />
      <InteractiveGamingLabSection />
      <FeaturedGamesSection />
      <ProcessSection />
      <TeamSection bg="bg-[#11141B]" />
      <CTASection />
    </div>
  );
}
