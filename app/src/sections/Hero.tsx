import { ArrowRight, Leaf, Heart, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-banner.jpg"
          alt="Yokai's Game - Juegos de Mesa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-yokai-brown/90 via-yokai-brown/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
            <Leaf className="w-4 h-4 text-emerald-400" />
            <span className="text-white/90 text-sm font-medium">100% Sostenible · Hecho a Mano</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Juegos de Mesa{' '}
            <span className="text-amber-400">Personalizados</span>{' '}
            con Alma
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
            Diseñamos juegos únicos para familias, colegios y empresas. 
            Materiales ecológicos, enfoque educativo y adaptaciones para 
            necesidades especiales. ¡Desconecta para conectar!
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 text-white/80">
              <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                <Leaf className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-sm">Materiales Eco</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-sm">Personalizado</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Brain className="w-4 h-4 text-blue-400" />
              </div>
              <span className="text-sm">Educativo</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-xl hover:shadow-2xl transition-all group"
            >
              Ver Catálogo
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
            >
              Solicitar Presupuesto
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 pt-8 border-t border-white/20 grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-amber-400">50+</div>
              <div className="text-white/60 text-sm">Diseños Únicos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400">200+</div>
              <div className="text-white/60 text-sm">Familias Felices</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400">30+</div>
              <div className="text-white/60 text-sm">Centros Educativos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
