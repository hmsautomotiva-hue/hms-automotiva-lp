import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "5521992344973";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Vim pelo site e gostaria de um orçamento.");

export const FloatingWhatsApp = () => {
  const handleClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      id="floating-whatsapp-cta"
      className="fixed bottom-20 right-6 z-50 w-16 h-16 rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center animate-pulse-glow"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="size-8" />
    </button>
  );
};
