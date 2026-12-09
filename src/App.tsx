import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProposalSidebar } from './components/ProposalSidebar';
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
      <main className="flex-1 max-w-6xl w-full mx-auto px-6">
        <HeroSection />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <ProposalSidebar />
          <div className="lg:col-span-9 min-w-0">
            <ChallengeAndApproach />
            <TargetingSection />
            <VideoProgrammeSection />
            <FunnelAndInvestmentSection />
            <RoadmapAndKickoff />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
