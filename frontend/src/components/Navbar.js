import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { cartItems, getCartCount, getCartTotal, updateQuantity, removeFromCart, openWhatsAppCheckout, setIsCartOpen } = useCart();

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Produtos', path: '/produtos' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Contacto', path: '/contacto' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20 transition-all duration-300"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="font-heading text-2xl sm:text-3xl font-light tracking-tight text-[#1A1A1A]"
            data-testid="logo-link"
          >
            CROCHÊ <span className="text-[#C5A059]">STORY</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-body text-sm uppercase tracking-widest link-hover transition-colors ${
                  isActive(link.path)
                    ? 'text-[#C5A059]'
                    : 'text-[#5C5C5C] hover:text-[#1A1A1A]'
                }`}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Cart Button */}
          <div className="flex items-center space-x-4">
            <Sheet>
              <SheetTrigger asChild>
                <button 
                  className="relative p-2 text-[#1A1A1A] hover:text-[#C5A059] transition-colors"
                  data-testid="cart-button"
                >
                  <ShoppingBag className="w-6 h-6" />
                  {getCartCount() > 0 && (
                    <span 
                      className="absolute -top-1 -right-1 bg-[#C5A059] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
                      data-testid="cart-count"
                    >
                      {getCartCount()}
                    </span>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent className="bg-[#FDFBF7] border-l border-[#E8E1D5] w-full sm:max-w-lg">
                <SheetHeader>
                  <SheetTitle className="font-heading text-2xl text-[#1A1A1A]">Carrinho</SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col h-[calc(100vh-200px)]">
                  {cartItems.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                      <ShoppingBag className="w-16 h-16 text-[#E8E1D5] mb-4" />
                      <p className="text-[#5C5C5C] font-body">O seu carrinho está vazio</p>
                      <Link to="/produtos">
                        <Button 
                          className="mt-4 btn-primary"
                          data-testid="continue-shopping-btn"
                        >
                          Ver Produtos
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                        {cartItems.map((item) => (
                          <div 
                            key={item.id} 
                            className="flex gap-4 p-4 bg-[#F5EFE6] border border-[#E8E1D5]"
                            data-testid={`cart-item-${item.id}`}
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-heading text-lg text-[#1A1A1A]">{item.name}</h4>
                              <p className="text-[#C5A059] font-body text-sm">
                                {item.price.toLocaleString('pt-AO')} Kz
                              </p>
                              <div className="flex items-center gap-3 mt-2">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-8 h-8 border border-[#E8E1D5] flex items-center justify-center hover:border-[#C5A059] transition-colors"
                                  data-testid={`decrease-qty-${item.id}`}
                                >
                                  -
                                </button>
                                <span className="font-body" data-testid={`qty-${item.id}`}>{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-8 h-8 border border-[#E8E1D5] flex items-center justify-center hover:border-[#C5A059] transition-colors"
                                  data-testid={`increase-qty-${item.id}`}
                                >
                                  +
                                </button>
                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  className="ml-auto text-[#5C5C5C] hover:text-red-500 text-sm transition-colors"
                                  data-testid={`remove-item-${item.id}`}
                                >
                                  Remover
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-[#E8E1D5] pt-4 mt-4">
                        <div className="flex justify-between mb-4">
                          <span className="font-heading text-xl text-[#1A1A1A]">Total</span>
                          <span className="font-heading text-xl text-[#C5A059]" data-testid="cart-total">
                            {getCartTotal().toLocaleString('pt-AO')} Kz
                          </span>
                        </div>
                        <Button
                          onClick={openWhatsAppCheckout}
                          className="w-full btn-primary bg-[#25D366] hover:bg-[#1da851] flex items-center justify-center gap-2"
                          data-testid="checkout-whatsapp-btn"
                        >
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                          Comprar via WhatsApp
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-[#1A1A1A]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div 
            className="md:hidden py-6 border-t border-[#E8E1D5] animate-fade-in"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-body text-sm uppercase tracking-widest py-2 transition-colors ${
                    isActive(link.path)
                      ? 'text-[#C5A059]'
                      : 'text-[#5C5C5C] hover:text-[#1A1A1A]'
                  }`}
                  data-testid={`mobile-nav-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
