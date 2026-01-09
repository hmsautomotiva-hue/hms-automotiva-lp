import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const serviceOptions = [
  "Troca de óleo",
  "Suspensão",
  "Alinhamento e balanceamento",
  "Freios",
  "Injeção eletrônica",
  "Elétrica automotiva",
  "Escapamento",
  "Motor e cabeçote",
  "Lanternagem e pintura",
  "Pneus",
  "Insulfilm",
  "Revisão preventiva",
  "Revisão corretiva",
  "Outro serviço"
];

export const ContactFormSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    servico: "",
    mensagem: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value: string) => {
    setFormData(prev => ({ ...prev, servico: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.nome || !formData.email || !formData.telefone) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission (in production, connect to backend)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve.",
    });
  };

  if (isSubmitted) {
    return (
      <section id="contato" className="py-16 md:py-24 section-dark">
        <div className="container px-4">
          <div className="max-w-xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-whatsapp/20 flex items-center justify-center">
              <CheckCircle className="size-10 text-whatsapp" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
              Mensagem Enviada!
            </h2>
            <p className="text-muted-foreground text-lg">
              Recebemos seu pedido de orçamento. Entraremos em contato em breve pelo WhatsApp ou telefone informado.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contato" className="py-16 md:py-24 section-dark">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Solicite um Orçamento
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Preencha o formulário abaixo e entraremos em contato rapidamente
          </p>
        </div>

        {/* Contact Form */}
        <form 
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-card rounded-xl p-6 md:p-8 border border-border shadow-lg"
          id="contact-form"
        >
          <div className="space-y-6">
            {/* Nome */}
            <div className="space-y-2">
              <Label htmlFor="nome" className="text-foreground">
                Nome <span className="text-primary">*</span>
              </Label>
              <Input
                id="nome"
                name="nome"
                type="text"
                placeholder="Seu nome completo"
                value={formData.nome}
                onChange={handleChange}
                required
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                E-mail <span className="text-primary">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Telefone */}
            <div className="space-y-2">
              <Label htmlFor="telefone" className="text-foreground">
                Telefone / WhatsApp <span className="text-primary">*</span>
              </Label>
              <Input
                id="telefone"
                name="telefone"
                type="tel"
                placeholder="(21) 99999-9999"
                value={formData.telefone}
                onChange={handleChange}
                required
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Serviço */}
            <div className="space-y-2">
              <Label htmlFor="servico" className="text-foreground">
                Qual tipo de serviço deseja?
              </Label>
              <Select onValueChange={handleServiceChange}>
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue placeholder="Selecione um serviço" />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Mensagem adicional */}
            <div className="space-y-2">
              <Label htmlFor="mensagem" className="text-foreground">
                Mensagem adicional (opcional)
              </Label>
              <Textarea
                id="mensagem"
                name="mensagem"
                placeholder="Descreva o problema ou serviço que precisa..."
                value={formData.mensagem}
                onChange={handleChange}
                rows={4}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="hero"
              size="lg"
              className="w-full gap-2"
              disabled={isSubmitting}
              id="contact-form-submit"
            >
              {isSubmitting ? (
                <>
                  <div className="size-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="size-5" />
                  Solicitar orçamento
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
