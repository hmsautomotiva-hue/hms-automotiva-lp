import { MessageCircle } from "lucide-react";
import bg from "@/assets/oficina-interior.jpg.asset.json";
import { WHATSAPP_URL } from "@/lib/links";

export const FinalCtaSection = () => {
  return (
    <section
      id="cta-final"
      className="relative py-20 md:py-28 text-center text-white"
      style={{ backgroundImage: `url(${bg.url})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-black/75" />
      <div className="relative z-10 container px-6">
        <p className="text-lg md:text-2xl mb-8 max-w-xl mx-auto">
          Problema no carro? A gente resolve. Fale agora pelo WhatsApp.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-bold uppercase tracking-wider px-8 py-4 rounded-md hover:scale-105 transition-transform"
        >
          <MessageCircle className="size-6" />
          WhatsApp
        </a>
      </div>
    </section>
  );
};
