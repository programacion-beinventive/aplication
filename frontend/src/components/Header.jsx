import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#091930] to-[#7BA3D1] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">D2D</span>
            </div>
            <span className={`text-xl font-bold transition-colors ${
              isScrolled ? 'text-[#091930]' : 'text-white'
            }`}>
              Door2Door
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className={`transition-colors hover:text-[#7BA3D1] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection('nosotros')}
              className={`transition-colors hover:text-[#7BA3D1] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection('servicios')}
              className={`transition-colors hover:text-[#7BA3D1] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('industrias')}
              className={`transition-colors hover:text-[#7BA3D1] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Industrias
            </button>
            <button
              onClick={() => scrollToSection('blog')}
              className={`transition-colors hover:text-[#7BA3D1] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Blog
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className={`transition-colors hover:text-[#7BA3D1] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              FAQ
            </button>
            <Button
              onClick={() => scrollToSection('cotizador')}
              className="bg-[#7BA3D1] hover:bg-[#6B9BD1] text-white"
            >
              Cotizar Ahora
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t py-4">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('inicio')}
                className="text-left px-4 py-2 text-gray-700 hover:text-[#7BA3D1] hover:bg-gray-50"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection('nosotros')}
                className="text-left px-4 py-2 text-gray-700 hover:text-[#7BA3D1] hover:bg-gray-50"
              >
                Nosotros
              </button>
              <button
                onClick={() => scrollToSection('servicios')}
                className="text-left px-4 py-2 text-gray-700 hover:text-[#7BA3D1] hover:bg-gray-50"
              >
                Servicios
              </button>
              <button
                onClick={() => scrollToSection('industrias')}
                className="text-left px-4 py-2 text-gray-700 hover:text-[#7BA3D1] hover:bg-gray-50"
              >
                Industrias
              </button>
              <button
                onClick={() => scrollToSection('blog')}
                className="text-left px-4 py-2 text-gray-700 hover:text-[#7BA3D1] hover:bg-gray-50"
              >
                Blog
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-left px-4 py-2 text-gray-700 hover:text-[#7BA3D1] hover:bg-gray-50"
              >
                FAQ
              </button>
              <Button
                onClick={() => scrollToSection('cotizador')}
                className="mx-4 bg-[#7BA3D1] hover:bg-[#6B9BD1] text-white"
              >
                Cotizar Ahora
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
