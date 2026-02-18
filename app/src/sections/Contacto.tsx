import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, MessageCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const contactInfo = [
  {
    icono: Mail,
    titulo: 'Email',
    valor: 'hola@yokaisgame.com',
    descripcion: 'Respondemos en 24-48h',
  },
  {
    icono: Phone,
    titulo: 'Teléfono',
    valor: '+34 600 000 000',
    descripcion: 'L-V de 9:00 a 18:00',
  },
  {
    icono: MapPin,
    titulo: 'Ubicación',
    valor: 'Eibar, Gipuzkoa',
    descripcion: 'Envíos a toda España',
  },
];

const redesSociales = [
  { nombre: 'Instagram', icono: Instagram, url: 'https://instagram.com/yokaisgame', color: 'bg-pink-500' },
  { nombre: 'TikTok', icono: MessageCircle, url: 'https://tiktok.com/@yokaisgame', color: 'bg-black' },
];

const tiposConsulta = [
  { value: 'personalizado', label: 'Juego Personalizado' },
  { value: 'escolar', label: 'Pack Escolar' },
  { value: 'taller', label: 'Taller Educativo' },
  { value: 'empresa', label: 'Team Building / Empresa' },
  { value: 'tienda', label: 'Venta Mayorista' },
  { value: 'otros', label: 'Otras Consultas' },
];

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipo: '',
    mensaje: '',
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulación de envío
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({ nombre: '', email: '', telefono: '', tipo: '', mensaje: '' });
  };

  return (
    <section id="contacto" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            Contacto
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yokai-brown mb-4">
            ¿Empezamos tu <span className="text-gradient">Proyecto</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cuéntanos tu idea y te enviaremos un presupuesto personalizado sin compromiso. 
            ¡Estamos deseando crear algo único contigo!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, idx) => (
              <Card key={idx} className="card-hover border-0 shadow-soft">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icono className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-yokai-brown text-sm">{info.titulo}</h4>
                    <p className="text-amber-700 font-medium">{info.valor}</p>
                    <p className="text-xs text-muted-foreground">{info.descripcion}</p>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Redes Sociales */}
            <div className="bg-gradient-to-br from-yokai-brown to-amber-900 rounded-2xl p-6 text-white">
              <h4 className="font-bold mb-4">Síguenos en Redes</h4>
              <div className="flex gap-3">
                {redesSociales.map((red, idx) => (
                  <a
                    key={idx}
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 ${red.color} rounded-lg flex items-center justify-center hover:scale-110 transition-transform`}
                  >
                    <red.icono className="w-5 h-5" />
                  </a>
                ))}
              </div>
              <p className="text-sm text-white/70 mt-4">
                Síguenos para ver el proceso creativo, consejos educativos y sorteos.
              </p>
            </div>

            {/* Horario */}
            <div className="bg-emerald-50 rounded-2xl p-6">
              <h4 className="font-bold text-emerald-800 mb-3">Horario de Atención</h4>
              <ul className="space-y-2 text-sm text-emerald-700">
                <li className="flex justify-between">
                  <span>Lunes - Viernes</span>
                  <span className="font-medium">9:00 - 18:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sábado</span>
                  <span className="font-medium">10:00 - 14:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Domingo</span>
                  <span className="font-medium">Cerrado</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-soft">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-yokai-brown mb-6">
                  Solicita tu Presupuesto
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombre completo *</Label>
                      <Input
                        id="nombre"
                        placeholder="Tu nombre"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        required
                        className="border-gray-200 focus:border-amber-500 focus:ring-amber-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="tu@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="border-gray-200 focus:border-amber-500 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Teléfono</Label>
                      <Input
                        id="telefono"
                        type="tel"
                        placeholder="+34 600 000 000"
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        className="border-gray-200 focus:border-amber-500 focus:ring-amber-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tipo">Tipo de consulta *</Label>
                      <Select
                        value={formData.tipo}
                        onValueChange={(value) => setFormData({ ...formData, tipo: value })}
                      >
                        <SelectTrigger className="border-gray-200 focus:border-amber-500 focus:ring-amber-500">
                          <SelectValue placeholder="Selecciona una opción" />
                        </SelectTrigger>
                        <SelectContent>
                          {tiposConsulta.map((tipo) => (
                            <SelectItem key={tipo.value} value={tipo.value}>
                              {tipo.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensaje">Cuéntanos tu idea *</Label>
                    <Textarea
                      id="mensaje"
                      placeholder="¿Qué tipo de juego te gustaría? ¿Para quién es? ¿Tienes alguna temática en mente?"
                      value={formData.mensaje}
                      onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                      required
                      rows={5}
                      className="border-gray-200 focus:border-amber-500 focus:ring-amber-500 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white py-6"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Enviando...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        Enviar Solicitud
                      </span>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Al enviar este formulario aceptas nuestra política de privacidad. 
                    Te responderemos en un plazo de 24-48 horas.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="text-center">
          <DialogHeader>
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <DialogTitle className="text-2xl font-bold text-yokai-brown">
              ¡Mensaje Enviado!
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Gracias por contactar con Yokai's Game. Hemos recibido tu solicitud y 
              te responderemos en un plazo de 24-48 horas con tu presupuesto personalizado.
            </DialogDescription>
          </DialogHeader>
          <Button
            onClick={() => setShowSuccess(false)}
            className="bg-amber-600 hover:bg-amber-700 text-white mt-4"
          >
            Entendido
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
