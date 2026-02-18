import { Gamepad2, Instagram, MessageCircle, Mail, Heart } from 'lucide-react';

const footerLinks = {
  productos: [
    { name: 'Juegos Estándar', href: '#productos' },
    { name: 'Personalizados', href: '#productos' },
    { name: 'Packs Escolares', href: '#productos' },
    { name: 'Talleres', href: '#talleres' },
  ],
  empresa: [
    { name: 'Sobre Nosotros', href: '#nosotros' },
    { name: 'Nuestros Valores', href: '#nosotros' },
    { name: 'Blog Educativo', href: '#' },
    { name: 'Prensa', href: '#' },
  ],
  soporte: [
    { name: 'Contacto', href: '#contacto' },
    { name: 'Preguntas Frecuentes', href: '#' },
    { name: 'Envíos y Devoluciones', href: '#' },
    { name: 'Términos y Condiciones', href: '#' },
  ],
};

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/yokaisgame', color: 'hover:text-pink-500' },
  { name: 'TikTok', icon: MessageCircle, href: 'https://tiktok.com/@yokaisgame', color: 'hover:text-black' },
  { name: 'Email', icon: Mail, href: 'mailto:hola@yokaisgame.com', color: 'hover:text-amber-500' },
];

export default function Footer() {
  return (
    <footer className="bg-yokai-brown text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#inicio" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl">Yokai's Game</span>
                <span className="block text-xs text-amber-400">Juegos de Mesa Personalizados</span>
              </div>
            </a>
            <p className="text-white/70 mb-6 max-w-sm">
              Creamos juegos de mesa únicos con materiales sostenibles y enfoque educativo. 
              Para familias, colegios y empresas que valoran la calidad y el medio ambiente.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center transition-all hover:bg-white/20 ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Productos</h4>
            <ul className="space-y-3">
              {footerLinks.productos.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Soporte</h4>
            <ul className="space-y-3">
              {footerLinks.soporte.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              © 2025 Yokai's Game. Todos los derechos reservados.
            </p>
            <p className="text-white/60 text-sm flex items-center gap-1">
              Hecho con <Heart className="w-4 h-4 text-red-400 fill-red-400" /> en Eibar, Gipuzkoa
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Privacidad
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Cookies
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Aviso Legal
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
