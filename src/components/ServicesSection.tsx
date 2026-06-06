import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/links";
import video from "@/assets/oficina-video.mp4.asset.json";

const services = [
  "Alinhamento e balanceamento",
  "Elétrica automotiva",
  "Escapamento",
  "Freios e pastilhas",
  "Injeção eletrônica",
  "Insulfilm",
  "Motor e cabeçote",
  "Pintura e lanternagem",
  "Pneus",
  "Suspensão",
  "Troca de óleo",
];

export const ServicesSection = () => {
  return (
    <section id="servicos" className="bg-white text-black">
      <div className="grid md:grid-cols-2">
        <div className="relative min-h-[260px] md:min-h-[560px] bg-black">
          <video
            src={video.url}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="px-6 py-12 md:px-16 md:py-24 flex flex-col justify-center">
          <h2 className="font-display text-4xl md:text-6xl mb-8 text-primary">Nossos Serviços</h2>
          <ul className="list-disc pl-5 space-y-2 text-base md:text-lg mb-8">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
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
      </div>
    </section>
  );
};
