import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "5521992344973";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Vim pelo site e gostaria de um orçamento.");

export const WhatsAppCtaSection = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, "_blank");
  };

  return (
    <section id="orcamento" className="py-16 md:py-24 section-dark">
      <div className="container px-4 text-center">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
          Solicite um Orçamento
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
          Fale direto com a gente pelo WhatsApp. Resposta rápida e atendimento personalizado.
        </p>
        <Button
          variant="whatsapp"
          size="xl"
          onClick={handleWhatsAppClick}
          id="whatsapp-orcamento-cta"
          className="gap-3 min-w-[300px]"
        >
          <MessageCircle className="size-6" />
          Solicitar orçamento pelo WhatsApp
        </Button>
      </div>
    </section>
  );
};
