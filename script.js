// Configurações do WhatsApp
const WHATSAPP_CONFIG = {
    number: '5511999999999', // Substitua pelo número real
    message: 'Olá! Vi a página sobre o ebook de licitação da Dra. Larissa Martins e gostaria de saber mais informações. Posso receber o material?'
};

// Configuração do vídeo
const VIDEO_CONFIG = {
    url: '' // Adicione a URL do vídeo aqui
};

// Função para abrir WhatsApp
function openWhatsApp() {
    const encodedMessage = encodeURIComponent(WHATSAPP_CONFIG.message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    
    // Analytics (opcional)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            event_category: 'WhatsApp',
            event_label: 'CTA Button'
        });
    }
}

// Função para reproduzir vídeo
function playVideo() {
    const placeholder = document.querySelector('.video-placeholder');
    const video = document.getElementById('testimonial-video');
    
    if (VIDEO_CONFIG.url) {
        video.querySelector('source').src = VIDEO_CONFIG.url;
        video.load();
        placeholder.style.display = 'none';
        video.style.display = 'block';
        video.play();
    } else {
        alert('Vídeo será adicionado em breve!');
    }
}

// Animações de scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observar elementos com animação
    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach((el) => observer.observe(el));
}

// Scroll suave para âncoras
function initSmoothScroll() {
    document.addEventListener('click', (e) => {
        const target = e.target.closest('a[href^="#"]');
        if (target) {
            e.preventDefault();
            const element = document.querySelector(target.getAttribute('href'));
            if (element) {
                element.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}

// Efeito parallax simples
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-background, .cta-background');
        
        parallaxElements.forEach((element) => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Animação do botão WhatsApp
function initWhatsAppAnimation() {
    const whatsappButton = document.getElementById('floating-whatsapp');
    
    // Adicionar pulse a cada 10 segundos
    setInterval(() => {
        whatsappButton.style.animation = 'none';
        setTimeout(() => {
            whatsappButton.style.animation = 'float 3s ease-in-out infinite, pulse 0.5s ease-in-out';
        }, 100);
    }, 10000);
}

// Lazy loading para imagens
function initLazyLoading() {
    const images = document.querySelectorAll('img[src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach((img) => {
        img.style.opacity = '0';
        imageObserver.observe(img);
    });
}

// Contador de visitantes (opcional)
function updateVisitorCount() {
    const count = localStorage.getItem('visitorCount') || 0;
    const newCount = parseInt(count) + 1;
    localStorage.setItem('visitorCount', newCount);
    
    // Pode ser usado para mostrar "X pessoas visualizaram hoje"
    console.log(`Visitante número: ${newCount}`);
}

// Detecção de dispositivo móvel
function isMobile() {
    return window.innerWidth <= 768;
}

// Ajustar tamanhos para mobile
function adjustForMobile() {
    if (isMobile()) {
        // Ajustes específicos para mobile
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.style.fontSize = 'clamp(2rem, 8vw, 3rem)';
        }
    }
}

// Prevenção de spam no WhatsApp
let lastClickTime = 0;
const CLICK_THROTTLE = 3000; // 3 segundos

function throttledWhatsAppClick() {
    const now = Date.now();
    if (now - lastClickTime > CLICK_THROTTLE) {
        lastClickTime = now;
        openWhatsApp();
    } else {
        console.log('Por favor, aguarde alguns segundos antes de clicar novamente.');
    }
}

// Substituir a função openWhatsApp por versão throttled
window.openWhatsApp = throttledWhatsAppClick;

// Efeitos visuais adicionais
function addVisualEffects() {
    // Adicionar partículas de fundo (opcional)
    const hero = document.querySelector('.hero-section');
    if (hero) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 3 + 2}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                z-index: 1;
            `;
            hero.appendChild(particle);
        }
    }
}

// Rastreamento de eventos (opcional)
function trackEvent(action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: 'Landing Page',
            event_label: label
        });
    }
    console.log(`Event tracked: ${action} - ${label}`);
}

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Landing Page Larissa Martins - Inicializando...');
    
    // Inicializar Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Inicializar funcionalidades
    initScrollAnimations();
    initSmoothScroll();
    initParallax();
    initWhatsAppAnimation();
    initLazyLoading();
    updateVisitorCount();
    adjustForMobile();
    addVisualEffects();
    
    // Trackear carregamento da página
    trackEvent('page_view', 'Landing Page');
    
    console.log('✅ Inicialização completa!');
});

// Redimensionamento da janela
window.addEventListener('resize', adjustForMobile);

// Rastreamento de scroll
let scrollTracked = false;
window.addEventListener('scroll', () => {
    if (!scrollTracked && window.pageYOffset > window.innerHeight * 0.25) {
        trackEvent('scroll', '25% da página');
        scrollTracked = true;
    }
});

// Rastreamento de saída (quando usuário está prestes a sair)
document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 0) {
        trackEvent('exit_intent', 'Mouse deixou a página');
        // Aqui poderia mostrar um popup de última chance
    }
});

// Função para atualizar configurações facilmente
window.updateConfig = function(config) {
    if (config.whatsapp) {
        Object.assign(WHATSAPP_CONFIG, config.whatsapp);
    }
    if (config.video) {
        Object.assign(VIDEO_CONFIG, config.video);
    }
    console.log('Configuração atualizada:', { WHATSAPP_CONFIG, VIDEO_CONFIG });
};

// Exemplo de uso:
// window.updateConfig({
//     whatsapp: {
//         number: '5511987654321',
//         message: 'Nova mensagem personalizada'
//     },
//     video: {
//         url: 'https://exemplo.com/video.mp4'
//     }
// });

console.log('📱 WhatsApp configurado para:', WHATSAPP_CONFIG.number);
console.log('🎥 Vídeo URL:', VIDEO_CONFIG.url || 'Não configurado ainda');