import { Calendar, Clock, Users, BookOpen, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const talleres = [
  {
    titulo: 'Diseña tu Yokai',
    edad: '6-10 años',
    duracion: '90 min',
    maxParticipantes: 20,
    descripcion: 'Los niños crean su propio personaje yokai y aprenden las bases del diseño de juegos.',
    objetivos: [
      'Fomentar la creatividad',
      'Introducir mecánicas básicas',
      'Trabajar en equipo',
    ],
    precio: '80€',
  },
  {
    titulo: 'Gamificación Educativa',
    edad: 'Educadores',
    duracion: '2 horas',
    maxParticipantes: 25,
    descripcion: 'Formación para docentes sobre cómo integrar juegos en el aula de manera efectiva.',
    objetivos: [
      'Técnicas de gamificación',
      'Adaptaciones para NEAE',
      'Evaluación mediante juegos',
    ],
    precio: '150€',
  },
  {
    titulo: 'Team Building Corporativo',
    edad: 'Adultos',
    duracion: '2-3 horas',
    maxParticipantes: 30,
    descripcion: 'Dinámicas de juego para mejorar la comunicación y cohesión de equipos.',
    objetivos: [
      'Mejorar comunicación',
      'Resolver conflictos',
      'Potenciar liderazgo',
    ],
    precio: '150€',
  },
];

const proximasFechas = [
  { fecha: '15 Feb 2025', taller: 'Diseña tu Yokai', lugar: 'Ludoteca Eibar', plazas: 8 },
  { fecha: '22 Feb 2025', taller: 'Gamificación Educativa', lugar: 'Online', plazas: 15 },
  { fecha: '1 Mar 2025', taller: 'Team Building', lugar: 'A determinar', plazas: 20 },
];

export default function Talleres() {
  return (
    <section id="talleres" className="py-20 md:py-28 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-amber-200 text-amber-800 hover:bg-amber-200">
            Experiencias Presenciales
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yokai-brown mb-4">
            Talleres <span className="text-gradient">Yokai's Game</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Aprende jugando en nuestras sesiones presenciales. Diseño de juegos, 
            gamificación educativa y team building para empresas.
          </p>
        </div>

        {/* Talleres Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {talleres.map((taller, idx) => (
            <Card key={idx} className="card-hover overflow-hidden border-0 shadow-soft">
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-4">
                <Badge className="bg-white/20 text-white border-0">
                  {taller.edad}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-yokai-brown mb-3">{taller.titulo}</h3>
                <p className="text-sm text-muted-foreground mb-4">{taller.descripcion}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground bg-gray-100 px-2 py-1 rounded">
                    <Clock className="w-3 h-3" />
                    {taller.duracion}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground bg-gray-100 px-2 py-1 rounded">
                    <Users className="w-3 h-3" />
                    Max {taller.maxParticipantes}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-medium text-yokai-brown mb-2">Objetivos:</p>
                  <ul className="space-y-1">
                    {taller.objetivos.map((objetivo, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
                        {objetivo}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <span className="text-2xl font-bold text-amber-600">{taller.precio}</span>
                    <span className="text-xs text-muted-foreground">/sesión</span>
                  </div>
                  <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white">
                    Reservar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Próximas Fechas */}
        <div className="bg-white rounded-2xl shadow-soft p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-yokai-brown flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-600" />
                Próximas Fechas
              </h3>
              <p className="text-sm text-muted-foreground">Reserva tu plaza con antelación</p>
            </div>
            <Button variant="outline" className="hidden sm:flex border-amber-200 text-amber-700">
              Ver Calendario Completo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="space-y-3">
            {proximasFechas.map((evento, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors"
              >
                <div className="flex items-center gap-4 mb-3 sm:mb-0">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex flex-col items-center justify-center">
                    <span className="text-xs text-amber-600 font-bold">
                      {evento.fecha.split(' ')[1]}
                    </span>
                    <span className="text-lg font-bold text-amber-700">
                      {evento.fecha.split(' ')[0]}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-yokai-brown">{evento.taller}</h4>
                    <p className="text-sm text-muted-flex">{evento.lugar}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:gap-6">
                  <div className="text-sm text-muted-foreground">
                    <span className="text-emerald-600 font-medium">{evento.plazas}</span> plazas libres
                  </div>
                  <Button size="sm" variant="outline" className="border-amber-300 text-amber-700">
                    Apuntarme
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Button className="w-full sm:hidden mt-4 border-amber-200 text-amber-700" variant="outline">
            Ver Calendario Completo
          </Button>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-yokai-brown text-white rounded-full px-6 py-3">
            <BookOpen className="w-5 h-5" />
            <span className="text-sm">¿Quieres un taller a medida para tu centro o empresa?</span>
            <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">
              Contáctanos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
