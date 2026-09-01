import { Award, BookOpen, Users, Shield } from "lucide-react";
import larissaImage from "@/assets/dra-larissa-authority.jpg";

const AuthoritySection = () => {
  const credentials = [
    { icon: Award, title: "5+ Anos de Experiência", description: "Atuação prática no mercado" },
    { icon: Users, title: "Empresas Capacitadas", description: "Profissionais treinados" },
    { icon: Shield, title: "Segurança Jurídica", description: "Soluções validadas" },
    { icon: BookOpen, title: "Método Exclusivo", description: "Conteúdo aplicável" }
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Smooth curve transition from previous section */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg 
          viewBox="0 0 1440 80" 
          className="w-full h-14 md:h-20"
          preserveAspectRatio="none"
        >
          <path 
            fill="hsl(0, 0%, 100%)"
            d="M0,0 L1440,0 L1440,40 Q720,80 0,40 Z"
          />
        </svg>
      </div>

      <div className="py-20 lg:py-28 bg-card relative">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/[0.04] rounded-full blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image side */}
              <div className="relative flex justify-center">
                {/* Background glow */}
                <div className="absolute -inset-6 bg-gradient-to-br from-primary/8 to-accent/8 rounded-[3rem] blur-2xl" />
                
                {/* Image container */}
                <div className="relative">
                  <div className="w-72 h-auto lg:w-[380px] rounded-[2.5rem] overflow-hidden shadow-2xl bg-gradient-to-br from-background to-muted">
                    <img 
                      src={larissaImage}
                      alt="Dra. Larissa Martins - Especialista em Licitações"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Floating badge */}
                  <div className="absolute -bottom-4 -right-4 lg:right-0 bg-accent text-primary font-bold text-sm px-5 py-2.5 rounded-full shadow-xl">
                    ✓ Advogada Especialista
                  </div>
                </div>
              </div>

              {/* Content side */}
              <div>
                <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
                  Quem é a Autora
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
                  Dra. <span className="text-accent">Larissa Martins</span>
                </h2>
                
                <p className="text-secondary leading-relaxed mb-5 text-lg">
                  Advogada especialista em <strong className="text-primary">Direito Administrativo e Licitações</strong>, com mais de 5 anos de atuação prática, ajudando empresas e profissionais a entrarem no mercado de licitações com segurança, organização e estratégia.
                </p>

                <p className="text-secondary leading-relaxed mb-8 text-lg">
                  Seu foco é em <strong className="text-primary">resultados</strong>, oferecendo soluções aplicáveis e juridicamente seguras para quem quer conquistar contratos públicos de forma profissional.
                </p>

                {/* Credentials grid */}
                <div className="grid grid-cols-2 gap-4">
                  {credentials.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-background rounded-2xl border border-border/30 hover:border-accent/30 transition-colors">
                      <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary text-sm">{item.title}</h4>
                        <p className="text-xs text-secondary">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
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
              fill="hsl(44, 85%, 97%)"
              d="M0,30 Q720,60 1440,30 L1440,60 L0,60 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default AuthoritySection;
