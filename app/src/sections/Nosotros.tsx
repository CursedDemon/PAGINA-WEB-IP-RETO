import { Leaf, Heart, Brain, Recycle, Target, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const valores = [
  {
    icono: Leaf,
    titulo: 'Sostenibilidad',
    descripcion: 'Materiales reciclados y ecológicos. Producción bajo demanda para minimizar residuos.',
    color: 'emerald',
  },
  {
    icono: Brain,
    titulo: 'Enfoque Educativo',
    descripcion: 'Diseños validados pedagógicamente. Adaptaciones para TDAH, dislexia y TEA.',
    color: 'blue',
  },
  {
    icono: Heart,
    titulo: 'Personalización',
    descripcion: 'Cada juego es único. Adaptamos temáticas, dificultad y contenido a tus necesidades.',
    color: 'rose',
  },
  {
    icono: Recycle,
    titulo: 'Economía Circular',
    descripcion: 'Packaging biodegradable, tintas ecológicas y proveedores locales.',
    color: 'teal',
  },
  {
    icono: Target,
    titulo: 'Calidad Garantizada',
    descripcion: 'Prototipado y testing en aulas reales. Control de calidad en cada pieza.',
    color: 'amber',
  },
  {
    icono: Lightbulb,
    titulo: 'Innovación',
    descripcion: 'Clásicos rediseñados con mecánicas modernas. Fusión físico + digital.',
    color: 'purple',
  },
];

const segmentos = [
  {
    titulo: 'Familias',
    descripcion: 'Desconexión digital, momentos de calidad y aprendizaje divertido.',
    icono: '👨‍👩‍👧‍👦',
  },
  {
    titulo: 'Centros Educativos',
    descripcion: 'Materiales para PT, AL, tutorías y aulas TEA.',
    icono: '🏫',
  },
  {
    titulo: 'Empresas',
    descripcion: 'Team-building y regalos corporativos originales.',
    icono: '🏢',
  },
  {
    titulo: 'Tiendas',
    descripcion: 'Productos diferenciados de marcas sostenibles.',
    icono: '🏪',
  },
];

export default function Nosotros() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            Quiénes Somos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yokai-brown mb-6">
            Más que Juegos, <span className="text-gradient">Creamos Experiencias</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Yokai's Game nace de la pasión por los juegos de mesa y el compromiso con la educación 
            y el medio ambiente. Cada pieza que creamos cuenta una historia única.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8">
            <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-yokai-brown mb-3">Nuestra Misión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Democratizar el acceso a juegos educativos de calidad, promoviendo el tiempo 
              familiar, el aprendizaje lúdico y el respeto al medio ambiente mediante productos 
              sostenibles y personalizados.
            </p>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-6">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-yokai-brown mb-3">Nuestra Visión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser referentes en juegos educativos personalizados en el País Vasco, 
              colaborando con centros educativos y familias para crear herramientas 
              de aprendizaje que combinen tradición, innovación y sostenibilidad.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-yokai-brown text-center mb-10">
            Nuestros Valores
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {valores.map((valor, idx) => (
              <Card key={idx} className="group card-hover border-0 shadow-soft">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 bg-${valor.color}-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <valor.icono className={`w-6 h-6 text-${valor.color}-600`} />
                  </div>
                  <h4 className="font-bold text-yokai-brown mb-2">{valor.titulo}</h4>
                  <p className="text-sm text-muted-foreground">{valor.descripcion}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Segmentos */}
        <div className="bg-yokai-brown rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-white text-center mb-10">
            ¿A Quién Nos Dirigimos?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {segmentos.map((segmento, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-colors"
              >
                <div className="text-4xl mb-4">{segmento.icono}</div>
                <h4 className="font-bold text-white mb-2">{segmento.titulo}</h4>
                <p className="text-sm text-white/70">{segmento.descripcion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ODS Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-emerald-50 rounded-full px-6 py-3">
            <Leaf className="w-5 h-5 text-emerald-600" />
            <span className="text-sm text-emerald-800 font-medium">
              Comprometidos con el ODS 12: Producción y Consumo Responsables
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
