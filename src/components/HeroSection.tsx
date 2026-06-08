import { WHATSAPP_URL } from "@/lib/links";

const WHATSAPP_URL_2 =
  "https://wa.me/5521971434880?text=Ol%C3%A1%2C+vim+pelo+site%2C+e+gostaria+de+fazer+um+or%C3%A7amento.";

export const HeroSection = () => {
  return (
    <section id="hero" className="relative w-full bg-black">
      <div className="relative w-full">
        <img
          src="/images/hero.jpeg"
          alt="HMS Automotiva - Oficina em Vargem Grande"
          className="w-full h-auto object-contain block mx-auto"
        />
        {/* Clickable overlay over the left phone number on the banner */}
        <a
          href={WHATSAPP_URL_2}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp 21 97143-4880"
          className="absolute"
          style={{ left: "26%", top: "19.5%", width: "21%", height: "4.5%" }}
        />
        {/* Clickable overlay over the right phone number on the banner */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp 21 99234-4973"
          className="absolute"
          style={{ left: "54%", top: "19.5%", width: "21%", height: "4.5%" }}
        />
      </div>
    </section>
  );
};
