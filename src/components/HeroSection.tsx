import hero from "@/assets/hero-art.jpeg.asset.json";

export const HeroSection = () => {
  return (
    <section id="hero" className="relative w-full bg-black">
      <img
        src={hero.url}
        alt="HMS Automotiva - Oficina em Vargem Grande"
        className="w-full h-auto block"
      />
    </section>
  );
};
