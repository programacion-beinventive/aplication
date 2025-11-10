import React from 'react';
import { CheckCircle, Globe, Users, Award } from 'lucide-react';
import { timeline } from '../mock';

const AboutSection = () => {
  const values = [
    {
      icon: CheckCircle,
      title: 'Transparencia',
      description: 'Visibilidad total en cada etapa del proceso'
    },
    {
      icon: Globe,
      title: 'Presencia Global',
      description: 'Oficinas propias en China y México'
    },
    {
      icon: Users,
      title: 'Equipo Experto',
      description: 'Profesionales con décadas de experiencia'
    },
    {
      icon: Award,
      title: 'Compromiso',
      description: 'Tu éxito es nuestro éxito'
    }
  ];

  return (
    <section id="nosotros" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Quiénes Somos
          </h2>
          <div className="w-24 h-1 bg-[#FB8B24] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos tu socio estratégico en logística internacional. Conectamos proveedores en Asia con empresas en México, gestionando cada detalle del proceso.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src="https://images.unsplash.com/photo-1568992687947-868a62a9f521"
              alt="Equipo Door2Door"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-[#0A2463] mb-6">
              Nuestra Historia
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Fundada en 2003, Door2Door nació con una visión clara: simplificar las importaciones desde Asia hacia México. Lo que comenzó como un pequeño equipo de apasionados por la logística, hoy es una empresa consolidada con presencia directa en dos continentes.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              A diferencia de otras agencias, nosotros no dependemos de intermediarios. Tenemos oficinas propias en China, lo que nos permite estar presentes desde el momento en que tu producto sale de la fábrica hasta que llega a tu bodega en México.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Con más de 5,000 cargas entregadas y 300 clientes activos, hemos construido una reputación basada en confianza, transparencia y resultados.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#0A2463] to-[#FB8B24] rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-white" size={28} />
                </div>
                <h4 className="text-xl font-bold text-[#0A2463] mb-2">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-[#0A2463] mb-12 text-center">
            Nuestra Trayectoria
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#0A2463] to-[#FB8B24] transform md:-translate-x-1/2"></div>
            
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative mb-12 last:mb-0 ${
                  index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                }`}
              >
                <div className="flex items-center md:justify-center mb-4">
                  <div className="absolute left-8 md:left-1/2 w-6 h-6 bg-[#FB8B24] rounded-full border-4 border-white shadow-lg transform md:-translate-x-1/2 z-10"></div>
                </div>
                <div className="ml-20 md:ml-0">
                  <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <span className="text-2xl font-bold text-[#FB8B24] block mb-2">
                      {item.year}
                    </span>
                    <h4 className="text-xl font-bold text-[#0A2463] mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
