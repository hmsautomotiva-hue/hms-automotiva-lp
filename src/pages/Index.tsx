import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { OfficinaSection } from "@/components/OfficinaSection";
import { LocationSection } from "@/components/LocationSection";
import { WhatsAppCtaSection } from "@/components/WhatsAppCtaSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <WhyChooseUsSection />
      <ServicesSection />
      <OfficinaSection />
      <LocationSection />
      <WhatsAppCtaSection />
      <FinalCtaSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default Index;
