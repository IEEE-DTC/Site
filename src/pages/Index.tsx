import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TeamSection } from "@/components/sections/TeamSection";
import HighlightsSection from "@/components/sections/HighlightsSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Main Content */}
      <main className="pt-16">
        <HighlightsSection />
        <HeroSection />
        <AboutSection />
        <TeamSection />
        <EventsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;