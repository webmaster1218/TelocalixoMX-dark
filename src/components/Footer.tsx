'use client';

import React from 'react';
import { MapPin, Phone, Mail, Shield, Award } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="scroll-reveal relative z-40 w-full border-t border-white/5 bg-black/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Logo y descripción */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Columna 1: Logo */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/imagenes/Logo telocalizo.png"
                alt="Telocalizo MX"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Líderes en tecnología GPS para protección de motocicletas en México. Soluciones confiables para distribuidores mayoristas.
            </p>
          </div>

          {/* Columna 2: Productos */}
          <div>
            <h3 className="text-white font-semibold mb-4">Productos</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">Rastreadores GPS</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Software de Monitoreo</a></li>
              <li><a href="#" className="hover:text-white transition-colors">App Móvil</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API para Desarrolladores</a></li>
            </ul>
          </div>

          {/* Columna 3: Servicios */}
          <div>
            <h3 className="text-white font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">Instalación Profesional</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Soporte Técnico 24/7</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Capacitación</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mantenimiento</a></li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contacto</h3>
            <div className="space-y-3 text-sm text-zinc-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-zinc-400" />
                <a href="tel:+5235423613" className="hover:text-white transition-colors">+52 56 3542 3613</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-zinc-400" />
                <a href="mailto:info@telocalizo.mx" className="hover:text-white transition-colors">info@telocalizo.mx</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-zinc-400" />
                <span>Cosmo 132, Los Limones<br />León, Guanajuato 37448</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-sm text-zinc-500">
              © 2024 Telocalizo MX. Todos los derechos reservados.<br />
              Hecho con ❤️ en México para distribuidores GPS
            </div>

            {/* Enlaces legales */}
            <div className="flex flex-wrap gap-6 text-sm text-zinc-500">
              <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
              <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
              <a href="#" className="hover:text-white transition-colors">Cumplimiento IFT</a>
            </div>

            {/* Certificaciones */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4 text-[#ff8e5e]" />
                <span className="text-xs text-zinc-500">Certificado IFT</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-blue-400" />
                <span className="text-xs text-zinc-500">ISO 9001</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;