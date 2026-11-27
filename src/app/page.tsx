import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import ServicesSection from "@/components/ServicesSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactFooter from "@/components/ContactFooter";
import CinematicSection from "@/components/CinematicSection";
import FloatingActions from "@/components/FloatingActions";

export default function Home() {
  return (
    <div className="min-h-screen text-ink">
      <Navbar />
      <main>
        <Hero />
        <CinematicSection>
          <SelectedWork />
        </CinematicSection>
        <ServicesSection />
        <CinematicSection>
          <ExperienceSection />
        </CinematicSection>
      </main>
      <ContactFooter />
      <FloatingActions />
    </div>
  );
}
