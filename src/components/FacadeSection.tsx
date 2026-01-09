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
          {/* Subtle overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
};
