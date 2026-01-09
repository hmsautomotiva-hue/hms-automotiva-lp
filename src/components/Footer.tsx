import { MapPin, Phone, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const WHATSAPP_NUMBER = "5521992344973";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Name */}
          <div className="text-center md:text-left">
            <img 
              src={logo} 
              alt="HMS Automotiva" 
              className="h-16 mx-auto md:mx-0 mb-4 object-contain"
            />
            <h3 className="font-display text-2xl text-foreground mb-2">
              HMS Automotiva
            </h3>
            <p className="text-muted-foreground text-sm">
              Centro Automotivo Completo
            </p>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="font-display text-lg text-foreground mb-4">
              Contato
            </h4>
            <div className="space-y-3">
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-whatsapp transition-colors"
              >
                <MessageCircle className="size-4" />
                (21) 99234-4973
              </a>
              <a 
                href="tel:+5521992344973"
                className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="size-4" />
                (21) 99234-4973
              </a>
            </div>
          </div>

          {/* Address */}
          <div className="text-center md:text-left">
            <h4 className="font-display text-lg text-foreground mb-4">
              Endereço
            </h4>
            <div className="flex items-start justify-center md:justify-start gap-2 text-muted-foreground">
              <MapPin className="size-4 mt-1 shrink-0" />
              <p>
                Estrada dos Bandeirantes, 27633<br />
                Vargem Grande – RJ
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © {currentYear} HMS Automotiva. Todos os direitos reservados.
            </p>
            <p className="text-sm text-muted-foreground">
              CNPJ: 36.259.058/0001-00
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
