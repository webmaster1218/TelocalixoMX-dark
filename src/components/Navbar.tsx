'use client';

import React from 'react';
import { MapPin, Phone, ChevronDown, ArrowRight, Zap, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(targetId);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  };

  return (
    <nav className="relative z-50 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <a href="#inicio" onClick={(e) => handleSmoothScroll(e, '#inicio')} className="block hover:opacity-80 transition-opacity relative z-50">
          <img
            src="/imagenes/Logo telocalizo.png"
            alt="Telocalizo MX"
            className="h-10 md:h-12 w-auto object-contain"
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#productos" onClick={(e) => handleSmoothScroll(e, '#productos')} className="text-sm font-normal text-zinc-400 hover:text-white transition-colors">Productos</a>
          <a href="#beneficios" onClick={(e) => handleSmoothScroll(e, '#beneficios')} className="text-sm font-normal text-zinc-400 hover:text-white transition-colors">Ventajas Exclusivas</a>
          <a href="#contacto" onClick={(e) => handleSmoothScroll(e, '#contacto')} className="text-sm font-normal text-zinc-400 hover:text-white transition-colors">Contacto</a>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <a href="tel:+5235423613" className="hidden md:flex items-center gap-1 group text-sm font-medium text-white pr-1">
          <Phone className="w-4 h-4" />
          +52 56 3542 3613
        </a>

        {/* CTA Button */}
        <a href="#contacto" onClick={(e) => handleSmoothScroll(e, '#contacto')} className="hidden xs:flex text-xs font-medium bg-[#ff8e5e] text-black px-4 py-2 rounded-full hover:bg-[#ff6b35] transition-colors items-center gap-1 group relative z-50">
          ¡10% OFF!
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </a>

        {/* Mobile Menu Button - Aseguramos un z-index altísimo para que siempre sea clicable */}
        <button
          className="md:hidden relative z-[60] p-2 text-zinc-400 hover:text-white transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay Final */}
      <div
        className={`fixed inset-0 z-50 bg-[#000000]/95 backdrop-blur-3xl transition-all duration-300 md:hidden flex flex-col items-center justify-center ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none"></div>

        <nav className="flex flex-col items-center space-y-8 w-full px-6 relative z-10">
          <a
            href="#inicio"
            onClick={(e) => handleSmoothScroll(e, '#inicio')}
            className="text-4xl font-semibold text-white tracking-tight hover:text-[#ff8e5e] transition-colors"
          >
            Inicio
          </a>
          <a
            href="#productos"
            onClick={(e) => handleSmoothScroll(e, '#productos')}
            className="text-4xl font-semibold text-white tracking-tight hover:text-[#ff8e5e] transition-colors"
          >
            Productos
          </a>
          <a
            href="#beneficios"
            onClick={(e) => handleSmoothScroll(e, '#beneficios')}
            className="text-4xl font-semibold text-white tracking-tight hover:text-[#ff8e5e] transition-colors"
          >
            Ventajas
          </a>
          <a
            href="#contacto"
            onClick={(e) => handleSmoothScroll(e, '#contacto')}
            className="text-4xl font-semibold text-white tracking-tight hover:text-[#ff8e5e] transition-colors"
          >
            Contacto
          </a>

          <div className="w-16 h-px bg-white/10 my-6" />

          <a
            href="#contacto"
            onClick={(e) => handleSmoothScroll(e, '#contacto')}
            className="w-full max-w-xs bg-[#ff8e5e] text-black py-4 rounded-xl text-lg font-bold text-center hover:bg-[#ff6b35] transition-all transform hover:scale-105 shadow-xl shadow-[#ff8e5e]/20 flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5 fill-black" />
            ¡Obtener 10% OFF!
          </a>

          <a href="tel:+5235423613" className="flex items-center gap-3 text-lg text-zinc-400 mt-6 hover:text-white transition-colors">
            <Phone className="w-5 h-5" />
            +52 56 3542 3613
          </a>
        </nav>
      </div>
    </nav>
  );
};

export default Navbar;