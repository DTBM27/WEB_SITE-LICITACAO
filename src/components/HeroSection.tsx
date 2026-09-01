import { ArrowRight, CheckCircle } from "lucide-react";
import logoLarissa from "@/assets/logo-larissa-martins.png";

interface HeroSectionProps {
  checkoutUrl: string;
}

const HeroSection = ({ checkoutUrl }: HeroSectionProps) => {
  const handleCheckout = () => {
    window.open(checkoutUrl, '_blank');
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Premium gradient background - deeper and richer */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(346,92%,8%)] via-[hsl(346,88%,12%)] to-[hsl(346,88%,16%)]">
        {/* Logo-inspired moon curve - organic shape derived from logo proportions */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] md:w-[160%]">
          <svg 
            viewBox="0 0 1200 500" 
            className="w-full h-auto"
            preserveAspectRatio="xMidYMin slice"
          >
            <defs>
              <radialGradient id="moonGlow" cx="50%" cy="0%" r="80%" fx="50%" fy="0%">
                <stop offset="0%" stopColor="hsl(43, 85%, 55%)" stopOpacity="0.15" />
                <stop offset="40%" stopColor="hsl(43, 85%, 55%)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="hsl(43, 85%, 55%)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="moonEdge" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(43, 85%, 55%)" stopOpacity="0.12" />
                <stop offset="100%" stopColor="hsl(43, 85%, 55%)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Main moon shape - inspired by logo curves */}
            <ellipse 
              cx="600" 
              cy="-150" 
              rx="650" 
              ry="400" 
              fill="url(#moonGlow)"
            />
            {/* Secondary subtle glow */}
            <ellipse 
              cx="600" 
              cy="-100" 
              rx="500" 
              ry="280" 
              fill="url(#moonEdge)"
            />
          </svg>
        </div>
        
        {/* Subtle ambient glow spots */}
        <div className="absolute top-32 left-1/3 w-80 h-80 rounded-full bg-[hsl(43,85%,55%)]/[0.05] blur-[100px]" />
        <div className="absolute top-48 right-1/4 w-64 h-64 rounded-full bg-[hsl(43,85%,55%)]/[0.04] blur-[80px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-12 pb-40 lg:pt-20 lg:pb-48 flex flex-col items-center justify-center min-h-screen">
        {/* Logo */}
        <div className="mb-10">
          <img 
            src={logoLarissa} 
            alt="Dra. Larissa Martins - Especialista em Licitações" 
            className="h-20 md:h-24 lg:h-28 object-contain drop-shadow-2xl"
          />
        </div>

        {/* Badge */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 bg-accent/15 text-accent border border-accent/30 px-6 py-2.5 rounded-full text-sm font-semibold backdrop-blur-sm">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Guia Completo de Licitações
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-[1.1] max-w-5xl mx-auto mb-8">
          Aprenda a{" "}
          <span className="text-gradient-gold">Vender para o Governo</span>
          <br />
          Sem Medo da Licitação
        </h1>

        {/* Subheadline */}
        <p className="text-center text-lg md:text-xl lg:text-2xl text-primary-foreground/85 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          O guia prático e direto para{" "}
          <strong className="text-accent font-semibold">empresários, prestadores de serviço e contadores</strong>{" "}
          que querem participar de licitações com segurança, organização e estratégia — mesmo começando do zero.
        </p>

        {/* Key benefits */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            "Linguagem simples e objetiva",
            "Conteúdo aplicado à prática real",
            "Checklists e modelos prontos"
          ].map((benefit, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-5 py-2.5 rounded-full border border-primary-foreground/15"
            >
              <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-primary-foreground text-sm md:text-base font-medium">{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={handleCheckout}
          className="btn-gold btn-pulse group flex items-center gap-3 text-lg md:text-xl"
        >
          👉 Quero Acessar o Guia Completo de Licitações
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
        </button>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-8 mt-10 text-primary-foreground/70 text-sm">
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-accent" />
            Acesso imediato
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-accent" />
            100% online
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-accent" />
            Pagamento seguro
          </span>
        </div>
      </div>

      {/* Smooth organic curve transition - matches section flow */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg 
          viewBox="0 0 1440 180" 
          className="w-full h-28 md:h-36"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroTransition" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(346, 88%, 16%)" stopOpacity="0" />
              <stop offset="60%" stopColor="hsl(44, 85%, 97%)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(44, 85%, 97%)" />
            </linearGradient>
          </defs>
          {/* Main organic wave */}
          <path 
            fill="url(#heroTransition)"
            d="M0,80 C360,140 720,160 1080,140 C1260,130 1380,100 1440,80 L1440,180 L0,180 Z"
          />
          {/* Bottom fill for seamless connection */}
          <path 
            fill="hsl(44, 85%, 97%)"
            d="M0,120 C480,170 960,180 1440,140 L1440,180 L0,180 Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
