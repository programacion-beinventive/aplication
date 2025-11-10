import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { faqs } from '../mock';
import { HelpCircle } from 'lucide-react';

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#091930] to-[#7BA3D1] rounded-full flex items-center justify-center">
              <HelpCircle className="text-white" size={32} />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#091930] mb-4">
            Preguntas Frecuentes
          </h2>
          <div className="w-24 h-1 bg-[#7BA3D1] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Resolvemos las dudas más comunes sobre importaciones, costos, tiempos y nuestro proceso.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={`item-${faq.id}`}
                className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <AccordionTrigger className="px-6 py-5 text-left hover:no-underline group">
                  <span className="text-lg font-semibold text-[#091930] group-hover:text-[#7BA3D1] transition-colors">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Additional Help Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-[#091930] to-[#0A1F44] rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              ¿No encontraste tu respuesta?
            </h3>
            <p className="text-lg text-gray-200 mb-6">
              Nuestro equipo está listo para ayudarte con cualquier duda específica sobre tu importación.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#7BA3D1] hover:bg-[#6B9BD1] text-white px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105">
                Contactar por WhatsApp
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('cotizador');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-[#091930] hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
              >
                Solicitar Cotización
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
