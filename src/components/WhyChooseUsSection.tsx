import { MapPin, Clock, Users, Wrench, Shield } from "lucide-react";

const reasons = [
  {
    icon: MapPin,
    title: "Localização privilegiada",
    description: "Oficina localizada em Vargem Grande, de fácil acesso"
  },
  {
    icon: Clock,
    title: "Atendimento rápido",
    description: "Agilidade no diagnóstico e execução dos serviços"
  },
  {
    icon: Users,
    title: "Profissionais experientes",
    description: "Equipe qualificada e em constante atualização"
  },
  {
    icon: Wrench,
    title: "Serviços completos",
    description: "Tudo o que seu carro precisa em um só lugar"
  },
  {
    icon: Shield,
    title: "Transparência e confiança",
    description: "Orçamento detalhado e sem surpresas"
  }
];

export const WhyChooseUsSection = () => {
  return (
    <section id="diferenciais" className="py-16 md:py-24 section-dark">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Por que escolher a{" "}
            <span className="text-gradient">HMS?</span>
          </h2>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <div 
              key={reason.title}
              className={`bg-card rounded-xl p-6 md:p-8 border border-border hover:border-primary/50 transition-all duration-300 flex flex-col items-center text-center ${
                index === 4 ? "md:col-span-2 lg:col-span-1 lg:col-start-2" : ""
              }`}
            >
              <div className="w-14 h-14 rounded-lg gradient-red flex items-center justify-center mb-4">
                <reason.icon className="size-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl md:text-2xl text-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
