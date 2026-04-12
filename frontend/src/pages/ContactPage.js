import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Send, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] pt-20" data-testid="contact-page">
      {/* Hero Section */}
      <section className="py-16 sm:py-24 bg-[#F5EFE6]" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 text-center">
          <span className="overline">Fale Connosco</span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light text-[#1A1A1A] mt-4">
            Estamos Aqui Para <span className="text-[#C5A059]">Si</span>
          </h1>
          <p className="font-body text-lg text-[#5C5C5C] mt-6 max-w-2xl mx-auto">
            Tem alguma dúvida ou gostaria de fazer uma encomenda personalizada? 
            Entre em contacto connosco — adoramos ouvir de si.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 sm:py-32" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="font-heading text-3xl text-[#1A1A1A] mb-8">
                Envie-nos uma Mensagem
              </h2>

              {isSubmitted ? (
                <div 
                  className="bg-[#F5EFE6] border border-[#C5A059] p-8 text-center animate-fade-in"
                  data-testid="success-message"
                >
                  <CheckCircle className="w-16 h-16 text-[#C5A059] mx-auto mb-4" />
                  <h3 className="font-heading text-2xl text-[#1A1A1A] mb-2">Mensagem Enviada!</h3>
                  <p className="font-body text-[#5C5C5C]">
                    Obrigado pelo seu contacto. Responderemos em breve.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                  <div>
                    <Label htmlFor="name" className="font-body text-[#1A1A1A]">
                      Nome Completo
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="mt-2 bg-white border-[#E8E1D5] focus:border-[#C5A059] focus:ring-[#C5A059] font-body"
                      placeholder="O seu nome"
                      data-testid="input-name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="font-body text-[#1A1A1A]">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2 bg-white border-[#E8E1D5] focus:border-[#C5A059] focus:ring-[#C5A059] font-body"
                      placeholder="seuemail@exemplo.com"
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="font-body text-[#1A1A1A]">
                      Mensagem
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="mt-2 bg-white border-[#E8E1D5] focus:border-[#C5A059] focus:ring-[#C5A059] font-body resize-none"
                      placeholder="Escreva a sua mensagem aqui..."
                      data-testid="input-message"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                    data-testid="submit-btn"
                  >
                    {isLoading ? (
                      <span className="animate-pulse">A enviar...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Enviar Mensagem
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-3xl text-[#1A1A1A] mb-8">
                Informações de Contacto
              </h2>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5EFE6] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg text-[#1A1A1A]">Morada</h4>
                    <p className="font-body text-[#5C5C5C] mt-1">
                      Mufulama, Luanda<br />Angola
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5EFE6] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg text-[#1A1A1A]">Telefone / WhatsApp</h4>
                    <a 
                      href="tel:+244934946507"
                      className="font-body text-[#5C5C5C] mt-1 hover:text-[#C5A059] transition-colors block"
                      data-testid="phone-link"
                    >
                      +244 934 946 507
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5EFE6] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg text-[#1A1A1A]">Email</h4>
                    <a 
                      href="mailto:mauricioadorable@gmail.com"
                      className="font-body text-[#5C5C5C] mt-1 hover:text-[#C5A059] transition-colors block"
                      data-testid="email-link"
                    >
                      mauricioadorable@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5EFE6] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg text-[#1A1A1A]">Horário de Atendimento</h4>
                    <p className="font-body text-[#5C5C5C] mt-1">
                      Segunda a Sexta: 9h às 18h<br />
                      Sábado: 9h às 13h
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-12 pt-8 border-t border-[#E8E1D5]">
                <h4 className="font-heading text-lg text-[#1A1A1A] mb-4">Siga-nos nas Redes Sociais</h4>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#F5EFE6] flex items-center justify-center text-[#5C5C5C] hover:bg-[#C5A059] hover:text-white transition-all duration-300"
                    data-testid="social-facebook"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#F5EFE6] flex items-center justify-center text-[#5C5C5C] hover:bg-[#C5A059] hover:text-white transition-all duration-300"
                    data-testid="social-instagram"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="mt-12 bg-[#25D366] p-8 text-white" data-testid="whatsapp-cta">
                <h4 className="font-heading text-xl mb-2">Prefere o WhatsApp?</h4>
                <p className="font-body text-white/90 mb-4">
                  Resposta mais rápida via WhatsApp. Clique no botão abaixo para iniciar uma conversa.
                </p>
                <a
                  href="https://wa.me/244934946507?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20fatos%20de%20banho%20de%20croch%C3%AA."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button 
                    className="bg-white text-[#25D366] hover:bg-white/90 px-8 py-4 uppercase tracking-widest text-sm font-medium"
                    data-testid="whatsapp-contact-btn"
                  >
                    Iniciar Conversa
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 sm:py-32 bg-[#F5EFE6]" data-testid="faq-section">
        <div className="max-w-4xl mx-auto px-6 sm:px-12">
          <div className="text-center mb-16">
            <span className="overline">Perguntas Frequentes</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-light text-[#1A1A1A] mt-4">
              Dúvidas Comuns
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 border border-[#E8E1D5]">
              <h4 className="font-heading text-lg text-[#1A1A1A]">Quanto tempo demora uma encomenda?</h4>
              <p className="font-body text-[#5C5C5C] mt-2">
                O prazo médio para peças em stock é de 3-5 dias úteis. Para peças personalizadas, 
                o prazo pode variar entre 2-4 semanas, dependendo da complexidade do design.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#E8E1D5]">
              <h4 className="font-heading text-lg text-[#1A1A1A]">Fazem entregas em todo o mundo?</h4>
              <p className="font-body text-[#5C5C5C] mt-2">
                Sim! Enviamos para qualquer país. Os custos e prazos de envio internacional 
                variam conforme o destino. Contacte-nos para mais informações.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#E8E1D5]">
              <h4 className="font-heading text-lg text-[#1A1A1A]">Como faço uma encomenda personalizada?</h4>
              <p className="font-body text-[#5C5C5C] mt-2">
                Basta entrar em contacto connosco via WhatsApp ou email com as suas preferências 
                de cor, modelo e tamanho. Iremos criar um orçamento personalizado para si.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#E8E1D5]">
              <h4 className="font-heading text-lg text-[#1A1A1A]">Qual é a política de trocas e devoluções?</h4>
              <p className="font-body text-[#5C5C5C] mt-2">
                Aceitamos trocas em até 7 dias após a entrega, desde que a peça esteja em perfeito 
                estado e não tenha sido utilizada. Peças personalizadas não são elegíveis para devolução.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
