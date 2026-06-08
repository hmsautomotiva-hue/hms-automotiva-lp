const reasons = [
  { title: "DIAGNÓSTICO RÁPIDO", description: "Identificamos o problema no mesmo dia. Sem enrolação.", icon: "/images/icon-medal.png" },
  { title: "TRANSPARÊNCIA", description: "Orçamento antes de começar. Você aprova antes de a gente mexer.", icon: "/images/icon-handshake.png" },
  { title: "PREÇO JUSTO", description: "Serviço de qualidade sem cobrar além do necessário.", icon: "/images/icon-dollar.png" },
];

export const WhyChooseUsSection = () => {
  return (
    <section id="diferenciais" className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="container px-6">
        <h2 className="font-display text-4xl md:text-6xl text-center mb-12 md:mb-16">
          Por que a HMS?
        </h2>
        <div className="grid md:grid-cols-3 gap-10 md:gap-8 max-w-5xl mx-auto">
          {reasons.map((r) => (
            <div key={r.title} className="text-center md:text-left">
              <img src={r.icon} alt="" className="size-14 md:size-16 mb-4 mx-auto md:mx-0 object-contain mix-blend-screen" />
              <h3 className="font-display text-xl md:text-2xl mb-2 tracking-wide">{r.title}</h3>
              <p className="text-sm md:text-base text-white/90 max-w-xs mx-auto md:mx-0">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
