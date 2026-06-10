import { Instagram } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  WHATSAPP_URL,
  INSTAGRAM_URL,
  WHATSAPP_LABEL,
  INSTAGRAM_LABEL,
} from "@/lib/links";

export const HeroSection = () => {
  return (
    <section id="hero" className="relative w-full bg-black">
      <img
        src="/images/hero.jpeg"
        alt="HMS Automotiva - Oficina em Vargem Grande"
        className="block w-full h-auto object-cover"
      />

      {/* Transparent top bar overlayed on hero */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-transparent">
        <div className="flex items-center justify-between gap-3 px-3 py-2 md:px-8 md:py-3">
          <div className="flex items-center gap-3 md:gap-6 text-xs md:text-sm text-white">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
              aria-label="WhatsApp HMS"
            >
              <WhatsAppIcon className="size-4 md:size-5" />
              <span className="drop-shadow">{WHATSAPP_LABEL}</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
              aria-label="Instagram HMS"
            >
              <Instagram className="size-4 md:size-5" />
              <span className="drop-shadow">{INSTAGRAM_LABEL}</span>
            </a>
          </div>
          <img
            src="/images/hms-logo.png"
            alt="HMS Automotiva"
            className="h-10 md:h-14 object-contain"
            style={{ mixBlendMode: "multiply", background: "transparent" }}
          />
        </div>
      </div>
    </section>
  );
};
