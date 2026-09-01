import { 
  BookOpen, 
  FolderOpen, 
  FileSearch, 
  Calculator, 
  AlertCircle, 
  HelpCircle,
  ClipboardList,
  Layers
} from "lucide-react";

const WhatYouLearnSection = () => {
  const learnings = [
    { icon: BookOpen, title: "Funcionamento prático da licitação", description: "Entenda todo o processo de forma simples" },
    { icon: Layers, title: "Modalidades e tipos", description: "Saiba qual se encaixa melhor no seu negócio" },
    { icon: FolderOpen, title: "Documentos exigidos", description: "Lista completa do que você precisa ter" },
    { icon: ClipboardList, title: "Cadastros obrigatórios", description: "Não perca oportunidades por falta de cadastro" },
    { icon: FileSearch, title: "Análise correta de edital", description: "Leia e interprete editais com confiança" },
    { icon: Calculator, title: "Formação de preços", description: "Monte propostas competitivas e lucrativas" },
    { icon: AlertCircle, title: "Erros que causam inabilitação", description: "Evite os erros mais comuns que eliminam" },
    { icon: HelpCircle, title: "Quando vale ou não participar", description: "Invista seu tempo nas licitações certas" }
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="py-20 lg:py-28 bg-primary relative">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-64 h-64 bg-accent/[0.08] rounded-full blur-[100px]" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/[0.04] rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              Conteúdo Completo
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              O que Você Vai <span className="text-accent">Aprender</span>
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
              Tudo o que você precisa saber para participar de licitações com segurança e estratégia
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {learnings.map((item, index) => (
              <div 
                key={index}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/15 hover:bg-primary-foreground/15 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold text-primary-foreground mb-1.5 text-sm">{item.title}</h4>
                <p className="text-xs text-primary-foreground/70">{item.description}</p>
              </div>
            ))}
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
              fill="hsl(44, 40%, 94%)"
              d="M0,30 Q720,60 1440,30 L1440,60 L0,60 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default WhatYouLearnSection;
