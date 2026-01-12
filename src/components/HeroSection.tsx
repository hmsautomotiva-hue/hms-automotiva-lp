import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import fachada from "@/assets/fachada.jpg";

const WHATSAPP_NUMBER = "5521992344973";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Vim pelo site e gostaria de um orçamento.");

export const HeroSection = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, "_blank");
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${fachada})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-background/80" />

      <div className="container relative z-10 text-center px-4 py-12">
        {/* Logo - Compact bar style */}
        <div className="mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <img 
            src={logo} 
            alt="HMS Automotiva - Centro Automotivo" 
            className="mx-auto h-16 md:h-20 object-contain"
          />
        </div>

        {/* Headline */}
        <h1 
          className="font-display text-4xl md:text-6xl lg:text-7xl text-foreground mb-4 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Oficina Mecânica em{" "}
          <span className="text-gradient">Vargem Grande</span>
        </h1>

        {/* Subheadline */}
        <p 
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          Atendimento rápido • Nacionais e Importados
        </p>

        {/* CTA Button */}
        <div 
          className="animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <Button 
            variant="whatsapp" 
            size="xl"
            onClick={handleWhatsAppClick}
            id="hero-whatsapp-cta"
            className="gap-3"
          >
            <MessageCircle className="size-6" />
            Chamar no WhatsApp
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};
