import { Instagram } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  WHATSAPP_URL,
  INSTAGRAM_URL,
  WHATSAPP_LABEL,
  INSTAGRAM_LABEL,
} from "@/lib/links";

export const Footer = () => {
  return (
    <footer className="relative bg-black text-white">
      <img
        src="/images/oficina-bg.jpeg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative container px-3 py-8 md:px-6 md:py-12">
        <div className="grid grid-cols-3 gap-3 md:gap-8 items-start">
          <div className="flex justify-center md:justify-start">
            <img src="/images/hms-logo-footer.png" alt="HMS Automotiva" className="h-14 md:h-24 object-contain" />
          </div>

          <div className="text-left">
            <h4 className="font-display text-xs md:text-lg text-white mb-2 md:mb-3 tracking-wider">ENDEREÇO</h4>
            <p className="text-[10px] md:text-sm text-white/90 leading-relaxed">
              Estrada dos Bandeirantes 27.633 - Vargem Grande Rio de Janeiro, RJ, 22785-276
            </p>
          </div>

          <div className="text-left">
            <h4 className="font-display text-xs md:text-lg text-white mb-2 md:mb-3 tracking-wider">CONTATO</h4>
            <div className="space-y-1.5 md:space-y-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 md:gap-2 text-white/90 hover:text-primary transition-colors text-[10px] md:text-sm"
              >
                <Instagram className="size-3 md:size-4 shrink-0" />
                <span className="truncate">{INSTAGRAM_LABEL}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 md:gap-2 text-white/90 hover:text-whatsapp transition-colors text-[10px] md:text-sm"
              >
                <WhatsAppIcon className="size-3 md:size-4 shrink-0" />
                <span className="truncate">{WHATSAPP_LABEL}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
