import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, BookOpen, FileText, ShieldCheck } from "lucide-react";

interface SellWithoutExperienceSectionProps {
  checkoutUrl: string;
}

const SellWithoutExperienceSection = ({ checkoutUrl }: SellWithoutExperienceSectionProps) => {
  const handleCheckout = () => {
    window.open(checkoutUrl, '_blank');
  };

  return (
    <section className="relative overflow-hidden">
      {/* Smooth transition curve */}
      <div className="py-20 lg:py-28 bg-card relative">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Section header - #61081E text */}
            <div className="text-center mb-12">
              <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
                Comece Agora
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
                Venda para o Governo <span className="text-accent">Mesmo Sem Experiência</span>
              </h2>
            </div>

            {/* Main content - rounder card */}
            <div className="bg-background rounded-[2rem] p-10 md:p-14 border border-border/30 shadow-lg mb-10">
              <p className="text-xl text-primary leading-relaxed mb-6 font-medium">
                Você não precisa ser especialista, nem dominar juridiquês, para começar a vender para o poder público.
              </p>
              
              <p className="text-secondary leading-relaxed mb-8 text-lg">
                Este eBook entrega o <strong className="text-primary">passo a passo completo</strong> do processo licitatório, desde a organização inicial dos documentos até a finalização da contratação, mostrando como atuar com <strong className="text-primary">segurança jurídica</strong> em todas as etapas.
              </p>

              <p className="text-secondary leading-relaxed mb-10 text-lg">
                Você aprenderá como se preparar corretamente, participar da disputa, apresentar proposta, lidar com manifestações e recursos, acompanhar a homologação do certame e seguir com segurança até a celebração do contrato e o início da execução contratual.
              </p>

              {/* Highlights - rounder cards */}
              <div className="grid md:grid-cols-3 gap-6 mb-10">
                {[
                  {
                    icon: BookOpen,
                    title: "Linguagem simples",
                    description: "Conteúdo claro e objetivo"
                  },
                  {
                    icon: FileText,
                    title: "Prática real",
                    description: "Aplicado ao dia a dia"
                  },
                  {
                    icon: ShieldCheck,
                    title: "Modelos prontos",
                    description: "Checklists para cada fase"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 bg-card rounded-2xl p-5 border border-border/30">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">{item.title}</h4>
                      <p className="text-sm text-secondary">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="text-center">
                <button
                  onClick={handleCheckout}
                  className="btn-gold btn-pulse group inline-flex items-center gap-3 text-lg"
                >
                  Quero Começar Agora
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth curve transition to next section */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg 
            viewBox="0 0 1440 80" 
            className="w-full h-12 md:h-20"
            preserveAspectRatio="none"
          >
            <path 
              fill="hsl(44, 85%, 97%)"
              d="M0,40 Q720,80 1440,40 L1440,80 L0,80 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default SellWithoutExperienceSection;
