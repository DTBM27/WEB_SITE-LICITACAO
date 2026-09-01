import { FileCheck, Shield, TrendingUp, Users, BookOpen, Target } from "lucide-react";

const benefits = [
  {
    icon: FileCheck,
    title: "Passo a Passo Completo",
    description: "Aprenda todas as etapas de uma licitação, desde o edital até a contratação, de forma clara e objetiva."
  },
  {
    icon: Shield,
    title: "Segurança Jurídica",
    description: "Tenha a certeza de estar cumprindo todas as exigências legais e evite erros que podem desclassificar sua proposta."
  },
  {
    icon: TrendingUp,
    title: "Estratégias Vencedoras",
    description: "Descubra técnicas e táticas usadas por profissionais experientes para aumentar suas chances de sucesso."
  },
  {
    icon: Users,
    title: "Experiência Comprovada",
    description: "Conteúdo baseado em mais de 10 anos de atuação em licitações públicas de diferentes órgãos e esferas."
  },
  {
    icon: BookOpen,
    title: "Linguagem Acessível",
    description: "Nada de juridiquês complicado. Explicações práticas e diretas que qualquer pessoa consegue entender e aplicar."
  },
  {
    icon: Target,
    title: "Foco em Resultados",
    description: "Aprenda não apenas a teoria, mas também como se preparar de verdade para conquistar seu primeiro contrato público."
  }
];

const BenefitsSection = () => {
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
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/[0.04] rounded-full blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              Benefícios
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-5">
              Tudo o que você precisa para{" "}
              <span className="text-gradient-gold">conquistar qualquer licitação</span>
            </h2>
            <p className="text-lg text-secondary leading-relaxed">
              Este ebook foi criado para descomplicar o mundo das licitações e te dar confiança total para participar de processos licitatórios com segurança.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="group bg-background rounded-[1.75rem] p-7 border border-border/30 shadow-sm hover:shadow-lg hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <benefit.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-secondary text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom highlight */}
          <div className="mt-14 text-center">
            <div className="inline-flex items-center gap-3 bg-background border border-accent/30 rounded-full px-6 py-3 shadow-md">
              <BookOpen className="w-5 h-5 text-accent" />
              <span className="text-primary font-semibold text-sm">Conteúdo 100% prático e aplicável</span>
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
              fill="hsl(44, 85%, 97%)"
              d="M0,30 Q720,60 1440,30 L1440,60 L0,60 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
