import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Play } from 'lucide-react';

const HeroSection = () => {
  const [offsetY, setOffsetY] = useState(0);

  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToQuote = () => {
    const element = document.getElementById('cotizador');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative h-screen overflow-hidden">
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1746436576889-e5e2af851ba4)',
          transform: `translateY(${offsetY * 0.5}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#091930]/95 via-[#091930]/85 to-[#091930]/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-3xl">
          <div className="inline-block mb-6">
            <span className="bg-[#7BA3D1]/20 text-[#7BA3D1] px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border border-[#7BA3D1]/30">
              Más de 20 años de experiencia
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Importa desde Asia
            <span className="block text-[#7BA3D1]">sin complicaciones</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            Gestionamos tu carga de punta a punta: desde la fábrica en China hasta tu bodega en México. Con presencia directa en ambos países.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={scrollToQuote}
              size="lg"
              className="bg-[#7BA3D1] hover:bg-[#6B9BD1] text-white text-lg px-8 py-6 group"
            >
              Cotiza tu importación
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#091930] text-lg px-8 py-6 backdrop-blur-sm"
              onClick={() => {
                const element = document.getElementById('nosotros');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Conocer más
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#7BA3D1] mb-2">20+</div>
              <div className="text-sm text-gray-300">Años de experiencia</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#7BA3D1] mb-2">5,000+</div>
              <div className="text-sm text-gray-300">Cargas entregadas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#7BA3D1] mb-2">98%</div>
              <div className="text-sm text-gray-300">Satisfacción</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
