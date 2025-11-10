import React from 'react';
import { ClipboardCheck, Ship, FileText, Truck, CheckCircle } from 'lucide-react';
import { services } from '../mock';

const iconMap = {
  ClipboardCheck,
  Ship,
  FileText,
  Truck
};

const ServicesSection = () => {
  return (
    <section id="servicios" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7BA3D1]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#091930]/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#091930] mb-4">
            Nuestros Servicios
          </h2>
          <div className="w-24 h-1 bg-[#7BA3D1] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Gestionamos todo el proceso de importación de punta a punta. Tú enfocate en tu negocio, nosotros nos encargamos de la logística.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#091930] to-[#7BA3D1] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-white" size={32} />
                </div>
                
                <h3 className="text-xl font-bold text-[#091930] mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle size={16} className="text-[#7BA3D1] mt-1 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Process Flow */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-[#091930] mb-12 text-center">
            Cómo funciona el proceso
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#091930] to-[#7BA3D1] rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <h4 className="text-lg font-bold text-[#091930] mb-2">Cotización</h4>
                <p className="text-sm text-gray-600">
                  Completa el formulario y recibe un presupuesto personalizado
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 bg-gradient-to-r from-[#7BA3D1] to-transparent"></div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#091930] to-[#7BA3D1] rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
                <h4 className="text-lg font-bold text-[#091930] mb-2">Origen</h4>
                <p className="text-sm text-gray-600">
                  Inspeccionamos y coordinamos el embarque desde China
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 bg-gradient-to-r from-[#7BA3D1] to-transparent"></div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#091930] to-[#7BA3D1] rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
                <h4 className="text-lg font-bold text-[#091930] mb-2">Tránsito</h4>
                <p className="text-sm text-gray-600">
                  Tu carga viaja segura con tracking en tiempo real
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 bg-gradient-to-r from-[#7BA3D1] to-transparent"></div>
            </div>

            {/* Step 4 */}
            <div>
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#091930] to-[#7BA3D1] rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-white text-2xl font-bold">4</span>
                </div>
                <h4 className="text-lg font-bold text-[#091930] mb-2">Entrega</h4>
                <p className="text-sm text-gray-600">
                  Liberamos aduanas y entregamos en tu bodega
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-[#091930] via-[#0A1F44] to-[#091930] rounded-2xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1741666989875-8e30ee0fc524)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}></div>
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                ¿Listo para importar sin complicaciones?
              </h3>
              <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                Obtén una cotización personalizada y descubre cómo podemos ayudarte
              </p>
              <button
                onClick={() => {
                  const element = document.getElementById('cotizador');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#7BA3D1] hover:bg-[#6B9BD1] text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:scale-105 shadow-lg"
              >
                Solicitar Cotización Gratuita
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
