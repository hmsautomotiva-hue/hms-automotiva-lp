import { WHATSAPP_URL } from "@/lib/links";

export const FinalCtaSection = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      id="cta-final"
      aria-label="Falar no WhatsApp"
      className="block bg-black"
    >
      <img
        src="/images/oficina-bg.jpeg"
        alt="Oficina HMS Automotiva"
        className="w-full h-auto block"
      />
      <div className="py-16 md:py-20" />
    </a>
  );
};
