import { FloatingSidebar } from "@/components/FloatingSidebar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TeamSection } from "@/components/sections/TeamSection";
import  Highlights from "@/components/sections/Highlights";
import { EventsSection } from "@/components/sections/EventsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <FloatingSidebar />
      
      {/* Main Content with offset for sidebar on desktop */}
      <main className="md:ml-80">
        <HeroSection />
        <AboutSection />
        <TeamSection />
        <EventsSection />
        <section id="highlights">
          <Highlights/>
        </section>
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;
