import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0A2463] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FB8B24] to-[#e07a1f] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D2D</span>
              </div>
              <span className="text-xl font-bold">Door2Door</span>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Conectando Asia con México. Logística internacional integral con más de 20 años de experiencia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-[#FB8B24] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#FB8B24] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#FB8B24] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#FB8B24] transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('nosotros')}
                  className="text-gray-300 hover:text-[#FB8B24] transition-colors text-sm"
                >
                  Quiénes Somos
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('servicios')}
                  className="text-gray-300 hover:text-[#FB8B24] transition-colors text-sm"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('industrias')}
                  className="text-gray-300 hover:text-[#FB8B24] transition-colors text-sm"
                >
                  Industrias
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('blog')}
                  className="text-gray-300 hover:text-[#FB8B24] transition-colors text-sm"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="text-gray-300 hover:text-[#FB8B24] transition-colors text-sm"
                >
                  Preguntas Frecuentes
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Control de Calidad</li>
              <li>Gestión de Embarque</li>
              <li>Despacho Aduanal</li>
              <li>Transporte Terrestre</li>
              <li>Inspección de Fábricas</li>
              <li>Consolidación de Carga</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#FB8B24] mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-300">
                  Av. Patria 888, Guadalajara, Jalisco, México
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-[#FB8B24] flex-shrink-0" />
                <span className="text-sm text-gray-300">+52 33 1234 5678</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#FB8B24] flex-shrink-0" />
                <span className="text-sm text-gray-300">contacto@door2door.mx</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2024 Door2Door. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-[#FB8B24] transition-colors">
                Privacidad
              </a>
              <a href="#" className="hover:text-[#FB8B24] transition-colors">
                Términos
              </a>
              <a href="#" className="hover:text-[#FB8B24] transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
