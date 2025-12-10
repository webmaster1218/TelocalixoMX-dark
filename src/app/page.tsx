'use client';

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Beneficios from '@/components/Beneficios';
import ProductCarousel from '@/components/ProductCarousel';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import HyperspeedBackground from '@/components/HyperspeedBackground';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  useEffect(() => {
    // Animar elementos hero al cargar
    const heroElements = document.querySelectorAll('.hero-animate');
    heroElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-fade-in-up');
      }, index * 150);
    });

    // Intersection Observer para scroll reveal
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    // Observar todos los elementos con scroll-reveal
    const revealElements = document.querySelectorAll([
      '.scroll-reveal',
      '.scroll-reveal-left',
      '.scroll-reveal-right',
      '.scroll-reveal-scale'
    ].join(','));

    revealElements.forEach(el => {
      observer.observe(el);
    });

    // Smooth scroll para enlaces de ancla
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);

    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleSmoothScroll);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-purple-500/30">
      {/* Background: Hyperspeed Canvas */}
      <HyperspeedBackground />

      {/* Navigation */}
      <Navbar />

      {/* Hero Content - AIDA Framework */}
      <Hero />

      {/* Sección Beneficios para Distribuidores */}
      <div className="md:px-6 w-full max-w-7xl z-40 mx-auto px-4">
        <Beneficios />

        {/* Catálogo de Productos con Carousel */}
        <div id="productos" className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <ProductCarousel />
        </div>

        {/* Formulario de Contacto B2B */}
        <ContactForm />
      </div>

      {/* Footer Telocalizo MX */}
      <Footer />

      {/* WhatsApp Button Fixed */}
      <WhatsAppButton />
    </div>
  );
}