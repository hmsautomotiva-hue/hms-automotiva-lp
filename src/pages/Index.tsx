import { HeroSection } from "@/components/HeroSection";
import { FacadeSection } from "@/components/FacadeSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { LocationSection } from "@/components/LocationSection";
import { ContactFormSection } from "@/components/ContactFormSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FacadeSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <LocationSection />
      <ContactFormSection />
      <FinalCtaSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default Index;
