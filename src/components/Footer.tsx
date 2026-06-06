import { MessageCircle, Instagram } from "lucide-react";
import logo from "@/assets/hms-logo.png.asset.json";
import {
  WHATSAPP_URL,
  INSTAGRAM_URL,
  WHATSAPP_LABEL,
  INSTAGRAM_LABEL,
} from "@/lib/links";

export const Footer = () => {
  return (
    <footer className="bg-white text-black border-t border-border py-12">
      <div className="container px-6">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="flex justify-center md:justify-start">
            <img src={logo.url} alt="HMS Automotiva" className="h-24 object-contain" />
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-display text-lg text-foreground mb-3 tracking-wider">ENDEREÇO</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Estrada dos Bandeirantes 27.633 -<br />
              Vargem Grande Rio de Janeiro, RJ,<br />
              22785-276
            </p>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-display text-lg text-foreground mb-3 tracking-wider">CONTATO</h4>
            <div className="space-y-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                <Instagram className="size-4" />
                {INSTAGRAM_LABEL}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-whatsapp transition-colors text-sm"
              >
                <MessageCircle className="size-4" />
                {WHATSAPP_LABEL}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
