import fachada from "@/assets/oficina-fachada.jpg.asset.json";
import ford from "@/assets/oficina-ford.jpg.asset.json";
import interior from "@/assets/oficina-interior.jpg.asset.json";

export const HeroSection = () => {
  const images = [fachada.url, ford.url, interior.url];

  return (
    <section id="hero" className="relative w-full bg-black">
      {/* 3-photo grayscale grid */}
      <div className="grid grid-cols-3 w-full h-[55vh] md:h-[75vh]">
        {images.map((src, i) => (
          <div key={i} className="relative overflow-hidden">
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>

      {/* Arched text overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <p
          className="font-display text-white text-xl md:text-4xl tracking-wide mb-2 md:mb-4"
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em" }}
        >
          oficina em
        </p>
        <svg
          viewBox="0 0 600 140"
          className="w-[90%] max-w-3xl"
          aria-label="Vargem Grande"
        >
          <defs>
            <path id="arc" d="M 40 110 Q 300 -20 560 110" fill="transparent" />
          </defs>
          <text fill="#ffffff" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.18em" }} fontSize="56">
            <textPath href="#arc" startOffset="50%" textAnchor="middle">
              VARGEM GRANDE
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
};
