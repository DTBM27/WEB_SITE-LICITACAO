import { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import VideoAuthoritySection from "@/components/VideoAuthoritySection";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import BenefitsSection from "@/components/BenefitsSection";
import SellWithoutExperienceSection from "@/components/SellWithoutExperienceSection";
import TargetAudienceSection from "@/components/TargetAudienceSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import WhatYouLearnSection from "@/components/WhatYouLearnSection";
import ChecklistsSection from "@/components/ChecklistsSection";
import AuthoritySection from "@/components/AuthoritySection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  // Configuration - easily editable
  const checkoutUrl = "#"; // Replace with actual checkout URL
  const whatsappNumber = "5511999999999"; // Replace with actual number
  const whatsappMessage = encodeURIComponent(
    "Olá! Vi o Guia de Licitações da Dra. Larissa e gostaria de tirar algumas dúvidas."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Add smooth scrolling behavior
  useEffect(() => {
    // Initialize animations on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      });
    }, observerOptions);

    // Observe all fade-in-up elements
    const fadeElements = document.querySelectorAll(".fade-in-up");
    fadeElements.forEach((el) => observer.observe(el));

    // Smooth scroll for anchor links
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    };

    // Add event listeners to anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => {
      link.addEventListener("click", handleSmoothScroll);
    });

    // Cleanup
    return () => {
      observer.disconnect();
      anchorLinks.forEach((link) => {
        link.removeEventListener("click", handleSmoothScroll);
      });
    };
  }, []);

  return (
    <main className="min-h-screen">
      {/* SEO structured data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Guia Completo de Licitações - Dra. Larissa Martins",
          description:
            "Aprenda a vender para o governo sem medo da licitação. Guia prático para empresários, prestadores de serviço e contadores.",
          provider: {
            "@type": "Person",
            name: "Dra. Larissa Martins",
            jobTitle: "Advogada Especialista em Licitações Públicas",
          },
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
          },
        })}
      </script>

      {/* Hero Section */}
      <HeroSection checkoutUrl={checkoutUrl} />

      {/* Video + Authority Section (above the fold) */}
      <VideoAuthoritySection checkoutUrl={checkoutUrl} />

      {/* Benefits Section */}
      <BenefitsSection />

      {/* Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* Sell Without Experience Section */}
      <SellWithoutExperienceSection checkoutUrl={checkoutUrl} />

      {/* Target Audience Section */}
      <TargetAudienceSection />

      {/* Problem & Solution Section */}
      <ProblemSolutionSection checkoutUrl={checkoutUrl} />

      {/* What You'll Learn Section */}
      <WhatYouLearnSection />

      {/* Checklists Section */}
      <ChecklistsSection checkoutUrl={checkoutUrl} />

      {/* Authority Section - About Dra. Larissa */}
      <AuthoritySection />

      {/* Final CTA Section */}
      <FinalCTASection checkoutUrl={checkoutUrl} />

      {/* Footer */}
      <Footer />

      {/* Single Floating WhatsApp Button */}
      <FloatingWhatsApp whatsappUrl={whatsappUrl} />
    </main>
  );
};

export default Index;

