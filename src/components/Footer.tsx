import { Instagram, Linkedin, Mail } from "lucide-react";
import logoLarissa from "@/assets/logo-larissa-martins.png";
const Footer = () => {
  const currentYear = new Date().getFullYear();
  return <footer className="relative overflow-hidden">
      {/* Smooth curve transition from previous section */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg viewBox="0 0 1440 60" className="w-full h-12" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ctaToFooter" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(346, 88%, 18%)" />
              <stop offset="100%" stopColor="hsl(27, 56%, 25%)" />
            </linearGradient>
          </defs>
          <rect width="1440" height="60" fill="url(#ctaToFooter)" />
        </svg>
      </div>
      
      {/* Main footer */}
      <div className="bg-secondary pt-12 pb-6 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Brand with logo inside white square */}
              <div>
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <img alt="Dra. Larissa Martins" className="h-10 w-10 object-contain" src="/imagens/logo-larissa-martins.png" />
                </div>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  Especialista em Direito Administrativo e Licitações Públicas.
                </p>
              </div>

              {/* Links */}
              <div>
                <h4 className="text-primary-foreground font-bold mb-3 font-cinzel text-sm">Links Úteis</h4>
                <ul className="space-y-1.5">
                  <li>
                    <a href="#" className="text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                      Política de Privacidade
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                      Termos de Uso
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-primary-foreground font-bold mb-3 font-cinzel text-sm">Contato</h4>
                <a href="mailto:contato@larissamartins.com" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-sm transition-colors mb-3">
                  <Mail className="w-4 h-4" />
                  contato@larissamartins.com
                </a>
                <div className="flex gap-2">
                  <a href="#" className="w-9 h-9 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300" aria-label="Instagram">
                    <Instagram className="w-4 h-4 text-primary-foreground" />
                  </a>
                  <a href="#" className="w-9 h-9 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300" aria-label="LinkedIn">
                    <Linkedin className="w-4 h-4 text-primary-foreground" />
                  </a>
                </div>
              </div>
            </div>

            {/* Organic divider */}
            <div className="h-px w-full mb-6" style={{
            background: 'linear-gradient(90deg, transparent, hsl(43, 85%, 55%, 0.2), transparent)'
          }} />

            {/* Copyright */}
            <div className="space-y-2">
              <p className="text-center text-primary-foreground/60 text-xs">
                © {currentYear} Dra. Larissa Martins. Todos os direitos reservados.
              </p>
              <p className="text-center text-primary-foreground/40 text-[10px] max-w-xl mx-auto leading-relaxed">
                Este produto não garante a obtenção de resultados. Qualquer referência ao desempenho de uma estratégia não deve ser interpretada como uma garantia de resultados.
              </p>
              
              {/* PHORG signature - extremely discreet */}
              <p className="text-center text-primary-foreground/25 text-[9px] mt-4 tracking-widest font-light">
                by PHORG
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;