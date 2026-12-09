import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ChallengeAndApproach } from './components/ChallengeAndApproach';
import { TargetingSection } from './components/TargetingSection';
import { VideoProgrammeSection } from './components/VideoProgrammeSection';
import { FunnelAndInvestmentSection } from './components/FunnelAndInvestmentSection';
import { RoadmapAndKickoff } from './components/RoadmapAndKickoff';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0C0C0F]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ChallengeAndApproach />
        <TargetingSection />
        <VideoProgrammeSection />
        <FunnelAndInvestmentSection />
        <RoadmapAndKickoff />
      </main>
      <Footer />
    </div>
  );
}
