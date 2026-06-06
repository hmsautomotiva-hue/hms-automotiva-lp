import { MessageCircle, Instagram } from "lucide-react";
import logo from "@/assets/hms-logo-new.png.asset.json";
import { WHATSAPP_URL, INSTAGRAM_URL, WHATSAPP_LABEL, INSTAGRAM_LABEL } from "@/lib/links";

export const Header = () => {
  return (
    <header className="w-full bg-black text-white">
      <div className="flex items-center justify-between gap-3 px-3 py-2 md:px-8 md:py-3">
        <div className="flex items-center gap-3 md:gap-6 text-xs md:text-sm">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
            aria-label="WhatsApp HMS"
          >
            <MessageCircle className="size-4 md:size-5" />
            <span>{WHATSAPP_LABEL}</span>
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
            aria-label="Instagram HMS"
          >
            <Instagram className="size-4 md:size-5" />
            <span>{INSTAGRAM_LABEL}</span>
          </a>
        </div>
        <img src={logo.url} alt="HMS Automotiva" className="h-7 md:h-10 object-contain" />
      </div>
    </header>
  );
};
