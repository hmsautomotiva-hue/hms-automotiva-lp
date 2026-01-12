import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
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
      <Header />
      <HeroSection />
      <WhyChooseUsSection />
      <ServicesSection />
      <LocationSection />
      <ContactFormSection />
      <FinalCtaSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default Index;
