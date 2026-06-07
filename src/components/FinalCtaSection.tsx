import { WHATSAPP_URL } from "@/lib/links";

export const FinalCtaSection = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      id="cta-final"
      aria-label="Falar no WhatsApp"
      className="block w-full h-[180px] md:h-[260px]"
    >
      <img
        src="/images/oficina-bg.jpeg"
        alt="Oficina HMS Automotiva"
        className="w-full h-full object-cover block"
      />
    </a>
  );
};
