import fachada from "@/assets/oficina-fachada.jpg.asset.json";
import ford from "@/assets/oficina-ford.jpg.asset.json";
import interior from "@/assets/oficina-interior.jpg.asset.json";

export const OfficinaSection = () => {
  return (
    <section id="oficina" className="py-16 md:py-24 bg-background">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
            Nossa Oficina
          </h2>
        </div>

        <div className="max-w-5xl mx-auto grid gap-4 md:gap-6">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
            <img
              src={fachada.url}
              alt="Fachada da oficina HMS Automotiva em Vargem Grande"
              className="w-full h-64 md:h-96 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-background/20" />
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {[ford, interior].map((img, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden shadow-xl border border-border">
                <img
                  src={img.url}
                  alt={`Interior da oficina HMS Automotiva ${i + 1}`}
                  className="w-full h-40 md:h-64 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
