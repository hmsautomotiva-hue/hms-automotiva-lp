import { MapPin, Navigation, Car } from "lucide-react";
import { Button } from "@/components/ui/button";

const ADDRESS = "Estrada dos Bandeirantes, 27633 – Vargem Grande – RJ";
const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Estrada+dos+Bandeirantes+27633+Vargem+Grande+Rio+de+Janeiro+RJ+Brasil";
const MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.7!2d-43.425!3d-22.98!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9bd8284c7f1d89%3A0x8a1234567890abcd!2sEstrada%20dos%20Bandeirantes%2C%2027633%20-%20Vargem%20Grande%2C%20Rio%20de%20Janeiro%20-%20RJ!5e0!3m2!1spt-BR!2sbr!4v1704067200000!5m2!1spt-BR!2sbr";

export const LocationSection = () => {
  return (
    <section id="localizacao" className="py-16 md:py-24 section-light">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-light-foreground mb-4">
            Nossa Localização
          </h2>
          <div className="flex items-center justify-center gap-2 text-light-foreground/70">
            <MapPin className="size-5 text-primary" />
            <p className="text-lg">{ADDRESS}</p>
          </div>
        </div>

        {/* Map Container */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-background">
            <iframe
              src={MAPS_EMBED_URL}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização HMS Automotiva - Estrada dos Bandeirantes, 27633 - Vargem Grande, RJ"
              className="w-full"
            />
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button 
              variant="cta" 
              size="icon"
              onClick={() => window.open(GOOGLE_MAPS_URL, "_blank")}
              id="maps-route-cta"
              aria-label="Ver rota no Google Maps"
              className="size-14 rounded-full"
            >
              <Navigation className="size-6" />
            </Button>
            <Button 
              variant="waze" 
              size="icon"
              onClick={() => window.open("https://waze.com/ul?ll=-23.01375,-43.46125&navigate=yes", "_blank")}
              id="waze-route-cta"
              aria-label="Abrir no Waze"
              className="size-14 rounded-full"
            >
              <Car className="size-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
