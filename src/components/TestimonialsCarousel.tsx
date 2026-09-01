import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useRef, useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Carlos Eduardo",
    role: "Empresário",
    avatar: "CE",
    rating: 5,
    content: "Participei da minha primeira licitação e ganhei! O conteúdo é extremamente prático e fácil de entender. Recomendo demais!",
    result: "Ganhou sua primeira licitação em 30 dias"
  },
  {
    id: 2,
    name: "Ana Paula Silva",
    role: "Contadora",
    avatar: "AP",
    rating: 5,
    content: "Finalmente entendi todo o processo de licitação. Os checklists são incríveis e me ajudam a orientar meus clientes com confiança.",
    result: "Ampliou serviços para 15 novos clientes"
  },
  {
    id: 3,
    name: "Roberto Mendes",
    role: "Prestador de Serviços",
    avatar: "RM",
    rating: 5,
    content: "Eu tinha medo de errar nos documentos e ser inabilitado. Com esse guia, consegui me organizar e participar sem problemas.",
    result: "Zero inabilitações após aplicar o método"
  },
  {
    id: 4,
    name: "Fernanda Costa",
    role: "Empresária",
    avatar: "FC",
    rating: 5,
    content: "O melhor investimento que fiz para minha empresa. A Dra. Larissa explica de forma clara e objetiva. Vale cada centavo!",
    result: "3 contratos públicos em 6 meses"
  },
  {
    id: 5,
    name: "Marcos Oliveira",
    role: "Consultor",
    avatar: "MO",
    rating: 5,
    content: "Material completo e muito bem organizado. Os modelos prontos economizaram horas do meu trabalho. Excelente!",
    result: "Reduziu tempo de preparação em 70%"
  },
  {
    id: 6,
    name: "Juliana Santos",
    role: "Advogada",
    avatar: "JS",
    rating: 5,
    content: "Indico para todos os meus clientes que querem entrar no mercado de licitações. Conteúdo técnico, mas acessível.",
    result: "20+ clientes atendidos com sucesso"
  }
];

const TestimonialsCarousel = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 360;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 400);
    }
  };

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

      <div className="py-20 lg:py-28 bg-background relative">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/[0.04] rounded-full blur-[100px]" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section header */}
          <div className="text-center mb-14">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              Prova Social
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
              Veja o que{" "}
              <span className="text-accent">nossos alunos</span> dizem
            </h2>
            <p className="text-secondary text-lg max-w-2xl mx-auto">
              Resultados reais de quem aplicou o método da Dra. Larissa
            </p>
          </div>

          {/* Carousel container */}
          <div className="relative max-w-6xl mx-auto">
            {/* Navigation buttons */}
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`absolute -left-2 md:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 bg-card border border-border rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
                canScrollLeft 
                  ? 'opacity-100 hover:bg-accent hover:border-accent hover:text-primary cursor-pointer' 
                  : 'opacity-0 cursor-not-allowed pointer-events-none'
              }`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`absolute -right-2 md:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 bg-card border border-border rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
                canScrollRight 
                  ? 'opacity-100 hover:bg-accent hover:border-accent hover:text-primary cursor-pointer' 
                  : 'opacity-0 cursor-not-allowed pointer-events-none'
              }`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Carousel */}
            <div
              ref={carouselRef}
              onScroll={checkScroll}
              className="flex gap-6 overflow-x-auto scrollbar-hide px-2 py-4 snap-x snap-mandatory"
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-shrink-0 w-[320px] md:w-[360px] bg-card rounded-[1.75rem] p-7 border border-border/30 shadow-md hover:shadow-xl transition-all duration-400 snap-start hover:-translate-y-1"
                >
                  {/* Quote icon */}
                  <Quote className="w-10 h-10 text-accent/20 mb-4" />

                  {/* Content */}
                  <p className="text-primary mb-5 leading-relaxed text-sm">
                    "{testimonial.content}"
                  </p>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                    ))}
                  </div>

                  {/* Result badge */}
                  <div className="bg-accent/10 text-accent text-xs font-semibold px-4 py-2 rounded-full inline-block mb-5">
                    ✓ {testimonial.result}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-5 border-t border-border/50">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-sm">
                        {testimonial.avatar}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-primary text-sm">{testimonial.name}</p>
                      <p className="text-xs text-secondary">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Scroll indicator */}
            <div className="flex justify-center items-center gap-3 mt-8">
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-accent/30" />
                ))}
              </div>
              <span className="text-sm text-secondary ml-3 font-medium">
                Arraste para ver mais →
              </span>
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
              fill="hsl(0, 0%, 100%)"
              d="M0,30 Q720,60 1440,30 L1440,60 L0,60 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
