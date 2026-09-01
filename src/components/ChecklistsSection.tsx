import { ArrowRight, FileCheck, ClipboardCheck, Search, Send, LayoutList } from "lucide-react";

interface ChecklistsSectionProps {
  checkoutUrl: string;
}

const ChecklistsSection = ({ checkoutUrl }: ChecklistsSectionProps) => {
  const handleCheckout = () => {
    window.open(checkoutUrl, '_blank');
  };

  const checklists = [
    { icon: FileCheck, title: "Checklist de Documentação", description: "Todos os documentos que você precisa reunir" },
    { icon: ClipboardCheck, title: "Checklist de Cadastros", description: "Cadastros obrigatórios e como mantê-los atualizados" },
    { icon: Search, title: "Checklist de Análise de Edital", description: "Pontos críticos para verificar antes de participar" },
    { icon: Send, title: "Checklist Pré-envio de Proposta", description: "Última verificação antes de enviar sua proposta" },
    { icon: LayoutList, title: "Modelos de Organização", description: "Templates prontos para controle e organização" }
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Smooth transition from previous section */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg 
          viewBox="0 0 1440 60" 
          className="w-full h-10 md:h-14"
          preserveAspectRatio="none"
        >
          <path 
            fill="hsl(44, 40%, 94%)"
            d="M0,0 L1440,0 L1440,30 Q720,60 0,30 Z"
          />
        </svg>
      </div>

      <div className="py-20 lg:py-28 bg-muted relative">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/[0.06] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-12">
              <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
                Bônus Exclusivo
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
                Checklists e <span className="text-accent">Modelos Prontos</span>
              </h2>
              <p className="text-secondary max-w-2xl mx-auto text-lg">
                Material prático para você aplicar imediatamente e reduzir erros que causam inabilitação
              </p>
            </div>

            {/* Checklists grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {checklists.map((item, index) => (
                <div 
                  key={index}
                  className={`bg-card rounded-[1.5rem] p-7 border border-border/30 shadow-sm hover:shadow-lg hover:border-accent/30 transition-all duration-300 ${
                    index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h4 className="font-bold text-primary mb-2">{item.title}</h4>
                  <p className="text-secondary text-sm">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Value proposition */}
            <div className="bg-card rounded-[1.75rem] p-8 border border-accent/30 shadow-lg">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center">
                    <FileCheck className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg">Redução de erros garantida</h4>
                    <p className="text-secondary text-sm">
                      Aumente suas chances de sucesso com checklists testados
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={handleCheckout}
                  className="btn-gold group whitespace-nowrap flex items-center gap-3"
                >
                  Quero os Checklists
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth curve transition to next section */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg 
            viewBox="0 0 1440 60" 
            className="w-full h-10 md:h-14"
            preserveAspectRatio="none"
          >
            <path 
              fill="hsl(0, 0%, 100%)"
              d="M0,30 Q720,60 1440,30 L1440,60 L0,60 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default ChecklistsSection;
