import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-heading text-3xl font-light tracking-tight">
              CROCHÊ <span className="text-[#C5A059]">STORY</span>
            </Link>
            <p className="mt-6 text-gray-400 font-body leading-relaxed">
              Fatos de banho de crochê feitos à mão com amor e dedicação. 
              Cada peça conta uma história de beleza e exclusividade.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-600 flex items-center justify-center hover:border-[#C5A059] hover:text-[#C5A059] transition-all duration-300"
                data-testid="footer-facebook-link"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-600 flex items-center justify-center hover:border-[#C5A059] hover:text-[#C5A059] transition-all duration-300"
                data-testid="footer-instagram-link"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg mb-6 text-[#C5A059]">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                  data-testid="footer-link-inicio"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link 
                  to="/produtos" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                  data-testid="footer-link-produtos"
                >
                  Produtos
                </Link>
              </li>
              <li>
                <Link 
                  to="/sobre" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                  data-testid="footer-link-sobre"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link 
                  to="/contacto" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                  data-testid="footer-link-contacto"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading text-lg mb-6 text-[#C5A059]">Categorias</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/produtos" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                >
                  Biquínis
                </Link>
              </li>
              <li>
                <Link 
                  to="/produtos" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                >
                  Tops
                </Link>
              </li>
              <li>
                <Link 
                  to="/produtos" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                >
                  Conjuntos
                </Link>
              </li>
              <li>
                <Link 
                  to="/produtos" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                >
                  Sob Encomenda
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg mb-6 text-[#C5A059]">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-1" />
                <span className="text-gray-400 font-body">
                  Angola, Luanda<br />Mufulama
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C5A059]" />
                <a 
                  href="tel:+244934946507" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                  data-testid="footer-phone"
                >
                  +244 934 946 507
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C5A059]" />
                <a 
                  href="mailto:mauricioadorable@gmail.com" 
                  className="text-gray-400 hover:text-white transition-colors font-body"
                  data-testid="footer-email"
                >
                  mauricioadorable@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 font-body text-sm">
              © {new Date().getFullYear()} CROCHÊ STORY. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 font-body text-sm">
              Feito com <span className="text-[#C5A059]">♥</span> em Angola
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
