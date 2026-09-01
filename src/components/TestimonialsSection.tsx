import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Empresário - São Paulo",
    content: "Depois de aplicar o método da Dra. Larissa, conquistei meu primeiro contrato público em apenas 3 meses. O conteúdo é extremamente prático e direto ao ponto.",
    rating: 5,
    avatar: "CM"
  },
  {
    name: "Juliana Santos",
    role: "Gestora de Licitações - Brasília",
    content: "Trabalho com licitações há anos, mas o ebook da Dra. Larissa me mostrou estratégias que eu nunca havia considerado. Aumentei nossa taxa de sucesso em 40%!",
    rating: 5,
    avatar: "JS"
  },
  {
    name: "Roberto Silva",
    role: "Microempresário - Rio de Janeiro",
    content: "Tinha medo de participar de licitações por achar muito complicado. O método explicado no ebook é tão claro que até quem nunca participou consegue entender e aplicar.",
    rating: 5,
    avatar: "RS"
  }
];

const stats = [
  { value: "500+", label: "Empresas Assessoradas" },
  { value: "98%", label: "Taxa de Satisfação" },
  { value: "10+", label: "Anos de Experiência" },
  { value: "1000+", label: "Contratos Conquistados" }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28 section-light">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            Veja o que dizem quem já aplicou{" "}
            <span className="text-gradient-gold">o método</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Empresários e profissionais de todo o Brasil já estão conquistando contratos públicos com segurança e confiança.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="testimonial-card relative hover:shadow-xl transition-all duration-300 fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-accent/20" />
              
              <div className="space-y-4 relative z-10">
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold flex-shrink-0">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-primary">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators / Stats */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-12 shadow-[var(--shadow-elegant)] fade-in-up">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center space-y-2"
              >
                <p className="text-4xl lg:text-5xl font-bold text-accent">
                  {stat.value}
                </p>
                <p className="text-white/90 font-semibold">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom trust message */}
        <div className="text-center mt-12 fade-in-up">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-accent/30 rounded-full px-8 py-4 shadow-[var(--shadow-soft)]">
            <div className="flex -space-x-2">
              {['CM', 'JS', 'RS', 'AM'].map((initial, i) => (
                <div 
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold border-2 border-white"
                >
                  {initial}
                </div>
              ))}
            </div>
            <span className="text-primary font-semibold">
              Junte-se a centenas de profissionais que já dominam licitações
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
