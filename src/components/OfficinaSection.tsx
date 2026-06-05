import jeep from "@/assets/oficina-jeep.png.asset.json";
import ford from "@/assets/oficina-ford-new.png.asset.json";

export const OfficinaSection = () => {
  const images = [
    { src: jeep.url, alt: "Jeep na fachada da HMS Automotiva" },
    { src: ford.url, alt: "Ford Fusion no elevador da oficina HMS Automotiva" },
  ];

  return (
    <section id="oficina" className="py-16 md:py-24 bg-background">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
            Nossa Oficina
          </h2>
        </div>

        <div className="max-w-5xl mx-auto grid gap-4 md:gap-6 sm:grid-cols-2">
          {images.map((img, i) => (
            <div key={i} className="relative rounded-2xl overflow-hidden shadow-xl border border-border">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-64 md:h-80 object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
