import fachada from "@/assets/fachada.jpg";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Array de imagens - adicione mais imagens aqui
const images = [
  {
    src: fachada,
    alt: "Fachada da HMS Automotiva - Oficina mecânica em Vargem Grande, RJ"
  },
  // Adicione mais imagens aqui futuramente:
  // { src: outraImagem, alt: "Descrição da imagem" },
];

export const FacadeSection = () => {
  return (
    <section id="fachada" className="py-12 md:py-16 section-dark">
      <div className="container px-4">
        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="relative rounded-xl overflow-hidden shadow-2xl">
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-auto object-cover"
                  />
                  {/* Subtle overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {images.length > 1 && (
            <>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </>
          )}
        </Carousel>
      </div>
    </section>
  );
};
