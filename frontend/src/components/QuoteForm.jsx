import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { submitQuoteForm } from '../mock';
import { CheckCircle, Loader2, Calculator } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const QuoteForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    monthlyVolume: '',
    currentCostMaritime: '',
    currentCostServices: '',
    currentCostTaxes: '',
    industry: '',
    specificProduct: '',
    additionalInfo: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitQuoteForm(formData);
      
      if (response.success) {
        setIsSuccess(true);
        toast({
          title: "¡Solicitud enviada!",
          description: response.message,
        });
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({
            companyName: '',
            contactName: '',
            email: '',
            phone: '',
            monthlyVolume: '',
            currentCostMaritime: '',
            currentCostServices: '',
            currentCostTaxes: '',
            industry: '',
            specificProduct: '',
            additionalInfo: ''
          });
          setIsSuccess(false);
        }, 3000);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al enviar tu solicitud. Intenta nuevamente.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-green-600" size={48} />
        </div>
        <h3 className="text-3xl font-bold text-[#0A2463] mb-4">
          ¡Solicitud Recibida!
        </h3>
        <p className="text-lg text-gray-600 mb-2">
          Gracias por tu interés en Door2Door
        </p>
        <p className="text-gray-600">
          Nuestro equipo revisará tu información y te contactará dentro de las próximas 24 horas con una cotización personalizada.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
      <div className="flex items-center justify-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-[#0A2463] to-[#FB8B24] rounded-full flex items-center justify-center">
          <Calculator className="text-white" size={32} />
        </div>
      </div>
      
      <h3 className="text-3xl font-bold text-[#0A2463] mb-4 text-center">
        Cotiza tu Importación
      </h3>
      <p className="text-center text-gray-600 mb-8">
        Completa el formulario y recibe una propuesta personalizada para optimizar tus costos de importación
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Company Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-[#0A2463] border-b border-gray-200 pb-2">
            Información de la Empresa
          </h4>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="companyName" className="text-gray-700">
                Nombre de la Empresa *
              </Label>
              <Input
                id="companyName"
                type="text"
                required
                value={formData.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                className="mt-1"
                placeholder="Tu Empresa S.A. de C.V."
              />
            </div>
            
            <div>
              <Label htmlFor="contactName" className="text-gray-700">
                Nombre de Contacto *
              </Label>
              <Input
                id="contactName"
                type="text"
                required
                value={formData.contactName}
                onChange={(e) => handleChange('contactName', e.target.value)}
                className="mt-1"
                placeholder="Juan Pérez"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email" className="text-gray-700">
                Correo Electrónico *
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="mt-1"
                placeholder="contacto@tuempresa.com"
              />
            </div>
            
            <div>
              <Label htmlFor="phone" className="text-gray-700">
                Teléfono *
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="mt-1"
                placeholder="+52 33 1234 5678"
              />
            </div>
          </div>
        </div>

        {/* Import Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-[#0A2463] border-b border-gray-200 pb-2">
            Información de Importación
          </h4>
          
          <div>
            <Label htmlFor="monthlyVolume" className="text-gray-700">
              Volumen de Contenedores Mensuales *
            </Label>
            <Select
              value={formData.monthlyVolume}
              onValueChange={(value) => handleChange('monthlyVolume', value)}
              required
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Selecciona tu volumen" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 contenedor</SelectItem>
                <SelectItem value="2-5">2-5 contenedores</SelectItem>
                <SelectItem value="6-20">6-20 contenedores</SelectItem>
                <SelectItem value="21-50">21-50 contenedores</SelectItem>
                <SelectItem value="50+">50+ contenedores</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="industry" className="text-gray-700">
              Industria *
            </Label>
            <Select
              value={formData.industry}
              onValueChange={(value) => handleChange('industry', value)}
              required
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Selecciona tu industria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Electrónicos</SelectItem>
                <SelectItem value="textil">Textil y Moda</SelectItem>
                <SelectItem value="hardware">Ferretería</SelectItem>
                <SelectItem value="home">Hogar y Decoración</SelectItem>
                <SelectItem value="toys">Juguetes</SelectItem>
                <SelectItem value="auto">Autopartes</SelectItem>
                <SelectItem value="cosmetics">Cosméticos</SelectItem>
                <SelectItem value="lighting">Iluminación</SelectItem>
                <SelectItem value="other">Otra</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="specificProduct" className="text-gray-700">
              Producto Específico (opcional)
            </Label>
            <Input
              id="specificProduct"
              type="text"
              value={formData.specificProduct}
              onChange={(e) => handleChange('specificProduct', e.target.value)}
              className="mt-1"
              placeholder="Ej: Cables USB-C, camisetas de algodón, etc."
            />
          </div>
        </div>

        {/* Current Costs */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-[#0A2463] border-b border-gray-200 pb-2">
            Costos Actuales (USD)
          </h4>
          <p className="text-sm text-gray-600">
            Si conoces tus costos actuales, compártelos para una mejor comparación
          </p>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="currentCostMaritime" className="text-gray-700">
                Flete Marítimo
              </Label>
              <Input
                id="currentCostMaritime"
                type="number"
                value={formData.currentCostMaritime}
                onChange={(e) => handleChange('currentCostMaritime', e.target.value)}
                className="mt-1"
                placeholder="3,500"
              />
            </div>
            
            <div>
              <Label htmlFor="currentCostServices" className="text-gray-700">
                Servicios de Importación
              </Label>
              <Input
                id="currentCostServices"
                type="number"
                value={formData.currentCostServices}
                onChange={(e) => handleChange('currentCostServices', e.target.value)}
                className="mt-1"
                placeholder="1,200"
              />
            </div>
            
            <div>
              <Label htmlFor="currentCostTaxes" className="text-gray-700">
                Impuestos Aplicables
              </Label>
              <Input
                id="currentCostTaxes"
                type="number"
                value={formData.currentCostTaxes}
                onChange={(e) => handleChange('currentCostTaxes', e.target.value)}
                className="mt-1"
                placeholder="2,800"
              />
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div>
          <Label htmlFor="additionalInfo" className="text-gray-700">
            Información Adicional
          </Label>
          <Textarea
            id="additionalInfo"
            value={formData.additionalInfo}
            onChange={(e) => handleChange('additionalInfo', e.target.value)}
            className="mt-1"
            rows={4}
            placeholder="Cuéntanos más sobre tus necesidades de importación, destinos específicos, frecuencia, etc."
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-[#0A2463] to-[#FB8B24] hover:from-[#0d2d7a] hover:to-[#e07a1f] text-white py-6 text-lg font-semibold"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Enviando...
              </>
            ) : (
              'Solicitar Cotización Gratuita'
            )}
          </Button>
          <p className="text-center text-sm text-gray-500 mt-4">
            Al enviar este formulario, aceptas que Door2Door se ponga en contacto contigo
          </p>
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;
