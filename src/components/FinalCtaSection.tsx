import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "5521992344973";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Preciso de ajuda com meu carro. Podem me atender?");

export const FinalCtaSection = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, "_blank");
  };

  const handlePhoneClick = () => {
    window.location.href = "tel:+5521992344973";
  };

  return (
    <section id="cta-final" className="py-16 md:py-24 gradient-red relative overflow-hidden">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='20' cy='20' r='3'/%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      <div className="container px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Headline */}
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-6">
            Problema no carro? Resolva hoje
          </h2>

          {/* Subtext */}
          <p className="text-xl text-primary-foreground/90 mb-8">
            Não deixe para depois. Fale com a gente agora mesmo!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="whatsapp"
              size="xl"
              onClick={handleWhatsAppClick}
              id="final-whatsapp-cta"
              className="gap-3 min-w-[250px]"
            >
              <MessageCircle className="size-6" />
              Falar agora no WhatsApp
            </Button>

            <Button
              variant="outline"
              size="xl"
              onClick={handlePhoneClick}
              id="final-phone-cta"
              className="gap-3 min-w-[250px] bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
            >
              <Phone className="size-6" />
              Ligar: (21) 99234-4973
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
