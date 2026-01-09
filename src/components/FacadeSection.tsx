import fachada from "@/assets/fachada.jpg";

export const FacadeSection = () => {
  return (
    <section id="fachada" className="py-12 md:py-16 section-dark">
      <div className="container px-4">
        <div className="relative rounded-xl overflow-hidden shadow-2xl">
          <img 
            src={fachada} 
            alt="Fachada da HMS Automotiva - Oficina mecânica em Vargem Grande, RJ" 
            className="w-full h-auto object-cover"
          />
          {/* Subtle overlay for text contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          
          {/* Bottom caption */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
            <p className="text-foreground font-display text-xl md:text-2xl">
              Nossa oficina em Vargem Grande
            </p>
            <p className="text-muted-foreground text-sm md:text-base">
              Estrada dos Bandeirantes, 27633
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
