'use client';

import React, { useState, useEffect } from 'react';
import { Package, ChevronLeft, ChevronRight, CheckCircle, Shield, Award, ArrowUpRight, Wifi, Star } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  features: string[];
  popular?: boolean;
  image?: string;
  specs: {
    battery: string;
    dimensions: string;
    voltage?: string;
    weight?: string;
    protection?: string;
    extra?: string;
  };
  detailedFeatures: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: 'GS900',
    description: 'Rastreador 4G Compacto',
    price: 448.90,
    features: ['300mAh', '4G'],
    image: '/imagenes/gs900-real.png',
    specs: {
      battery: '300mAh',
      dimensions: '82×30.5×14.8mm',
      voltage: '9-90V',
      weight: '38g'
    },
    detailedFeatures: [
      'Tecnología 4G/2G Full Netcom',
      'Corte remoto de gasolina/energía',
      'Seguimiento cada 10 segundos',
      'Detección de ACC'
    ]
  },
  {
    id: 2,
    name: 'GS10',
    description: '8 Pines 4G Profesional',
    price: 629.74,
    features: ['8 Pines', 'Corte'],
    popular: true,
    image: '/imagenes/gs10-real.png',
    specs: {
      battery: '250mAh',
      dimensions: '79.5×42×12.5mm',
      voltage: '9-90V',
      weight: '51g'
    },
    detailedFeatures: [
      '8 pines de conexión profesional',
      'Detección de ACC',
      'Alarma SOS de emergencia',
      'Corte remoto de energía'
    ]
  },
  {
    id: 3,
    name: 'GS12',
    description: 'Impermeable IP67',
    price: 736.04,
    features: ['IP67', '250mAh'],
    image: '/imagenes/gs12-real.png',
    specs: {
      battery: '250mAh',
      dimensions: '84×38×19mm',
      protection: 'IP67',
      weight: '51g'
    },
    detailedFeatures: [
      'Certificación IP67 total',
      'Alarma de vibración',
      'Resistencia al agua y polvo',
      'Corte remoto de energía'
    ]
  },
  {
    id: 4,
    name: 'S20',
    description: 'Portátil con Imán',
    price: 864.20,
    features: ['6000mAh', 'Imán'],
    image: '/imagenes/s20-real.png',
    specs: {
      battery: '6000mAh',
      dimensions: '80×50×32mm',
      extra: 'Imán Inc.',
      weight: '170g'
    },
    detailedFeatures: [
      'Batería ultra duradera 6000mAh',
      'Imán incorporado potente',
      'Sensor de luz inteligente',
      'Alarma desmontable'
    ]
  },
  {
    id: 5,
    name: 'GP30',
    description: 'Para Mascotas',
    price: 790.12,
    features: ['800mAh', 'IP67'],
    image: '/imagenes/gp30-real.png',
    specs: {
      battery: '800mAh',
      dimensions: '63.5×38×18.5mm',
      extra: '5 Sistemas GPS',
      protection: 'IP67'
    },
    detailedFeatures: [
      '5 sistemas GPS posicionamiento',
      'IP67 resistencia agua',
      'Batería 800mAh recargable',
      'Recarga magnética fácil'
    ]
  }
];

const ProductCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [flippedId, setFlippedId] = useState<number | null>(null);

  const getVisibleSlides = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 640) return 1;
      if (window.innerWidth < 1024) return 2;
    }
    return 3;
  };

  const maxIndex = Math.max(0, products.length - getVisibleSlides());

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setFlippedId(null); // Reset flip on slide change
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setFlippedId(null); // Reset flip
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (slideIndex: number) => {
    if (isAnimating || slideIndex === currentIndex) return;
    setIsAnimating(true);
    setFlippedId(null);
    setCurrentIndex(Math.min(Math.max(0, slideIndex), maxIndex));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleCardClick = (id: number) => {
    setFlippedId(flippedId === id ? null : id);
  };

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      // Don't auto-slide if a card is flipped (user is reading)
      if (!isAnimating && flippedId === null) {
        nextSlide();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isAnimating, flippedId]);

  // Touch support
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.changedTouches[0].screenX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEndX(e.changedTouches[0].screenX);
    handleSwipe();
  };

  const handleSwipe = () => {
    if (touchEndX < touchStartX - 50) {
      nextSlide();
    }
    if (touchEndX > touchStartX + 50) {
      prevSlide();
    }
  };

  return (
    <>
      {/* Catálogo de Productos con Cards */}
      <div className="scroll-reveal-left md:col-span-5 rounded-3xl border border-white/10 bg-[#080808] p-8 flex flex-col justify-between relative group hover:border-[#ff8e5e]/30 transition-colors mt-8">
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowUpRight className="w-5 h-5 text-zinc-500" />
        </div>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#3d1d10] text-[#ff8e5e] text-xs font-semibold tracking-wide border border-[#ff8e5e]/20 mb-6">LÍNEA WANWAYTECH</span>
        </div>

        <div className="mt-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center border border-[#ff8e5e]/20">
              <Wifi className="w-5 h-5 text-[#ff8e5e]" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">Catálogo Completo</span>
              <span className="text-xs text-zinc-500">5 modelos GPS profesionales</span>
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-white tracking-tight leading-tight">Rastreadores GPS para Distribuidores</h3>
          <p className="text-zinc-400 text-sm mt-2">Precios exclusivos de distribuidor con 10% OFF en tu primer pedido</p>
        </div>
      </div>

      {/* Card 2: Producto Destacado GS10 */}
      <div className="scroll-reveal-scale md:col-span-4 rounded-3xl border border-white/10 bg-[#050505] relative overflow-hidden flex flex-col group mt-8">
        {/* Badge de Popular */}
        <div className="absolute top-4 right-4 z-20">
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#ff8e5e] text-black text-xs font-semibold">
            <Star className="w-3 h-3 fill-current" />
            MÁS POPULAR
          </span>
        </div>

        {/* Contenido del Producto */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-white mb-1">GS10</h3>
            <p className="text-sm text-zinc-400">8 Pines 4G Profesional</p>
          </div>

          {/* Características */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-2 py-1 rounded bg-[#ff8e5e]/10 border border-[#ff8e5e]/20 text-[#ff8e5e] text-xs">8 Pines</span>
            <span className="px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs">4G</span>
            <span className="px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs">Corte Remoto</span>
          </div>

          {/* Precio */}
          <div className="mt-auto">
            <div className="text-2xl font-bold text-white mb-1">$629.74 <span className="text-sm font-normal text-zinc-500">MXN</span></div>
            <div className="text-xs text-[#ff8e5e] font-medium">¡Ahorra 10% en tu primer pedido!</div>
          </div>
        </div>

        {/* Botones */}
        <div className="p-6 pt-0">
          <button className="w-full bg-[#ff8e5e] text-black px-4 py-2.5 rounded-lg font-medium hover:bg-[#ff6b35] transition-colors">
            Cotizar GS10
          </button>
        </div>
      </div>

      {/* Card 3: Certificaciones */}
      <div className="scroll-reveal-right md:col-span-3 rounded-3xl border border-white/10 bg-[#080808] p-6 flex flex-col mt-8">
        <h3 className="text-lg font-semibold text-white mb-4">Certificaciones</h3>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#ff8e5e]/20 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-[#ff8e5e]" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Certificado IFT</div>
              <div className="text-xs text-zinc-500">Validación oficial</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Shield className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">IP67</div>
              <div className="text-xs text-zinc-500">Resistente agua</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Award className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Garantía 1 Año</div>
              <div className="text-xs text-zinc-500">Soporte total</div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Completo */}
      <div className="scroll-reveal mt-8 mb-8 w-full rounded-3xl border border-white/10 bg-[#080808] p-8 md:p-12 md:col-span-12">
        <h2 className="text-3xl font-semibold text-white tracking-tight mb-8 text-center">Todos Nuestros Modelos</h2>

        <div className="relative">
          <div className="overflow-hidden py-4 md:p-4 md:-m-4" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <div
              className="flex md:gap-6 transition-transform duration-700 ease-out py-4"
              style={{ transform: `translateX(-${(currentIndex * 100) / getVisibleSlides()}%)` }}
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  className="min-w-full md:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333%-16px)] h-[420px] relative perspective-1000 cursor-pointer group px-4 md:px-0"
                  onClick={() => handleCardClick(product.id)}
                >
                  <div className={`w-full h-full relative transition-transform duration-700 transform-style-3d ${flippedId === product.id ? 'rotate-y-180' : ''}`}>
                    {/* Frente de la Card */}
                    <div className="absolute inset-0 bg-[#080808] rounded-2xl p-6 border border-white/10 backface-hidden flex flex-col shadow-xl">
                      <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                        <span className="text-xs text-white">+</span>
                      </div>

                      <div className="aspect-video w-full bg-zinc-800/20 rounded-lg mb-6 flex items-center justify-center shrink-0 overflow-hidden relative group-hover:bg-zinc-800/10 transition-colors">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                          />
                        ) : (
                          <Package className="w-12 h-12 text-zinc-600" />
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">{product.name}</h3>
                      <p className="text-sm text-zinc-400 mb-4">{product.description}</p>

                      <div className="flex gap-2 mb-6 flex-wrap">
                        {product.features.map((feature, idx) => (
                          <span key={idx} className="px-2 py-1 rounded bg-[#ff8e5e]/10 border border-[#ff8e5e]/20 text-[#ff8e5e] text-xs">
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto">
                        <div className="text-xl font-bold text-white">
                          ${product.price.toFixed(2)} <span className="text-sm font-normal text-zinc-500">MXN</span>
                        </div>
                        <div className="text-xs text-[#ff8e5e] mt-1">Click para ver detalles &rarr;</div>
                      </div>
                    </div>

                    {/* Reverso de la Card (Detalles) */}
                    <div className="absolute inset-0 bg-[#080808] rounded-2xl p-6 border border-[#ff8e5e]/30 backface-hidden rotate-y-180 flex flex-col shadow-xl shadow-[#ff8e5e]/10">
                      <div className="border-b border-white/10 pb-4 mb-4">
                        <h3 className="text-xl font-semibold text-white flex justify-between items-center">
                          {product.name}
                          <span className="text-xs font-normal px-2 py-0.5 rounded bg-white/10 text-zinc-300">Specs</span>
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="bg-white/5 rounded p-2">
                          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Batería</div>
                          <div className="text-xs text-white font-medium truncate" title={product.specs.battery}>{product.specs.battery}</div>
                        </div>
                        <div className="bg-white/5 rounded p-2">
                          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Dimensiones</div>
                          <div className="text-xs text-white font-medium truncate" title={product.specs.dimensions}>{product.specs.dimensions}</div>
                        </div>
                        {product.specs.voltage && (
                          <div className="bg-white/5 rounded p-2">
                            <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Voltaje</div>
                            <div className="text-xs text-white font-medium truncate">{product.specs.voltage}</div>
                          </div>
                        )}
                        {product.specs.weight && (
                          <div className="bg-white/5 rounded p-2">
                            <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Peso</div>
                            <div className="text-xs text-white font-medium truncate">{product.specs.weight}</div>
                          </div>
                        )}
                        {product.specs.protection && (
                          <div className="bg-white/5 rounded p-2">
                            <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Protección</div>
                            <div className="text-xs text-white font-medium truncate">{product.specs.protection}</div>
                          </div>
                        )}
                        {product.specs.extra && (
                          <div className="bg-white/5 rounded p-2">
                            <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Extra</div>
                            <div className="text-xs text-white font-medium truncate">{product.specs.extra}</div>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 overflow-y-auto custom-scrollbar">
                        <h4 className="text-xs font-semibold text-[#ff8e5e] mb-2 uppercase tracking-wide">Características</h4>
                        <ul className="space-y-2">
                          {product.detailedFeatures.map((feat, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                              <div className="w-1 h-1 rounded-full bg-[#ff8e5e] mt-1.5 shrink-0" />
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/10 text-center">
                        <span className="text-xs text-zinc-500 flex items-center justify-center gap-1">
                          <ChevronLeft className="w-3 h-3" /> Volver
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flechas de navegación */}
          <button
            onClick={prevSlide}
            className="absolute -left-7 md:left-7 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/70 transition-all duration-300 text-white z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute -right-7 md:right-7 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/70 transition-all duration-300 text-white z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicadores (dots) */}
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 ${index === currentIndex ? 'w-8 bg-[#ff8e5e]' : 'w-2 bg-white/30 hover:bg-white/50'} h-2 rounded-full`}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductCarousel;