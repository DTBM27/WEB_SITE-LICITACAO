import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppProps {
  whatsappUrl: string;
}

const FloatingWhatsApp = ({ whatsappUrl }: FloatingWhatsAppProps) => {
  const handleClick = () => {
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:scale-110 group"
      aria-label="Falar no WhatsApp"
    >
      {/* Pulse ring */}
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-25" />
      
      <MessageCircle className="h-7 w-7 relative z-10" />
      
      {/* Tooltip on hover */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card text-foreground px-4 py-2 rounded-xl text-sm shadow-xl border border-border whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Tire suas dúvidas
      </span>
    </button>
  );
};

export default FloatingWhatsApp;