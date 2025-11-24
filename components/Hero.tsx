import React from 'react';
import { ArrowDownCircle, PhoneCall } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative bg-boca-blue overflow-hidden min-h-[85vh] flex flex-col justify-center">
      {/* Geometric Background Elements */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-blue-900 transform skew-x-[-12deg] translate-x-1/4 z-0"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-boca-blue to-transparent z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full py-12 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content - Typography Heavy */}
          <div className="text-center lg:text-left space-y-6 order-2 lg:order-1">
            <div className="inline-block px-4 py-1 bg-boca-yellow text-boca-blue font-black uppercase tracking-widest text-xs sm:text-sm rounded-sm transform -skew-x-12">
              Valencia • CP 46022
            </div>

            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter">
              NEUMÁTICOS
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-boca-yellow to-yellow-300">
                TORRES
              </span>
            </h1>

            <p className="text-xl text-blue-100 max-w-lg mx-auto lg:mx-0 font-light border-l-4 border-boca-yellow pl-4">
              Especialistas en mantener tu coche seguro y en movimiento. Calidad, rapidez y el mejor precio en Valencia.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button
                onClick={onCtaClick}
                className="group relative px-8 py-4 bg-boca-yellow text-boca-blue font-black text-lg uppercase tracking-wider overflow-hidden rounded-sm shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] transition-all hover:translate-y-[2px] hover:shadow-none"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Contactar Ahora <PhoneCall size={20} />
                </span>
              </button>

              <button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-8 py-4 border-2 border-white text-white font-bold text-lg uppercase tracking-wider hover:bg-white hover:text-boca-blue transition-colors rounded-sm"
              >
                Ver Servicios
              </button>
            </div>
          </div>

          {/* Right Content - Dynamic Image */}
          <div className="relative order-1 lg:order-2 group perspective-1000 block">
            {/* 
                IMPORTANTE: Guarda tu imagen como 'neumaticos-torres-hero.jpg' en la carpeta pública.
                El onError es solo un respaldo por si la imagen aún no está guardada.
             */}
            <div className="relative z-10 rounded-lg overflow-hidden border-[6px] border-boca-yellow shadow-2xl transition-transform duration-500 hover:scale-[1.01] bg-gray-800">
              <img
                src="/NEUMATICOS-TORRES.png"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  // Fallback visual para que no se rompa el diseño si falta el archivo
                  target.src = "https://images.unsplash.com/photo-1578844251758-2f71da645217?q=80&w=1000&auto=format&fit=crop";
                }}
                alt="Taller Neumáticos Torres - Elevador y coche azul"
                className="w-full h-auto max-h-[600px] object-cover object-center filter contrast-110 saturate-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-boca-blue/50 via-transparent to-transparent opacity-30"></div>
            </div>

            {/* Decorative Elements behind image */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-[3px] border-white/20 rounded-lg z-0 hidden sm:block"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-boca-yellow animate-bounce hidden sm:block">
        <ArrowDownCircle size={32} />
      </div>
    </div>
  );
};

export default Hero;