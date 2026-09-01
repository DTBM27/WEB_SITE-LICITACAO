import { ArrowRight, Shield, Clock, BookOpen, CheckCircle } from "lucide-react";

interface FinalCTASectionProps {
  checkoutUrl: string;
}

const FinalCTASection = ({ checkoutUrl }: FinalCTASectionProps) => {
  const handleCheckout = () => {
    window.open(checkoutUrl, '_blank');
  };

  const guarantees = [
    { icon: BookOpen, text: "Conteúdo técnico e acessível" },
    { icon: Shield, text: "Prevenção de riscos jurídicos" },
    { icon: Clock, text: "Linguagem clara e objetiva" },
    { icon: CheckCircle, text: "Ideal para iniciantes" }
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Smooth curve transition from previous section */}
      <div className="absolute top-0 left-0 w-full overflow-hidden z-10">
        <svg 
          viewBox="0 0 1440 80" 
          className="w-full h-16 md:h-20"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="toCtaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(44, 85%, 97%)" />
              <stop offset="100%" stopColor="hsl(346, 88%, 18%)" />
            </linearGradient>
          </defs>
          <path 
            fill="url(#toCtaGradient)"
            d="M0,0 L1440,0 L1440,40 Q720,80 0,40 Z"
          />
          <path 
            fill="hsl(346, 88%, 18%)"
            d="M0,40 Q720,80 1440,40 L1440,80 L0,80 Z"
          />
        </svg>
      </div>

      {/* Main section with wine background */}
      <div className="py-28 lg:py-36 bg-primary relative">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/[0.06] blur-[150px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/[0.04] rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <span className="inline-block bg-accent/20 text-accent font-semibold text-sm uppercase tracking-wider px-6 py-2.5 rounded-full mb-8">
              Decisão Final
            </span>

            {/* Headline */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-primary-foreground mb-8 leading-tight">
              Está pronto para conquistar o{" "}
              <span className="text-accent">mercado de licitações</span>?
            </h2>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
              O guia completo que vai transformar a forma como você participa de licitações públicas está a um clique de distância.
            </p>

            {/* Guarantees */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {guarantees.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-5 py-3 rounded-full border border-primary-foreground/10"
                >
                  <item.icon className="w-4 h-4 text-accent" />
                  <span className="text-primary-foreground font-medium text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={handleCheckout}
              className="btn-gold btn-pulse group flex items-center gap-4 mx-auto text-lg md:text-xl py-5 px-12 shadow-2xl"
              style={{ boxShadow: '0 25px 60px -15px hsl(43 85% 55% / 0.5)' }}
            >
              👉 Quero Acessar o Guia Agora
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </button>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-8 mt-10 text-primary-foreground/70 text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                Acesso imediato após pagamento
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                Pagamento 100% seguro
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
