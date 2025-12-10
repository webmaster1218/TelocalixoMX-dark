'use client';

import React, { useState } from 'react';
import { Package, Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

interface FormData {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  empresa: string;
  volumen: string;
  mensaje: string;
  aceptaTerminos: boolean;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    empresa: '',
    volumen: '',
    mensaje: '',
    aceptaTerminos: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulación de envío
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitted(true);
    setIsSubmitting(false);

    // Resetear después de 3 segundos
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        empresa: '',
        volumen: '',
        mensaje: '',
        aceptaTerminos: false
      });
    }, 3000);
  };

  return (
    <div id="contacto" className="scroll-reveal w-full max-w-7xl mx-auto py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Columna Izquierda: Información (2 bloques) */}
        <div className="flex flex-col gap-6">

          {/* Bloque 1: Quiénes Somos */}
          <div className="rounded-3xl border border-white/10 bg-[#080808] p-8 md:p-10 flex flex-col justify-center h-full relative overflow-hidden group transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(255,142,94,0.1)]">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-110">
              <Package className="w-32 h-32 text-[#ff8e5e]" />
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                Quiénes Somos
              </h3>
              <p className="text-zinc-400 leading-relaxed text-base mb-8">
                En <strong className="text-white">Telocalizo MX</strong>, redefinimos el rastreo satelital. No solo vendemos dispositivos; entregamos <span className="text-[#ff8e5e]">control absoluto</span>. Somos el socio estratégico que tu negocio de seguridad necesita para escalar al siguiente nivel.
              </p>

              <div className="flex flex-wrap gap-3">
                {['Innovación 4.0', 'Seguridad Total', 'Soporte Premium'].map((tag, i) => (
                  <span key={i} className="px-4 py-1.5 rounded-full bg-[#ff8e5e]/5 text-[#ff8e5e] text-xs font-semibold border border-[#ff8e5e]/20 tracking-wide hover:bg-[#ff8e5e]/10 transition-colors cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bloque 2: Trayectoria / Por qué elegirnos */}
          <div className="rounded-3xl border border-white/10 bg-[#080808] p-8 md:p-10 flex flex-col justify-center h-full relative overflow-hidden group transition-all duration-500">
            {/* Decorative Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"></div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                Nuestra Trayectoria
              </h3>

              <div className="space-y-4">
                {/* Ítem 1 */}
                <div className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-transparent hover:border-white/30 transition-colors cursor-default">
                  <div className="flex items-center justify-center shrink-0 w-10">
                    <span className="text-xl font-bold text-white">5+</span>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-sm block mb-1">Años de Liderazgo</span>
                    <span className="text-zinc-400 text-xs block">Innovando en el mercado de rastreo.</span>
                  </div>
                </div>

                {/* Ítem 2 */}
                <div className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-transparent hover:border-white/30 transition-colors cursor-default">
                  <div className="flex items-center justify-center shrink-0 w-10">
                    <span className="text-xl font-bold text-white">10k</span>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-sm block mb-1">Dispositivos Activos</span>
                    <span className="text-zinc-400 text-xs block">Protegiendo activos en todo México.</span>
                  </div>
                </div>

                {/* Ítem 3 */}
                <div className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-transparent hover:border-white/30 transition-colors cursor-default">
                  <div className="flex items-center justify-center shrink-0 w-10">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-white font-semibold text-sm block mb-1">Stock Inmediato</span>
                    <span className="text-zinc-400 text-xs block">Garantía de envío el mismo día.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Columna Derecha: Formulario Vertical */}
        <div className="rounded-3xl border border-white/10 bg-[#080808] p-8 md:p-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Conviértete en Distribuidor</h2>
            <p className="text-zinc-400 text-sm">Completa el formulario y recibe precios exclusivos.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  className="form-input w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder-zinc-600 outline-none transition-all"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Apellido</label>
                <input
                  type="text"
                  name="apellido"
                  required
                  value={formData.apellido}
                  onChange={handleChange}
                  className="form-input w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder-zinc-600 outline-none transition-all"
                  placeholder="Tu apellido"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Email Corporativo</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="form-input w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder-zinc-600 outline-none transition-all"
                placeholder="nombre@empresa.com"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Teléfono / WhatsApp</label>
              <input
                type="tel"
                name="telefono"
                required
                value={formData.telefono}
                onChange={handleChange}
                className="form-input w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder-zinc-600 outline-none transition-all"
                placeholder="+52 55 1234 5678"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Nombre de la Empresa</label>
              <input
                type="text"
                name="empresa"
                required
                value={formData.empresa}
                onChange={handleChange}
                className="form-input w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder-zinc-600 outline-none transition-all"
                placeholder="Nombre de tu negocio"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Volumen de Compra Mensual</label>
              <select
                name="volumen"
                value={formData.volumen}
                onChange={handleChange}
                className="form-input w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none transition-all"
              >
                <option value="">Selecciona volumen</option>
                <option value="10-50">10-50 unidades</option>
                <option value="51-100">51-100 unidades</option>
                <option value="101+">Más de 100 unidades</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Mensaje (Opcional)</label>
              <textarea
                name="mensaje"
                rows={3}
                value={formData.mensaje}
                onChange={handleChange}
                className="form-input w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder-zinc-600 outline-none transition-all resize-none"
                placeholder="¿Alguna duda específica?"
              />
            </div>

            <div className="mt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="aceptaTerminos"
                  required
                  checked={formData.aceptaTerminos}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 text-[#ff8e5e] bg-white/10 border-white/20 rounded focus:ring-[#ff8e5e] focus:ring-2 shrink-0"
                />
                <span className="text-xs text-zinc-500">
                  Acepto la política de privacidad y el uso de mis datos para contacto comercial.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isSubmitted}
              className={`mt-4 w-full py-3.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 group transition-all ${isSubmitted
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-[#ff8e5e] hover:bg-[#ff6b35] text-black shadow-lg shadow-[#ff8e5e]/20'
                } ${(isSubmitting || isSubmitted) ? 'opacity-80 cursor-not-allowed' : 'hover:-translate-y-0.5'}`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  <span>Procesando...</span>
                </>
              ) : isSubmitted ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>¡Enviado con Éxito!</span>
                </>
              ) : (
                <>
                  <span>Enviar Solicitud de Distribuidor</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactForm;