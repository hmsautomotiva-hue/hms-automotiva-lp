import { WhatsAppIcon } from "./WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/links";

export const FloatingWhatsApp = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      id="floating-whatsapp-cta"
      style={{ position: "fixed", bottom: "20px", right: "20px", width: "52px", height: "52px" }}
      className="z-50 rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center animate-pulse-glow"
      aria-label="Falar no WhatsApp"
    >
      <WhatsAppIcon className="size-5" />
    </a>
  );
};
