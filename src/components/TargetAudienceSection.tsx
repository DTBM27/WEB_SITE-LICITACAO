import { CheckCircle, XCircle } from "lucide-react";

const forWho = [
  "Empresários que querem vender para prefeituras, estados ou União",
  "Iniciantes em licitações que buscam um passo a passo claro",
  "Quem já foi inabilitado por erro documental",
  "Prestadores de serviço e profissionais liberais",
  "Contadores que desejam ampliar seus serviços",
  "Quem precisa entender cadastros, documentos, editais e preços",
  "Quem busca checklists e modelos prontos, não apenas teoria"
];

const notFor = [
  "Quem busca atalhos ou fórmulas mágicas",
  "Quem não tem interesse em se dedicar ao aprendizado",
  "Quem espera resultados sem esforço"
];

const TargetAudienceSection = () => {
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
            fill="hsl(0, 0%, 100%)"
            d="M0,0 L1440,0 L1440,30 Q720,60 0,30 Z"
          />
        </svg>
      </div>

      <div className="py-20 lg:py-28 bg-background relative">
        <div className="absolute top-20 left-0 w-80 h-80 rounded-full bg-accent/[0.04] blur-[120px]" />
        <div className="absolute bottom-20 right-0 w-64 h-64 rounded-full bg-primary/[0.04] blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section header */}
          <div className="text-center mb-14">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">Público-Alvo</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
              Para quem é este <span className="text-accent">eBook</span>?
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            {/* Ideal para você */}
            <div className="bg-card rounded-[1.75rem] p-8 border border-border/30 shadow-md">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-accent/15 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary">Ideal para você se...</h3>
              </div>
              <ul className="space-y-3">
                {forWho.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-background rounded-xl border border-border/30 hover:border-accent/30 transition-colors">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-primary text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Não é para você */}
            <div className="bg-card rounded-[1.75rem] p-8 border border-border/30 shadow-md">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-red-500/10 rounded-xl flex items-center justify-center">
                  <XCircle className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-primary">Não é para você se...</h3>
              </div>
              <ul className="space-y-3 mb-8">
                {notFor.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-background rounded-xl border border-border/30">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-secondary text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="p-5 bg-accent/10 rounded-xl border border-accent/20">
                <p className="text-sm text-primary leading-relaxed">
                  <strong className="text-accent">Importante:</strong> Este material é um guia educativo. Os resultados dependem da dedicação e aplicação do conteúdo.
                </p>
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

export default TargetAudienceSection;
