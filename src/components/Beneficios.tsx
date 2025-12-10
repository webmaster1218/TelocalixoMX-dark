'use client';

import React from 'react';
import { Shield, Package, Users, Tag } from 'lucide-react';

const Beneficios: React.FC = () => {
  return (
    <div id="beneficios" className="scroll-reveal w-full rounded-3xl border border-white/10 bg-[#080808] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-10 relative overflow-hidden group">
      <div className="max-w-md">
        <h2 className="text-3xl font-semibold text-white tracking-tight mb-3">Ventajas Exclusivas para Distribuidores</h2>
        <p className="text-zinc-400 leading-relaxed">Valor agregado para distribuidores: precio competitivo, disponibilidad inmediata y acompañamiento técnico constante</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl w-full">
        <div className="scroll-reveal-stagger-1 flex items-center gap-3 px-4 py-3 rounded-xl border border-white/20 bg-transparent hover:bg-white/5 transition-colors cursor-default">
          <div className="w-10 h-10 rounded-lg bg-transparent flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white block">Calidad Premium</span>
            <span className="text-xs text-zinc-400">Dispositivos GPS Wanwaytech certificados con tecnología 4G</span>
          </div>
        </div>

        <div className="scroll-reveal-stagger-2 flex items-center gap-3 px-4 py-3 rounded-xl border border-white/20 bg-transparent hover:bg-white/5 transition-colors cursor-default">
          <div className="w-10 h-10 rounded-lg bg-transparent flex items-center justify-center flex-shrink-0">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white block">Stock Inmediato</span>
            <span className="text-xs text-zinc-400">Entrega inmediata en CDMX, Puebla y León Gto</span>
          </div>
        </div>

        <div className="scroll-reveal-stagger-3 flex items-center gap-3 px-4 py-3 rounded-xl border border-white/20 bg-transparent hover:bg-white/5 transition-colors cursor-default">
          <div className="w-10 h-10 rounded-lg bg-transparent flex items-center justify-center flex-shrink-0">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white block">Acompañamiento</span>
            <span className="text-xs text-zinc-400">Soporte técnico constante y capacitación</span>
          </div>
        </div>

        <div className="scroll-reveal-stagger-4 flex items-center gap-3 px-4 py-3 rounded-xl border border-white/20 bg-transparent hover:bg-white/5 transition-colors cursor-default">
          <div className="w-10 h-10 rounded-lg bg-transparent flex items-center justify-center flex-shrink-0">
            <Tag className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white block">Plataforma Blanca</span>
            <span className="text-xs text-zinc-400">API integrada y branding propio</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Beneficios;