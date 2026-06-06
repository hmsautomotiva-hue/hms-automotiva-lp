import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/links";
import photo from "@/assets/sobre-mecanico.png.asset.json";

export const AboutSection = () => {
  return (
    <section id="sobre" className="bg-black text-white">
      <div className="grid md:grid-cols-2">
        <div className="px-6 py-12 md:px-16 md:py-24 flex flex-col justify-center">
          <h2 className="font-display text-4xl md:text-6xl mb-6">Sobre nós</h2>
          <p className="text-sm md:text-base text-white/80 leading-relaxed mb-8 max-w-md">
            Com mais de 10 anos de experiência, a HMS é um centro automotivo
            completo em Vargem Grande, RJ. Atendemos nacionais e importados com
            qualidade, transparência e preço justo. Da troca de óleo ao motor —
            resolvemos tudo em um só lugar.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-bold uppercase tracking-wider px-6 py-3 rounded-md w-fit hover:scale-105 transition-transform"
          >
            <MessageCircle className="size-5" />
            WhatsApp
          </a>
        </div>
        <div className="relative min-h-[280px] md:min-h-[500px]">
          <img src={photo.url} alt="Mecânico HMS trabalhando" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
};
