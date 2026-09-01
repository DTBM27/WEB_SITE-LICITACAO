import { Play, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoSectionProps {
  whatsappUrl: string;
  videoUrl?: string; // Optional video URL to be added later
}

const VideoSection = ({ whatsappUrl, videoUrl }: VideoSectionProps) => {
  const handleWhatsAppClick = () => {
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            Veja Como é 
            <span className="text-gradient-gold"> Simples</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Assista ao vídeo exclusivo e descubra como nosso ebook vai transformar 
            seu conhecimento sobre licitações
          </p>
        </div>

        {/* Video Container */}
        <div className="relative mb-12 fade-in-up">
          <div className="aspect-video bg-gradient-hero rounded-3xl shadow-2xl overflow-hidden relative group">
            
            {videoUrl ? (
              // Actual video when URL is provided
              <video 
                controls 
                className="w-full h-full object-cover"
                poster="/api/placeholder/800/450"
              >
                <source src={videoUrl} type="video/mp4" />
                Seu navegador não suporta o elemento de vídeo.
              </video>
            ) : (
              // Placeholder for video
              <>
                <div className="absolute inset-0 bg-gradient-hero opacity-90" />
                <div className="relative z-10 flex items-center justify-center h-full">
                  <div className="text-center text-white">
                    <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white/30 transition-colors duration-300 cursor-pointer">
                      <Play className="h-12 w-12 text-white ml-1" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">
                      Apresentação da Dra. Larissa Martins
                    </h3>
                    <p className="text-lg opacity-90 max-w-md mx-auto">
                      Descubra os segredos para ter sucesso em licitações
                    </p>
                  </div>
                </div>
                
                {/* Overlay for interactivity */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </>
            )}
            
            {/* Video Badge */}
            <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg">
              <Video className="h-4 w-4 inline mr-2" />
              <span className="text-sm font-semibold">Conteúdo Exclusivo</span>
            </div>
          </div>
        </div>

        {/* Benefits Below Video */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-6 bg-muted rounded-2xl fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-primary mb-2">Conteúdo Completo</h3>
            <p className="text-muted-foreground">Tudo que você precisa saber sobre licitações em um só lugar</p>
          </div>
          
          <div className="text-center p-6 bg-muted rounded-2xl fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold text-primary mb-2">Acesso Imediato</h3>
            <p className="text-muted-foreground">Receba o ebook no seu WhatsApp em segundos</p>
          </div>
          
          <div className="text-center p-6 bg-muted rounded-2xl fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-primary mb-2">Resultados Práticos</h3>
            <p className="text-muted-foreground">Aplique o conhecimento imediatamente em suas licitações</p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center fade-in-up" style={{ animationDelay: '0.8s' }}>
          <Button 
            onClick={handleWhatsAppClick}
            variant="hero"
            size="xl"
            className="text-xl px-12 py-6"
          >
            Quero Acesso Completo Agora
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;