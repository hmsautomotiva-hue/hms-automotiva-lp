import { MapPin } from "lucide-react";
import wazeIcon from "@/assets/waze-icon.png.asset.json";
import { GOOGLE_MAPS_URL, WAZE_URL } from "@/lib/links";

const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=-23.01375,-43.46125&hl=pt-BR&z=16&output=embed";

export const LocationSection = () => {
  return (
    <section id="localizacao" className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="container px-6">
        <h2 className="font-display text-4xl md:text-6xl text-center mb-12">Localização</h2>

        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center max-w-5xl mx-auto">
          <div>
            <p className="text-lg md:text-xl mb-2 leading-snug">
              Estrada dos Bandeirantes, 27.633 - Vargem Grande, Rio de Janeiro - RJ, 22785-276
            </p>
            <p className="text-base md:text-lg mt-6 mb-5">Veja a melhor rota</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-black font-bold uppercase tracking-wider px-5 py-3 rounded-md hover:scale-105 transition-transform"
              >
                <MapPin className="size-5 text-primary" />
                Google Maps
              </a>
              <a
                href={WAZE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-black font-bold uppercase tracking-wider px-5 py-3 rounded-md hover:scale-105 transition-transform"
              >
                <img src={wazeIcon.url} alt="" className="size-5 object-contain" />
                Waze
              </a>
            </div>
          </div>

          <div className="bg-white p-2 rounded-md shadow-2xl">
            <iframe
              src={MAPS_EMBED_URL}
              width="100%"
              height="320"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização HMS Automotiva"
              className="w-full rounded-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
