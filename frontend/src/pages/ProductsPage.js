import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductsPage = () => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Biquíni', 'Top', 'Conjunto'];

  const filteredProducts = selectedCategory === 'Todos' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FDFBF7] pt-20" data-testid="products-page">
      {/* Hero Section */}
      <section className="py-16 sm:py-24 bg-[#F5EFE6]" data-testid="products-hero">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 text-center">
          <span className="overline">A Nossa Coleção</span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light text-[#1A1A1A] mt-4">
            Fatos de Banho de <span className="text-[#C5A059]">Crochê</span>
          </h1>
          <p className="font-body text-lg text-[#5C5C5C] mt-6 max-w-2xl mx-auto">
            Peças exclusivas feitas à mão com amor e dedicação. 
            Encontre a peça perfeita que realça a sua beleza natural.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-[#E8E1D5]" data-testid="category-filter">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 font-body text-sm uppercase tracking-widest transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#C5A059] text-white'
                    : 'bg-transparent text-[#5C5C5C] hover:text-[#1A1A1A] border border-[#E8E1D5] hover:border-[#C5A059]'
                }`}
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 sm:py-24" data-testid="products-grid">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <Dialog key={product.id}>
                <div 
                  className="product-card group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                  data-testid={`product-card-${product.id}`}
                >
                  <div className="relative overflow-hidden bg-[#F5EFE6]">
                    <DialogTrigger asChild>
                      <div className="cursor-pointer relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="product-image w-full aspect-[3/4] object-cover"
                        />
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                      </div>
                    </DialogTrigger>
                    {product.badge && (
                      <span className="absolute top-4 left-4 bg-[#C5A059] text-white text-xs px-3 py-1 uppercase tracking-wider z-10">
                        {product.badge}
                      </span>
                    )}
                    {/* Add to cart button - positioned at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        className="btn-primary bg-white text-[#1A1A1A] hover:bg-[#C5A059] hover:text-white"
                        data-testid={`add-to-cart-btn-${product.id}`}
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

                {/* Product Modal */}
                <DialogContent 
                  className="max-w-4xl bg-[#FDFBF7] border-[#E8E1D5] p-0 overflow-hidden"
                  data-testid={`product-modal-${product.id}`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="bg-[#F5EFE6]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-8 sm:p-12">
                      <DialogHeader>
                        <span className="text-xs text-[#C5A059] uppercase tracking-wider">{product.category}</span>
                        <DialogTitle className="font-heading text-3xl text-[#1A1A1A] mt-2">
                          {product.name}
                        </DialogTitle>
                      </DialogHeader>
                      
                      <p className="font-heading text-2xl text-[#C5A059] mt-4">
                        {product.price.toLocaleString('pt-AO')} Kz
                      </p>

                      {product.badge && (
                        <span className="inline-block mt-4 bg-[#C5A059] text-white text-xs px-3 py-1 uppercase tracking-wider">
                          {product.badge}
                        </span>
                      )}

                      <div className="mt-6">
                        <h4 className="font-heading text-lg text-[#1A1A1A] mb-2">Descrição</h4>
                        <p className="font-body text-[#5C5C5C] leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      <div className="mt-6">
                        <h4 className="font-heading text-lg text-[#1A1A1A] mb-2">Onde Usar</h4>
                        <p className="font-body text-[#5C5C5C] leading-relaxed">
                          {product.whereToUse}
                        </p>
                      </div>

                      <div className="mt-6">
                        <h4 className="font-heading text-lg text-[#1A1A1A] mb-3">Benefícios</h4>
                        <ul className="space-y-2">
                          {product.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center gap-3 font-body text-[#5C5C5C]">
                              <Check className="w-5 h-5 text-[#C5A059]" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button
                        onClick={() => addToCart(product)}
                        className="w-full btn-primary mt-8"
                        data-testid={`modal-add-to-cart-${product.id}`}
                      >
                        Adicionar ao Carrinho
                      </Button>

                      <a
                        href={`https://wa.me/244934946507?text=Olá! Tenho interesse no produto: ${product.name} - ${product.price.toLocaleString('pt-AO')} Kz`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block mt-4"
                      >
                        <Button
                          variant="outline"
                          className="w-full btn-outline bg-transparent"
                          data-testid={`modal-whatsapp-${product.id}`}
                        >
                          Perguntar no WhatsApp
                        </Button>
                      </a>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="py-16 sm:py-24 bg-[#1A1A1A]" data-testid="custom-order-cta">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 text-center">
          <span className="overline text-[#C5A059]">Peça Personalizada</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-light text-white mt-4">
            Não encontrou o que procura?
          </h2>
          <p className="font-body text-lg text-white/70 mt-6">
            Criamos peças sob encomenda especialmente para si. 
            Escolha as cores, o modelo e deixe-nos criar algo único.
          </p>
          <a
            href="https://wa.me/244934946507?text=Ol%C3%A1!%20Gostaria%20de%20encomendar%20uma%20pe%C3%A7a%20personalizada."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="btn-primary mt-8" data-testid="custom-order-btn">
              Encomendar Peça Personalizada
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
