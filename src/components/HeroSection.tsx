import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const WHATSAPP_NUMBER = "5521992344973";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Vim pelo site e gostaria de um orçamento.");

export const HeroSection = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, "_blank");
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center section-dark overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Subtle pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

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

        {/* Phone number display */}
        <p 
          className="mt-4 text-muted-foreground animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          (21) 99234-4973
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};
