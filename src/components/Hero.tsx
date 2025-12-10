'use client';

import React from 'react';
import { Zap, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <main id="inicio" className="relative z-40 flex flex-col items-center justify-center px-4 pt-16 pb-20 text-center w-full max-w-5xl mx-auto">
      {/* ATENCIÓN: Alerta de descuento */}
      <div className="hero-animate mb-8 inline-flex items-center gap-2 rounded-full border border-[#ff8e5e]/30 bg-[#ff8e5e]/10 px-4 py-2 text-sm font-medium text-[#ff8e5e] backdrop-blur-sm">
        <span className="flex h-2 w-2 rounded-full bg-[#ff8e5e] animate-pulse"></span>
        <span>⚡ ¡10% OFF en tu primer pedido! Mínimo 10 unidades</span>
      </div>

      {/* INTERÉS: Título principal que resuelve el problema */}
      <h1 className="hero-animate text-4xl sm:text-6xl md:text-8xl font-semibold tracking-tight title-gradient mb-6 md:mb-8 leading-[1.1] md:leading-[1.05]">
        Rastreadores GPS para<br />
        Distribuidores Mayoristas
      </h1>

      {/* DESEO: Descripción de beneficios y valor */}
      <p className="hero-animate text-lg sm:text-xl md:text-2xl text-zinc-400 font-normal max-w-3xl mx-auto leading-relaxed mb-8 md:mb-12 px-2">
        Importadores directos Wanwaytech con <span className="text-[#ff8e5e] font-semibold">90% de tasa de recuperación</span>.
        Stock inmediato en CDMX, Puebla y León Gto. Certificación IFT y soporte 24/7.
      </p>

      {/* ACCIÓN: Botones claros de conversión */}
      <div className="hero-animate flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto mb-12">
        <a href="#contacto" className="btn-glow group relative inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 border border-[#ff8e5e]/50 px-8 py-3.5 text-lg font-medium text-white transition-all hover:border-[#ff8e5e] hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ff8e5e] focus:ring-offset-2 focus:ring-offset-black w-full sm:w-auto">
          <span>Solicitar Cotización</span>
          <Zap className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#ff8e5e]" />
        </a>

        <a href="tel:+5235423613" className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-lg font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10 w-full sm:w-auto">
          <span>Llamar Ahora</span>
          <Phone className="w-5 h-5 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>

      {/* Prueba social: Estadísticas de confianza */}
      <div className="hero-animate grid grid-cols-3 gap-2 sm:gap-8 text-center w-full max-w-2xl mx-auto">
        <div className="flex flex-col gap-1 sm:gap-2 p-2 rounded-xl bg-white/5 sm:bg-transparent">
          <div className="text-2xl sm:text-3xl font-bold text-[#ff8e5e]">90%</div>
          <div className="text-xs sm:text-sm text-zinc-500">Tasa de recuperación</div>
        </div>
        <div className="flex flex-col gap-1 sm:gap-2 p-2 rounded-xl bg-white/5 sm:bg-transparent">
          <div className="text-2xl sm:text-3xl font-bold text-[#ff8e5e]">5+</div>
          <div className="text-xs sm:text-sm text-zinc-500">Modelos GPS</div>
        </div>
        <div className="flex flex-col gap-1 sm:gap-2 p-2 rounded-xl bg-white/5 sm:bg-transparent">
          <div className="text-2xl sm:text-3xl font-bold text-[#ff8e5e]">24/7</div>
          <div className="text-xs sm:text-sm text-zinc-500">Soporte México</div>
        </div>
      </div>
    </main>
  );
};

export default Hero;