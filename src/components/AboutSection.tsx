import { Button } from "@/components/ui/button";
import { Award, Briefcase, Users, TrendingUp, MessageCircle } from "lucide-react";

interface AboutSectionProps {
  whatsappUrl: string;
}

const credentials = [
  {
    icon: Briefcase,
    title: "+10 Anos",
    description: "de experiência em licitações públicas"
  },
  {
    icon: Award,
    title: "Especialista",
    description: "em Direito Administrativo e Contratos"
  },
  {
    icon: Users,
    title: "Centenas",
    description: "de empresas assessoradas com sucesso"
  },
  {
    icon: TrendingUp,
    title: "Resultados",
    description: "comprovados em todos os níveis de governo"
  }
];

const AboutSection = ({ whatsappUrl }: AboutSectionProps) => {
  const handleWhatsAppClick = () => {
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Image */}
          <div className="relative fade-in-up">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 to-primary/20 rounded-3xl blur-2xl"></div>
              
              {/* Image placeholder */}
              <div className="relative bg-gradient-to-br from-primary to-secondary rounded-2xl overflow-hidden shadow-[var(--shadow-elegant)] aspect-[4/5]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white space-y-4 p-8">
                    <div className="w-32 h-32 bg-white/10 rounded-full mx-auto flex items-center justify-center mb-6">
                      <svg className="w-20 h-20 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <p className="text-sm text-white/80">Foto Profissional</p>
                    <p className="text-lg font-bold">Dra. Larissa Martins</p>
                  </div>
                </div>
              </div>

              {/* Floating credential badge */}
              <div className="absolute -bottom-6 -right-6 bg-accent text-white px-8 py-4 rounded-2xl shadow-[var(--shadow-gold)] max-w-[200px]">
                <p className="text-sm font-semibold">Especialista Reconhecida</p>
                <p className="text-xs text-white/90 mt-1">OAB Ativa</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8 fade-in-up">
            <div>
              <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">
                Quem Ensina
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
                Conheça a{" "}
                <span className="text-gradient-gold">Dra. Larissa Martins</span>
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Com mais de uma década de experiência em direito administrativo e licitações públicas, a Dra. Larissa Martins é referência quando o assunto é <strong className="text-primary">conquistar contratos públicos</strong>.
                </p>
                <p>
                  Ao longo de sua carreira, já assessorou <strong className="text-primary">centenas de empresas</strong> de diversos portes e segmentos, ajudando-as a navegar com segurança pelo complexo mundo das licitações.
                </p>
                <p>
                  Neste ebook exclusivo, ela compartilha o <strong className="text-primary">método prático e testado</strong> que usa em suas consultorias, traduzindo toda a complexidade jurídica em passos simples e aplicáveis por qualquer pessoa.
                </p>
              </div>
            </div>

            {/* Credentials Grid */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              {credentials.map((item, index) => (
                <div 
                  key={index}
                  className="bg-muted rounded-xl p-6 hover:bg-gradient-to-br hover:from-primary/5 hover:to-accent/5 transition-all duration-300 border border-border hover:border-accent/30"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-primary text-xl mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Button 
                onClick={handleWhatsAppClick}
                size="lg"
                variant="whatsapp"
                className="group w-full sm:w-auto text-lg font-bold bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Falar com a Dra. Larissa Agora
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                ⚡ Resposta rápida e atendimento personalizado
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
