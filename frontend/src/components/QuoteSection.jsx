import React from 'react';
import QuoteForm from './QuoteForm';
import { Shield, Clock, ThumbsUp, TrendingDown } from 'lucide-react';

const QuoteSection = () => {
  const benefits = [
    {
      icon: TrendingDown,
      title: 'Reduce Costos',
      description: 'Hasta 30% de ahorro en tu logística internacional'
    },
    {
      icon: Clock,
      title: 'Ahorra Tiempo',
      description: 'Nosotros gestionamos todo el proceso por ti'
    },
    {
      icon: Shield,
      title: 'Sin Riesgos',
      description: 'Control de calidad y seguro incluido en cada embarque'
    },
    {
      icon: ThumbsUp,
      title: 'Transparencia',
      description: 'Conoce el costo total desde el inicio, sin sorpresas'
    }
  ];

  return (
    <section id="cotizador" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#0A2463]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FB8B24]/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Optimiza tus Costos de Importación
          </h2>
          <div className="w-24 h-1 bg-[#FB8B24] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Recibe una cotización personalizada y descubre cuánto puedes ahorrar con Door2Door
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all text-center"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#0A2463] to-[#FB8B24] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-lg font-bold text-[#0A2463] mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Form */}
        <div className="max-w-5xl mx-auto">
          <QuoteForm />
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">Confían en nosotros:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-gray-400">300+ Empresas</div>
            <div className="text-2xl font-bold text-gray-400">5,000+ Cargas</div>
            <div className="text-2xl font-bold text-gray-400">20+ Años</div>
            <div className="text-2xl font-bold text-gray-400">98% Satisfacción</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
