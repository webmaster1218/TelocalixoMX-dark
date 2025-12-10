'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const phoneNumber = '5235423613'; // Número de teléfono sin + ni espacios
  const message = encodeURIComponent('Hola, estoy interesado en los rastreadores GPS para distribuidores. Me gustaría recibir más información.');

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 group"
      aria-label="Contactar por WhatsApp"
    >
      <img
        src="/imagenes/whatsapp-logo.png"
        alt="WhatsApp"
        className="w-8 h-8 object-contain filter drop-shadow-md"
      />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-800 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        Contáctanos por WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;