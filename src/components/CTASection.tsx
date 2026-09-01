import { Button } from "@/components/ui/button";
import { CheckCircle, MessageCircle, ArrowRight, Sparkles } from "lucide-react";

interface CTASectionProps {
  whatsappUrl: string;
}

const finalBenefits = [
  "Método comprovado e testado por anos",
  "Linguagem simples e acessível",
  "Passo a passo completo e prático",
  "Documentação e prazos explicados",
  "Estratégias de profissionais vencedores",
  "Suporte direto com a Dra. Larissa"
];

const CTASection = ({ whatsappUrl }: CTASectionProps) => {
  const handleWhatsAppClick = () => {
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative py-20 lg:py-32 section-hero overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-secondary"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          {/* Main content */}
          <div className="text-center space-y-8 mb-12 fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/40 rounded-full px-6 py-3">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="text-white font-bold">Oportunidade Limitada</span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight">
              As licitações que você sempre quis vencer{" "}
              <span className="text-accent">estão a um passo de você</span>
            </h2>

            {/* Subheadline */}
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Aproveite o lançamento e tenha acesso direto ao método que está transformando a vida de quem participa de licitações públicas.
            </p>
          </div>

          {/* Benefits grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 fade-in-up">
            {finalBenefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 hover:bg-white/15 transition-all"
              >
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                <span className="text-white font-semibold">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Value proposition card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 lg:p-12 mb-12 fade-in-up">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-3 bg-accent/20 rounded-full px-6 py-3">
                <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                <span className="text-white font-bold">Garantia de Qualidade</span>
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold text-white">
                Você pode começar sem risco
              </h3>
              
              <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
                A Dra. Larissa oferece suporte direto e um conteúdo 100% prático e testado. 
                Este não é apenas mais um ebook teórico — é um guia completo com estratégias reais que funcionam.
              </p>

              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="font-semibold">Conteúdo Exclusivo</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="font-semibold">Suporte Especializado</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="font-semibold">Resultados Comprovados</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="text-center space-y-6 fade-in-up">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={handleWhatsAppClick}
                size="xl"
                variant="whatsapp"
                className="group text-lg font-bold shadow-[var(--shadow-gold)] bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto"
              >
                <MessageCircle className="mr-2 h-6 w-6" />
                Falar com a Dra. Larissa no WhatsApp Agora
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <p className="text-white/80 text-lg">
              ⚡ <strong className="text-white">Resposta rápida:</strong> Nossa equipe está online e pronta para te atender
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 pt-8">
              <div className="flex items-center gap-2 text-white/90">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm font-semibold">Atendimento Personalizado</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm font-semibold">Conteúdo de Qualidade</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm font-semibold">Método Comprovado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
