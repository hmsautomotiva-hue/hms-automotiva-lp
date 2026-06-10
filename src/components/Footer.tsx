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
    <footer className="relative w-full bg-black text-white overflow-hidden">
      <img
        src="/images/oficina-bg.jpeg"
        alt="Fachada HMS Automotiva"
        className="block w-full h-auto object-contain"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-black/70">
        <div className="px-3 py-3 md:px-6 md:py-5">
          <div className="grid grid-cols-3 gap-2 md:gap-8 items-center">
            <div className="flex justify-center md:justify-start">
              <img
                src="/images/hms-logo-footer.png"
                alt="HMS Automotiva"
                className="h-10 md:h-20 object-contain"
              />
            </div>

            <div className="text-left">
              <h4 className="font-display text-[10px] md:text-lg text-white mb-1 md:mb-2 tracking-wider">
                ENDEREÇO
              </h4>
              <p className="text-[8px] md:text-sm text-white/90 leading-snug">
                Estrada dos Bandeirantes 27.633 - Vargem Grande Rio de Janeiro, RJ, 22785-276
              </p>
            </div>

            <div className="text-left">
              <h4 className="font-display text-[10px] md:text-lg text-white mb-1 md:mb-2 tracking-wider">
                CONTATO
              </h4>
              <div className="space-y-1 md:space-y-2">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 md:gap-2 text-white/90 hover:text-primary transition-colors text-[8px] md:text-sm"
                >
                  <Instagram className="size-2.5 md:size-4 shrink-0" />
                  <span className="truncate">{INSTAGRAM_LABEL}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 md:gap-2 text-white/90 hover:text-whatsapp transition-colors text-[8px] md:text-sm"
                >
                  <WhatsAppIcon className="size-2.5 md:size-4 shrink-0" />
                  <span className="truncate">{WHATSAPP_LABEL}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
