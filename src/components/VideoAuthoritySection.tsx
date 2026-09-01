import { Play, ArrowRight } from "lucide-react";
import { useState } from "react";

interface VideoAuthoritySectionProps {
  checkoutUrl: string;
  videoUrl?: string;
}

const VideoAuthoritySection = ({ checkoutUrl, videoUrl }: VideoAuthoritySectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleCheckout = () => {
    window.open(checkoutUrl, '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Main content area */}
      <div className="py-20 lg:py-28 relative">
        {/* Subtle background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-accent/[0.03] blur-[150px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-14">
              <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
                Conheça o Método
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
                Venda para o Governo{" "}
                <span className="text-accent">Mesmo Sem Experiência</span>
              </h2>
            </div>

            {/* Video container - centralized and prominent */}
            <div className="relative max-w-4xl mx-auto mb-16">
              {/* Premium frame with golden gradient border */}
              <div 
                className="relative rounded-[2rem] overflow-hidden p-1.5"
                style={{ 
                  background: 'linear-gradient(135deg, hsl(38, 80%, 42%), hsl(43, 85%, 55%), hsl(45, 90%, 70%))',
                  boxShadow: '0 30px 80px -20px hsl(346 88% 15% / 0.25), 0 0 60px -30px hsl(43 85% 55% / 0.3)'
                }}
              >
                <div 
                  className="relative aspect-video bg-gradient-to-br from-[hsl(346,88%,12%)] via-[hsl(346,88%,14%)] to-[hsl(346,92%,10%)] rounded-[1.6rem]"
                >
                  {videoUrl && isPlaying ? (
                    <video
                      src={videoUrl}
                      controls
                      autoPlay
                      className="w-full h-full object-cover rounded-[1.6rem]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[1.6rem]">
                      {/* Decorative background elements */}
                      <div className="absolute inset-0 opacity-40 rounded-[1.6rem] overflow-hidden">
                        <div className="absolute top-1/3 left-1/4 w-40 h-40 rounded-full bg-accent/20 blur-3xl" />
                        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 rounded-full bg-accent/15 blur-3xl" />
                      </div>
                      
                      {/* Play button */}
                      <button
                        onClick={() => videoUrl && setIsPlaying(true)}
                        className="relative w-24 h-24 md:w-28 md:h-28 bg-gradient-gold rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group z-10"
                        style={{ boxShadow: '0 0 50px hsl(43 85% 55% / 0.5)' }}
                      >
                        <Play className="w-10 h-10 md:w-12 md:h-12 text-primary ml-1" fill="currentColor" />
                        <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping" />
                      </button>
                      
                      <p className="text-primary-foreground/70 mt-6 text-base font-medium z-10">
                        {videoUrl ? "Clique para assistir" : "Vídeo em breve"}
                      </p>
                    </div>
                  )}
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-gradient-gold text-primary text-sm font-bold px-4 py-2 rounded-full z-30 shadow-lg">
                    ▶ Assista Agora
                  </div>
                </div>
              </div>
              
              {/* Soft shadow below video */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-primary/10 blur-2xl rounded-full" />
            </div>

            {/* Content below video */}
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xl md:text-2xl text-primary leading-relaxed mb-6 font-medium">
                Você não precisa ser especialista, nem dominar juridiquês, para começar a vender para o poder público.
              </p>
              <p className="text-secondary mb-10 leading-relaxed text-lg">
                Este eBook entrega o <strong className="text-primary font-semibold">passo a passo completo</strong> do processo licitatório, desde a organização inicial dos documentos até a finalização da contratação, mostrando como atuar com{" "}
                <span className="text-accent font-semibold">segurança jurídica</span> em todas as etapas.
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {[
                  "✔ Linguagem simples e objetiva",
                  "✔ Conteúdo aplicado à prática real",
                  "✔ Checklists e modelos prontos"
                ].map((item, index) => (
                  <span
                    key={index}
                    className="bg-accent/10 text-accent font-semibold text-sm px-6 py-3 rounded-full border border-accent/20"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={handleCheckout}
                className="btn-gold btn-pulse group flex items-center gap-3 mx-auto text-lg"
              >
                👉 Quero começar agora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Smooth organic curve transition */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg 
            viewBox="0 0 1440 100" 
            className="w-full h-16 md:h-24"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="videoToNext" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(44, 85%, 97%)" stopOpacity="0" />
                <stop offset="100%" stopColor="hsl(0, 0%, 100%)" />
              </linearGradient>
            </defs>
            <path 
              fill="url(#videoToNext)"
              d="M0,40 Q720,100 1440,40 L1440,100 L0,100 Z"
            />
            <path 
              fill="hsl(0, 0%, 100%)"
              d="M0,60 Q720,100 1440,60 L1440,100 L0,100 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default VideoAuthoritySection;
