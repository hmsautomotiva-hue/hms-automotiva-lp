import { 
  Droplets, 
  Car, 
  Gauge, 
  Disc, 
  Cpu, 
  Zap, 
  Wind, 
  Settings, 
  Paintbrush, 
  Circle, 
  Sun, 
  ClipboardCheck,
  Wrench
} from "lucide-react";

const services = [
  { icon: Droplets, name: "TROCA DE ÓLEO" },
  { icon: Car, name: "SUSPENSÃO" },
  { icon: Gauge, name: "ALINHAMENTO E BALANCEAMENTO" },
  { icon: Disc, name: "FREIOS" },
  { icon: Cpu, name: "INJEÇÃO ELETRÔNICA" },
  { icon: Zap, name: "ELÉTRICA AUTOMOTIVA" },
  { icon: Wind, name: "ESCAPAMENTO" },
  { icon: Settings, name: "MOTOR E CABEÇOTE" },
  { icon: Paintbrush, name: "LANTERNAGEM E PINTURA" },
  { icon: Circle, name: "PNEUS" },
  { icon: Sun, name: "INSULFILM" },
  { icon: ClipboardCheck, name: "REVISÃO PREVENTIVA E CORRETIVA" },
];

export const ServicesSection = () => {
  return (
    <section id="servicos" className="py-16 md:py-24 section-light">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-light-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-light-foreground/70 max-w-2xl mx-auto">
            Atendemos veículos nacionais e importados com qualidade e garantia
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div 
              key={service.name}
              className="bg-background rounded-xl p-6 text-center hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <service.icon className="size-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm md:text-base">
                {service.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Badge */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-3 bg-background rounded-full px-6 py-3 shadow-lg">
            <Wrench className="size-5 text-primary" />
            <span className="font-semibold text-foreground">
              Nacionais e Importados
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
