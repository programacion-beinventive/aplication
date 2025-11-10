import React from 'react';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { blogPosts } from '../mock';
import { Button } from './ui/button';

const BlogSection = () => {
  const resources = [
    {
      title: 'Calculadora de Aranceles',
      description: 'Calcula los impuestos de importación para tu producto',
      icon: '📊'
    },
    {
      title: 'Guía del Importador',
      description: 'PDF descargable con todo lo que necesitas saber',
      icon: '📖'
    },
    {
      title: 'Plantilla de Costeo',
      description: 'Excel para calcular el costo total de tu importación',
      icon: '📋'
    },
    {
      title: 'Checklist de Documentos',
      description: 'Lista completa de documentación requerida',
      icon: '✅'
    }
  ];

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Blog Section */}
        <div className="mb-20">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#091930] to-[#7BA3D1] rounded-full flex items-center justify-center">
                <BookOpen className="text-white" size={32} />
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#091930] mb-4">
              Blog y Guías
            </h2>
            <div className="w-24 h-1 bg-[#7BA3D1] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Aprende sobre importaciones, logística internacional y comercio exterior con nuestros artículos especializados.
            </p>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer"
              >
                <div className="h-48 bg-gradient-to-br from-[#091930] to-[#7BA3D1] relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <img
                      src="https://images.unsplash.com/photo-1634638022229-5a52221886dc"
                      alt="Blog post"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-[#091930] px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#091930] mb-3 group-hover:text-[#7BA3D1] transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center text-[#7BA3D1] font-semibold group-hover:translate-x-2 transition-transform">
                    Leer más
                    <ArrowRight size={18} className="ml-2" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              variant="outline"
              className="border-2 border-[#091930] text-[#091930] hover:bg-[#091930] hover:text-white"
            >
              Ver todos los artículos
            </Button>
          </div>
        </div>

        {/* Resources Section */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-[#091930] mb-4">
              Herramientas y Recursos Gratuitos
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Descarga plantillas, calculadoras y guías para facilitar tu proceso de importación.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
              >
                <div className="text-5xl mb-4">{resource.icon}</div>
                <h4 className="text-lg font-bold text-[#091930] mb-2 group-hover:text-[#7BA3D1] transition-colors">
                  {resource.title}
                </h4>
                <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
                <div className="flex items-center text-[#7BA3D1] text-sm font-semibold group-hover:translate-x-2 transition-transform">
                  Descargar
                  <ArrowRight size={16} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
