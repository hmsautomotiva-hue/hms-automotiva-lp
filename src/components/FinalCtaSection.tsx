import { WHATSAPP_URL } from "@/lib/links";

export const FinalCtaSection = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      id="cta-final"
      aria-label="Falar no WhatsApp"
      className="relative block w-full bg-black overflow-hidden"
    >
      <img
        src="/images/oficina-bg.jpeg"
        alt="Fachada HMS Automotiva"
        className="w-full h-[200px] md:h-[320px] object-cover opacity-90 block"
      />
    </a>
  );
};
