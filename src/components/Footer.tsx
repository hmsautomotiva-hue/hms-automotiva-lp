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
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative container px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="flex justify-center md:justify-start">
            <img src="/images/hms-logo-footer.png" alt="HMS Automotiva" className="h-24 object-contain" />
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-display text-lg text-white mb-3 tracking-wider">ENDEREÇO</h4>
            <p className="text-sm text-white/90 leading-relaxed">
              Estrada dos Bandeirantes 27.633 -<br />
              Vargem Grande Rio de Janeiro, RJ,<br />
              22785-276
            </p>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-display text-lg text-white mb-3 tracking-wider">CONTATO</h4>
            <div className="space-y-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2 text-white/90 hover:text-primary transition-colors text-sm"
              >
                <Instagram className="size-4" />
                {INSTAGRAM_LABEL}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2 text-white/90 hover:text-whatsapp transition-colors text-sm"
              >
                <WhatsAppIcon className="size-4" />
                {WHATSAPP_LABEL}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
