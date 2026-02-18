import { useState } from 'react';
import { Check, ShoppingCart, Sparkles, School, Users, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const productos = [
  {
    id: 1,
    nombre: 'Juego Estándar',
    descripcion: 'Juegos prediseñados con temática yokai, listos para jugar. Materiales sostenibles y diseño profesional.',
    precio: '22€',
    rango: '20-25€',
    imagen: '/producto-estandar.jpg',
    icono: Sparkles,
    categoria: 'standard',
    caracteristicas: [
      'Tablero o cartas con materiales eco',
      'Diseño profesional educativo',
      'Instrucciones y packaging ecológico',
      'Ideal para regalo o uso familiar'
    ],
    popular: false,
  },
  {
    id: 2,
    nombre: 'Juego Personalizado',
    descripcion: 'Diseño único adaptado a tu familia, evento o necesidad. Incluye fotos, nombres y temática exclusiva.',
    precio: '42€',
    rango: '35-50€',
    imagen: '/producto-personalizado.jpg',
    icono: Gift,
    categoria: 'personalizado',
    caracteristicas: [
      'Temática totalmente adaptada',
      'Fotos, nombres y logotipos',
      'Ajustes pedagógicos (TDAH, TEA)',
      'Packaging especial de regalo'
    ],
    popular: true,
  },
  {
    id: 3,
    nombre: 'Pack Escolar',
    descripcion: 'Kit completo para centros educativos. 3-5 juegos + material complementario + guía pedagógica.',
    precio: '125€',
    rango: '100-150€',
    imagen: '/pack-escolar.jpg',
    icono: School,
    categoria: 'escolar',
    caracteristicas: [
      '3-5 juegos físicos diferentes',
      'Material imprimible adicional',
      'Guía pedagógica extendida',
      'Adaptaciones específicas por aula'
    ],
    popular: false,
  },
  {
    id: 4,
    nombre: 'Taller Educativo',
    descripcion: 'Sesión presencial de 90 minutos donde los participantes diseñan y aprenden jugando.',
    precio: '115€',
    rango: '80-150€',
    imagen: '/taller-educativo.jpg',
    icono: Users,
    categoria: 'taller',
    caracteristicas: [
      'Duración: 90 minutos',
      'Hasta 25 participantes',
      'Materiales incluidos',
      'Dinámicas de atención y memoria'
    ],
    popular: false,
  },
];

const packsEscolares = [
  {
    nombre: 'Pack Pequeño',
    juegos: 3,
    precio: '60€',
    ahorro: '17%',
    descripcion: 'Ideal para tutorías y grupos pequeños',
  },
  {
    nombre: 'Pack Medio',
    juegos: 5,
    precio: '90€',
    ahorro: '25%',
    descripcion: 'Perfecto para aulas de apoyo',
  },
  {
    nombre: 'Pack Clase Completa',
    juegos: 10,
    precio: '150€',
    ahorro: '37%',
    descripcion: 'Para trabajar con toda la clase',
  },
];

export default function Productos() {
  const [selectedProduct, setSelectedProduct] = useState<typeof productos[0] | null>(null);

  return (
    <section id="productos" className="py-20 md:py-28 bg-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            Nuestros Productos
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yokai-brown mb-4">
            Juegos para Cada <span className="text-gradient">Necesidad</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Desde juegos estándar hasta experiencias totalmente personalizadas. 
            Todos con materiales sostenibles y enfoque educativo.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {productos.map((producto) => (
            <Card
              key={producto.id}
              className={`group cursor-pointer card-hover overflow-hidden ${
                producto.popular ? 'ring-2 ring-amber-500 ring-offset-2' : ''
              }`}
              onClick={() => setSelectedProduct(producto)}
            >
              {producto.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500 to-amber-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                  MÁS POPULAR
                </div>
              )}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <div className="w-10 h-10 bg-white/90 rounded-lg flex items-center justify-center">
                    <producto.icono className="w-5 h-5 text-amber-600" />
                  </div>
                </div>
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg text-yokai-brown">{producto.nombre}</h3>
                  <span className="text-xl font-bold text-amber-600">{producto.precio}</span>
                </div>
                <p className="text-xs text-muted-foreground">Rango: {producto.rango}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {producto.descripcion}
                </p>
                <ul className="space-y-1 mb-4">
                  {producto.caracteristicas.slice(0, 2).map((caracteristica, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Check className="w-3 h-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-1">{caracteristica}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-amber-200 hover:bg-amber-50 text-amber-700"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Ver Detalles
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Packs Escolares */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <Badge className="mb-3 bg-emerald-200 text-emerald-800">Descuentos Especiales</Badge>
            <h3 className="text-2xl md:text-3xl font-bold text-yokai-brown">
              Packs para Centros Educativos
            </h3>
            <p className="text-muted-foreground mt-2">
              Ahorra hasta un 37% comprando packs para tu centro
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {packsEscolares.map((pack, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 shadow-soft hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <School className="w-6 h-6 text-emerald-600" />
                </div>
                <h4 className="font-bold text-lg text-yokai-brown mb-1">{pack.nombre}</h4>
                <div className="text-3xl font-bold text-emerald-600 mb-2">{pack.precio}</div>
                <div className="inline-block bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded mb-3">
                  Ahorra {pack.ahorro}
                </div>
                <p className="text-sm text-muted-foreground mb-4">{pack.descripcion}</p>
                <div className="text-sm font-medium text-yokai-brown">
                  {pack.juegos} juegos incluidos
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Detail Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-yokai-brown flex items-center gap-3">
                  <selectedProduct.icono className="w-6 h-6 text-amber-600" />
                  {selectedProduct.nombre}
                </DialogTitle>
                <DialogDescription className="text-lg">
                  Desde <span className="font-bold text-amber-600 text-xl">{selectedProduct.precio}</span>
                  <span className="text-sm text-muted-foreground ml-2">(Rango: {selectedProduct.rango})</span>
                </DialogDescription>
              </DialogHeader>
              
              <div className="mt-4">
                <img
                  src={selectedProduct.imagen}
                  alt={selectedProduct.nombre}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                
                <p className="text-muted-foreground mb-6">{selectedProduct.descripcion}</p>
                
                <h4 className="font-bold text-yokai-brown mb-3">Características incluidas:</h4>
                <ul className="space-y-2 mb-6">
                  {selectedProduct.caracteristicas.map((caracteristica, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-600" />
                      </div>
                      <span className="text-sm">{caracteristica}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3">
                  <Button className="flex-1 bg-gradient-to-r from-amber-600 to-amber-700 text-white">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Solicitar Presupuesto
                  </Button>
                  <Button variant="outline" className="flex-1 border-amber-200">
                    Más Información
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
