interface Props {
  className?: string;
}

export const WhatsAppIcon = ({ className = "size-5" }: Props) => (
  <img src="/images/whatsapp-icon.png" alt="" className={`${className} object-contain`} />
);
