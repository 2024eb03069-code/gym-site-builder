import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TimingsSection from "@/components/TimingsSection";
import MembershipSection from "@/components/MembershipSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import LocationSection from "@/components/LocationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <TimingsSection />
        <MembershipSection />
        <FacilitiesSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
