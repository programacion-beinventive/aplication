import React from 'react';
import { Cpu, Shirt, Wrench, Home, Gamepad2, Car, Sparkles, Lightbulb } from 'lucide-react';
import { industries } from '../mock';

const iconMap = {
  Cpu,
  Shirt,
  Wrench,
  Home,
  Gamepad2,
  Car,
  Sparkles,
  Lightbulb
};

const IndustriesSection = () => {
  const images = [
    'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBwcm9kdWN0c3xlbnwwfHx8fDE3NjI4MDY0Mjd8MA&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1569062980724-23e1063d8790?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHx3YXJlaG91c2UlMjBwcm9kdWN0c3xlbnwwfHx8fDE3NjI4MDY0Mjd8MA&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1717386255893-59c0846cdef0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxtYW51ZmFjdHVyaW5nJTIwZGlzdHJpYnV0aW9ufGVufDB8fHx8MTc2MjgwNjQzMnww&ixlib=rb-4.1.0&q=85'
  ];

  return (
    <section id="industrias" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Industrias que Atendemos
          </h2>
          <div className="w-24 h-1 bg-[#FB8B24] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experiencia comprobada en múltiples sectores. Tu industria es nuestra especialidad.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {industries.map((industry, index) => {
            const Icon = iconMap[industry.icon];
            return (
              <div
                key={industry.id}
                className="group bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 cursor-pointer"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#0A2463] to-[#FB8B24] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-lg font-bold text-[#0A2463] mb-2 group-hover:text-[#FB8B24] transition-colors">
                  {industry.name}
                </h3>
                <p className="text-sm text-gray-600">{industry.description}</p>
              </div>
            );
          })}
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer h-64"
            >
              <img
                src={image}
                alt={`Industria ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Success Stories Highlight */}
        <div className="bg-gradient-to-br from-[#0A2463] to-[#0d2d7a] rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Casos de éxito en todas las industrias
              </h3>
              <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                Desde pequeñas empresas hasta corporativos, hemos ayudado a cientos de negocios a importar con éxito. No importa tu industria, tenemos la experiencia para hacerlo bien.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#FB8B24] rounded-full"></div>
                  <span>Electrónicos: 1,200+ contenedores</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#FB8B24] rounded-full"></div>
                  <span>Textil: 800+ contenedores</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#FB8B24] rounded-full"></div>
                  <span>Ferretería: 600+ contenedores</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#FB8B24] rounded-full"></div>
                  <span>Hogar: 500+ contenedores</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-[#FB8B24] mb-2">8</div>
                <div className="text-sm">Industrias principales</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-[#FB8B24] mb-2">50+</div>
                <div className="text-sm">Tipos de productos</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center col-span-2">
                <div className="text-4xl font-bold text-[#FB8B24] mb-2">100%</div>
                <div className="text-sm">Adaptación a tus necesidades</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
