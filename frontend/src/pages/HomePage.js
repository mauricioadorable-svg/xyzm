import { Link } from 'react-router-dom';
import { Star, Play, ChevronRight, Sparkles, Heart, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '../components/ui/dialog';
import { products, testimonials } from '../data/products';
import { useCart } from '../context/CartContext';

const HomePage = () => {
  const { addToCart } = useCart();
  const featuredProducts = products.slice(0, 3);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7]" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center" data-testid="hero-section">
        <div className="absolute inset-0">
          <img
            src="https://static.prod-images.emergentagent.com/jobs/c984401f-6c7d-4499-a92b-0661d171f368/images/9aff7194c7b23e4721ce8ec93848ba2bf9447a34dae94addb8569820cd022bd3.png"
            alt="Luxury crochet swimwear"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-32">
          <div className="max-w-2xl">
            <span className="overline text-white/80 animate-fade-in">Artesanato de Luxo</span>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-light text-white mt-4 leading-tight animate-fade-in-up">
              Sinta-se <br />
              <span className="text-[#C5A059]">Única</span>
            </h1>
            <p className="font-body text-lg text-white/80 mt-6 leading-relaxed animate-fade-in-up delay-200">
              Fatos de banho de crochê feitos à mão para mulheres que sabem o seu valor. 
              Cada peça é uma obra de arte exclusiva que realça a sua beleza natural.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-10 animate-fade-in-up delay-300">
              <Link to="/produtos">
                <Button 
                  className="btn-primary flex items-center gap-2"
                  data-testid="hero-cta-btn"
                >
                  Ver Coleção <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/sobre">
                <Button className="btn-outline border-white text-white hover:bg-white hover:text-[#1A1A1A]">
                  A Nossa História
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Brand Marquee */}
      <section className="py-8 bg-[#F5EFE6] overflow-hidden border-y border-[#E8E1D5]" data-testid="brand-marquee">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-16 mx-8">
              <span className="font-heading text-xl text-[#5C5C5C]/50 tracking-widest">VOGUE</span>
              <span className="text-[#C5A059]">✦</span>
              <span className="font-heading text-xl text-[#5C5C5C]/50 tracking-widest">ELLE</span>
              <span className="text-[#C5A059]">✦</span>
              <span className="font-heading text-xl text-[#5C5C5C]/50 tracking-widest">HARPER'S BAZAAR</span>
              <span className="text-[#C5A059]">✦</span>
              <span className="font-heading text-xl text-[#5C5C5C]/50 tracking-widest">MARIE CLAIRE</span>
              <span className="text-[#C5A059]">✦</span>
              <span className="font-heading text-xl text-[#5C5C5C]/50 tracking-widest">COSMOPOLITAN</span>
              <span className="text-[#C5A059]">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-24 sm:py-32 bg-[#FDFBF7]" data-testid="value-props-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center animate-fade-in-up">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#F5EFE6] flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-[#C5A059]" />
              </div>
              <h3 className="font-heading text-2xl text-[#1A1A1A] mb-3">Feito à Mão</h3>
              <p className="font-body text-[#5C5C5C]">
                Cada peça é cuidadosamente confeccionada por artesãs experientes
              </p>
            </div>
            <div className="text-center animate-fade-in-up delay-200">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#F5EFE6] flex items-center justify-center">
                <Heart className="w-8 h-8 text-[#C5A059]" />
              </div>
              <h3 className="font-heading text-2xl text-[#1A1A1A] mb-3">Edição Limitada</h3>
              <p className="font-body text-[#5C5C5C]">
                Exclusividade que não se encontra em qualquer lugar
              </p>
            </div>
            <div className="text-center animate-fade-in-up delay-400">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#F5EFE6] flex items-center justify-center">
                <Award className="w-8 h-8 text-[#C5A059]" />
              </div>
              <h3 className="font-heading text-2xl text-[#1A1A1A] mb-3">Qualidade Premium</h3>
              <p className="font-body text-[#5C5C5C]">
                Materiais de alta qualidade para durabilidade e conforto
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VSL Section */}
      <section className="py-24 sm:py-32 bg-[#F5EFE6]" data-testid="vsl-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <span className="overline">Depoimento em Vídeo</span>
              <h2 className="font-heading text-4xl sm:text-5xl font-light text-[#1A1A1A] mt-4 leading-tight">
                "Nunca me senti tão <span className="text-[#C5A059]">confiante</span>"
              </h2>
              <div className="mt-8 space-y-6 font-body text-[#5C5C5C] leading-relaxed">
                <p>
                  "Quando vesti o meu primeiro biquíni da CROCHÊ STORY, senti algo diferente. 
                  Não era apenas uma peça de roupa, era uma transformação."
                </p>
                <p>
                  "Esses fatos de banho realçam o corpo de uma forma que nunca tinha experimentado. 
                  É como se cada ponto do crochê tivesse sido feito especialmente para mim."
                </p>
                <p className="text-[#C5A059] font-medium">
                  — Sofia, influenciadora de lifestyle
                </p>
              </div>
              <Link to="/produtos">
                <Button className="btn-primary mt-8" data-testid="vsl-cta-btn">
                  Descubra a Coleção
                </Button>
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <Dialog>
                <DialogTrigger asChild>
                  <div 
                    className="relative cursor-pointer group"
                    data-testid="vsl-video-trigger"
                  >
                    <img
                      src="https://static.prod-images.emergentagent.com/jobs/c984401f-6c7d-4499-a92b-0661d171f368/images/f15dd76ee3928de42313982152b4f7246b04a68f5cd76027ffe0789f71f2f2ab.png"
                      alt="Video testimonial"
                      className="w-full aspect-video object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-[#C5A059] ml-1" />
                      </div>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl bg-black border-none p-0">
                  <div className="aspect-video bg-[#1A1A1A] flex items-center justify-center">
                    <p className="text-white font-body">Vídeo em breve disponível</p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 sm:py-32 bg-[#FDFBF7]" data-testid="featured-products-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="text-center mb-16">
            <span className="overline">Coleção Exclusiva</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-light text-[#1A1A1A] mt-4">
              Produtos em Destaque
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="product-card group animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
                data-testid={`featured-product-${product.id}`}
              >
                <div className="relative overflow-hidden bg-[#F5EFE6]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image w-full aspect-[3/4] object-cover"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-[#C5A059] text-white text-xs px-3 py-1 uppercase tracking-wider">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                    <Button
                      onClick={() => addToCart(product)}
                      className="btn-primary bg-white text-[#1A1A1A] hover:bg-[#C5A059] hover:text-white"
                      data-testid={`add-to-cart-${product.id}`}
                    >
                      Adicionar ao Carrinho
                    </Button>
                  </div>
                </div>
                <div className="pt-6">
                  <span className="text-xs text-[#C5A059] uppercase tracking-wider">{product.category}</span>
                  <h3 className="font-heading text-xl text-[#1A1A1A] mt-1">{product.name}</h3>
                  <p className="font-body text-[#C5A059] font-medium mt-2">
                    {product.price.toLocaleString('pt-AO')} Kz
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/produtos">
              <Button className="btn-outline" data-testid="view-all-products-btn">
                Ver Todos os Produtos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 sm:py-32 bg-[#F5EFE6]" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="text-center mb-16">
            <span className="overline">Prova Social</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-light text-[#1A1A1A] mt-4">
              O Que Dizem as Nossas Clientes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className="bg-white p-8 border border-[#E8E1D5] animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`testimonial-${testimonial.id}`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="font-body text-[#5C5C5C] leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-heading text-[#1A1A1A]">{testimonial.name}</p>
                    <p className="font-body text-sm text-[#5C5C5C]">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Review */}
          <div 
            className="mt-8 bg-white p-8 border border-[#E8E1D5] animate-fade-in-up"
            data-testid={`testimonial-${testimonials[6].id}`}
          >
            <div className="flex items-center gap-1 mb-4">
              {renderStars(testimonials[6].rating)}
            </div>
            <p className="font-body text-[#5C5C5C] leading-relaxed mb-6">
              "{testimonials[6].text}"
            </p>
            <div className="flex items-center gap-4">
              <img
                src={testimonials[6].image}
                alt={testimonials[6].name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-heading text-[#1A1A1A]">{testimonials[6].name}</p>
                <p className="font-body text-sm text-[#5C5C5C]">{testimonials[6].location}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 sm:py-32 bg-[#FDFBF7]" data-testid="partners-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="text-center mb-16">
            <span className="overline">Parceiros de Confiança</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-light text-[#1A1A1A] mt-4">
              Marcas que Confiam em Nós
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {['LUXE RESORT', 'BEACH CLUB', 'MODA AFRICA', 'PRAIA CHIC'].map((partner, index) => (
              <div 
                key={partner}
                className="flex items-center justify-center h-24 border border-[#E8E1D5] bg-white animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="font-heading text-xl text-[#5C5C5C]/60 tracking-widest">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 bg-[#1A1A1A]" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 text-center">
          <span className="overline text-[#C5A059]">Edição Limitada</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-light text-white mt-4">
            Realce a Sua Beleza Natural
          </h2>
          <p className="font-body text-lg text-white/70 mt-6 max-w-2xl mx-auto">
            Exclusividade que não se encontra em qualquer lugar. 
            Cada peça é numerada e acompanha certificado de autenticidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link to="/produtos">
              <Button className="btn-primary" data-testid="final-cta-btn">
                Comprar Agora
              </Button>
            </Link>
            <a 
              href="https://wa.me/244934946507?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20fatos%20de%20banho%20de%20croch%C3%AA."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="btn-outline border-white text-white hover:bg-white hover:text-[#1A1A1A]">
                Falar no WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
