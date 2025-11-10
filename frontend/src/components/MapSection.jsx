import React from 'react';
import { Anchor, MapPin, TrendingUp } from 'lucide-react';

const MapSection = () => {
  const routes = [
    {
      origin: 'Shenzhen, China',
      destinations: ['Manzanillo', 'Lázaro Cárdenas', 'Veracruz'],
      transitTime: '25-30 días',
      frequency: 'Semanal'
    },
    {
      origin: 'Shanghai, China',
      destinations: ['Manzanillo', 'Lázaro Cárdenas'],
      transitTime: '28-32 días',
      frequency: 'Quincenal'
    },
    {
      origin: 'Ningbo, China',
      destinations: ['Manzanillo', 'Veracruz'],
      transitTime: '27-31 días',
      frequency: 'Semanal'
    }
  ];

  const mexicanPorts = [
    {
      name: 'Manzanillo',
      region: 'Pacífico',
      coverage: 'Occidente y Bajío',
      icon: '🌊'
    },
    {
      name: 'Lázaro Cárdenas',
      region: 'Pacífico',
      coverage: 'Centro y Occidente',
      icon: '🌊'
    },
    {
      name: 'Veracruz',
      region: 'Golfo de México',
      coverage: 'Centro y Sureste',
      icon: '🌊'
    },
    {
      name: 'Altamira',
      region: 'Golfo de México',
      coverage: 'Noreste',
      icon: '🌊'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#091930] mb-4">
            Cobertura y Rutas
          </h2>
          <div className="w-24 h-1 bg-[#7BA3D1] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conectamos los principales puertos de China con toda la república mexicana
          </p>
        </div>

        {/* Map Visualization */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-[#091930] to-[#0A1F44] rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0 opacity-10">
              <img
                src="https://images.unsplash.com/photo-1759216373582-a24c4a65b031?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxtYW51ZmFjdHVyaW5nJTIwZGlzdHJpYnV0aW9ufGVufDB8fHx8MTc2MjgwNjQzMnww&ixlib=rb-4.1.0&q=85"
                alt="Port operations"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="relative z-10">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-6">De Asia a México</h3>
                  <p className="text-lg text-gray-200 mb-6">
                    Operamos rutas directas y consolidadas desde los principales puertos de Asia hacia México, con salidas semanales y quincenales.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-[#7BA3D1] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <Anchor size={16} />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Puertos de Origen</h4>
                        <p className="text-sm text-gray-200">Shenzhen, Shanghai, Ningbo, Guangzhou, Qingdao</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-[#7BA3D1] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Puertos de Destino</h4>
                        <p className="text-sm text-gray-200">Manzanillo, Lázaro Cárdenas, Veracruz, Altamira</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-[#7BA3D1] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <TrendingUp size={16} />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Distribución Nacional</h4>
                        <p className="text-sm text-gray-200">Entregamos en todo México con nuestra red de transporte terrestre</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h4 className="text-xl font-bold mb-4">Rutas Principales</h4>
                  <div className="space-y-4">
                    {routes.map((route, index) => (
                      <div key={index} className="bg-white/10 rounded-lg p-4">
                        <div className="font-semibold mb-2">{route.origin}</div>
                        <div className="text-sm space-y-1">
                          <div>Destinos: {route.destinations.join(', ')}</div>
                          <div>Tiempo: {route.transitTime}</div>
                          <div>Frecuencia: {route.frequency}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mexican Ports */}
        <div>
          <h3 className="text-3xl font-bold text-[#091930] mb-8 text-center">
            Puertos de Entrada en México
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mexicanPorts.map((port, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-200"
              >
                <div className="text-5xl mb-4">{port.icon}</div>
                <h4 className="text-xl font-bold text-[#091930] mb-2">{port.name}</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <div>
                    <span className="font-semibold">Región:</span> {port.region}
                  </div>
                  <div>
                    <span className="font-semibold">Cobertura:</span> {port.coverage}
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

export default MapSection;
