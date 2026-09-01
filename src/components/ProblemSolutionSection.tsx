import { AlertTriangle, CheckCircle, ArrowRight, Target, Zap, Lightbulb } from "lucide-react";

interface ProblemSolutionSectionProps {
  checkoutUrl: string;
}

const ProblemSolutionSection = ({ checkoutUrl }: ProblemSolutionSectionProps) => {
  const handleCheckout = () => {
    window.open(checkoutUrl, '_blank');
  };

  const problems = [
    "Falta de organização documental",
    "Cadastros incompletos ou desatualizados",
    "Dificuldade de interpretar editais",
    "Medo de errar e sofrer penalidades"
  ];

  const solutions = [
    { icon: Target, text: "O que fazer em cada etapa" },
    { icon: Zap, text: "Quando fazer cada ação" },
    { icon: Lightbulb, text: "Como fazer de forma prática" }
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
            fill="hsl(0, 0%, 100%)"
            d="M0,0 L1440,0 L1440,30 Q720,60 0,30 Z"
          />
        </svg>
      </div>

      <div className="py-20 lg:py-28 bg-card relative">
        {/* Organic shapes */}
        <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-primary/[0.04] blur-[120px] -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-accent/[0.04] blur-[120px] -translate-y-1/2" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section header */}
          <div className="text-center mb-14">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              Problema & Solução
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
              Do medo à{" "}
              <span className="text-accent">segurança</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            {/* Problem */}
            <div className="bg-background rounded-[1.75rem] p-8 border border-red-200/40 shadow-md">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-red-500/10 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-red-500" />
                </div>
                <div>
                  <span className="text-red-500 font-semibold text-xs uppercase tracking-wider">O Problema</span>
                  <h3 className="text-xl font-bold text-primary">Por que tantos desistem?</h3>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {problems.map((problem, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-red-50/50 rounded-xl border border-red-200/30">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-red-600 text-xs font-bold">{index + 1}</span>
                    </div>
                    <span className="text-primary text-sm">{problem}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 bg-red-50 rounded-xl border border-red-200/30">
                <p className="text-sm text-red-800">
                  <strong>Resultado:</strong> Frustração, perda de oportunidades e desistência do mercado público.
                </p>
              </div>
            </div>

            {/* Solution */}
            <div className="bg-background rounded-[1.75rem] p-8 border border-accent/30 shadow-md">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-accent/15 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <span className="text-accent font-semibold text-xs uppercase tracking-wider">A Solução</span>
                  <h3 className="text-xl font-bold text-primary">O eBook mostra o caminho</h3>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {solutions.map((solution, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-4 p-5 bg-accent/5 rounded-xl border border-accent/20 hover:border-accent/40 transition-colors"
                  >
                    <div className="w-12 h-12 bg-accent/15 rounded-xl flex items-center justify-center">
                      <solution.icon className="w-6 h-6 text-accent" />
                    </div>
                    <span className="text-primary font-medium">{solution.text}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-accent/10 rounded-xl border border-accent/20 mb-8">
                <p className="text-sm text-primary">
                  <strong className="text-accent">Foco:</strong> Aplicação prática, redução de erros e segurança jurídica.
                </p>
              </div>

              <button
                onClick={handleCheckout}
                className="btn-gold w-full group flex items-center justify-center gap-3"
              >
                Quero Acessar a Solução
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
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
            <defs>
              <linearGradient id="cardToWine" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(0, 0%, 100%)" />
                <stop offset="100%" stopColor="hsl(346, 88%, 21%)" />
              </linearGradient>
            </defs>
            <path 
              fill="url(#cardToWine)"
              d="M0,0 L1440,0 L1440,30 Q720,60 0,30 Z"
            />
            <path 
              fill="hsl(346, 88%, 21%)"
              d="M0,30 Q720,60 1440,30 L1440,60 L0,60 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
