import React from 'react';
import { MapPin, Phone, Mail, Users } from 'lucide-react';
import { teamLocations } from '../mock';

const TeamSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Presencia Binacional
          </h2>
          <div className="w-24 h-1 bg-[#FB8B24] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Con oficinas propias en China y México, garantizamos control directo en cada etapa de tu importación.
          </p>
        </div>

        {/* Team Image */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c"
              alt="Equipo Door2Door"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/80 to-transparent flex items-end">
              <div className="p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">Nuestro Equipo</h3>
                <p className="text-lg">
                  Más de 25 profesionales dedicados a tu éxito
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamLocations.map((location) => (
            <div
              key={location.id}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#0A2463] to-[#FB8B24] rounded-full flex items-center justify-center mb-6">
                <MapPin className="text-white" size={32} />
              </div>
              
              <h3 className="text-2xl font-bold text-[#0A2463] mb-2">
                {location.location}
              </h3>
              
              <div className="inline-block bg-[#FB8B24]/10 text-[#FB8B24] px-3 py-1 rounded-full text-sm font-medium mb-6">
                {location.type}
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-[#FB8B24] mt-1 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{location.address}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-[#FB8B24] flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{location.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-[#FB8B24] flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{location.email}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 text-[#0A2463]">
                <Users size={20} />
                <span className="font-semibold">{location.staff} profesionales</span>
              </div>
            </div>
          ))}
        </div>

        {/* Value Proposition */}
        <div className="mt-16 bg-gradient-to-r from-[#0A2463] to-[#0d2d7a] rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                La ventaja de tener presencia directa
              </h3>
              <p className="text-lg text-gray-200 leading-relaxed">
                No dependemos de intermediarios. Nuestro equipo en China visita fábricas, verifica calidad y coordina embarques. Mientras que nuestro equipo en México gestiona aduanas y entrega final.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <div className="text-4xl font-bold text-[#FB8B24] mb-2">8</div>
                <div className="text-sm">Profesionales en China</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <div className="text-4xl font-bold text-[#FB8B24] mb-2">17</div>
                <div className="text-sm">Profesionales en México</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl col-span-2">
                <div className="text-4xl font-bold text-[#FB8B24] mb-2">24/7</div>
                <div className="text-sm">Cobertura y atención continua</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
