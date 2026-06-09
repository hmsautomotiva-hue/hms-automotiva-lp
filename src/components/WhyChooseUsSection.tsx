import { Award, Handshake, DollarSign } from "lucide-react";

const reasons = [
  { title: "DIAGNÓSTICO RÁPIDO", description: "Identificamos o problema no mesmo dia. Sem enrolação.", Icon: Award },
  { title: "TRANSPARÊNCIA", description: "Orçamento antes de começar. Você aprova antes de a gente mexer.", Icon: Handshake },
  { title: "PREÇO JUSTO", description: "Serviço de qualidade sem cobrar além do necessário.", Icon: DollarSign },
];

export const WhyChooseUsSection = () => {
  return (
    <section id="diferenciais" className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="container px-6">
        <h2 className="font-display text-4xl md:text-6xl text-center mb-12 md:mb-16">
          Por que a HMS?
        </h2>
        <div className="grid md:grid-cols-3 gap-10 md:gap-8 max-w-5xl mx-auto">
          {reasons.map(({ title, description, Icon }) => (
            <div key={title} className="text-center md:text-left">
              <div className="size-16 md:size-20 mb-4 mx-auto md:mx-0 rounded-full bg-primary border-2 border-white flex items-center justify-center">
                <Icon className="size-8 md:size-10 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-xl md:text-2xl mb-2 tracking-wide">{title}</h3>
              <p className="text-sm md:text-base text-white/90 max-w-xs mx-auto md:mx-0">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
