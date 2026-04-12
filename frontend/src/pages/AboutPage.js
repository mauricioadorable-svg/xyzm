import { Link } from 'react-router-dom';
import { Heart, Star, Users, Award, MapPin, Clock, Sparkles, Gem } from 'lucide-react';
import { Button } from '../components/ui/button';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] pt-20" data-testid="about-page">
      {/* Hero Section */}
      <section className="py-16 sm:py-24 bg-[#F5EFE6]" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="overline">A Nossa História</span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light text-[#1A1A1A] mt-4 leading-tight">
                Onde o <span className="text-[#C5A059]">Artesanato</span> Encontra a Elegância
              </h1>
              <p className="font-body text-lg text-[#5C5C5C] mt-6 leading-relaxed">
                Nascida do amor pelo crochê e pela beleza feminina africana, 
                a CROCHÊ STORY é mais do que uma marca — é um movimento que celebra 
                a arte, a tradição e a autoestima de cada mulher.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://static.prod-images.emergentagent.com/jobs/c984401f-6c7d-4499-a92b-0661d171f368/images/9c9103d1e8b408dc39eac4dbda89dc12dcbdd5e717d0298c5de895c801d77bec.png"
                alt="Crochet detail"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#C5A059] text-white p-6 max-w-xs">
                <p className="font-heading text-4xl">5+</p>
                <p className="font-body text-sm uppercase tracking-wider mt-1">Anos de Experiência</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 sm:py-32" data-testid="story-section">
        <div className="max-w-4xl mx-auto px-6 sm:px-12">
          <div className="space-y-8 font-body text-[#5C5C5C] leading-relaxed text-lg">
            <p className="text-xl text-[#1A1A1A]">
              <span className="font-heading text-[#C5A059] text-2xl">A</span> história da CROCHÊ STORY começou 
              nas mãos habilidosas de uma avó que, entre linhas e agulhas, transmitiu à sua neta 
              o amor por uma arte milenar. O que era uma tradição familiar tornou-se uma missão: 
              levar a elegância do crochê artesanal para mulheres de todo o mundo.
            </p>

            <p>
              Em Angola, país de cores vibrantes e mulheres fortes, nasceu a inspiração para criar 
              fatos de banho que não são apenas peças de vestuário, mas verdadeiras declarações de 
              estilo e autoestima. Cada ponto do crochê carrega consigo gerações de conhecimento, 
              amor e dedicação.
            </p>

            <p>
              <span className="text-[#C5A059] font-medium">A nossa missão é simples:</span> fazer 
              com que cada mulher se sinta única, confiante e absolutamente deslumbrante. 
              Acreditamos que a verdadeira beleza vem de dentro, e as nossas peças são desenhadas 
              para realçar o que já existe — a força, a graça e a feminilidade de cada cliente.
            </p>

            <p>
              Trabalhamos exclusivamente com materiais de alta qualidade, selecionados à mão para 
              garantir durabilidade, conforto e um acabamento impecável. Cada fio é escolhido com 
              cuidado, cada cor é pensada para complementar os tons de pele africanos e celebrar 
              a diversidade da beleza feminina.
            </p>

            <p>
              O processo de criação de cada peça é lento e meticuloso — e é exatamente assim que 
              queremos. Numa era de produção em massa, escolhemos o caminho oposto: a exclusividade 
              do feito à mão. Uma única peça pode levar semanas para ser concluída, mas o resultado 
              é sempre uma obra de arte que a sua dona pode usar com orgulho.
            </p>

            <p>
              <span className="text-[#C5A059] font-medium">Cada fato de banho CROCHÊ STORY</span> vem 
              com um certificado de autenticidade e é numerado, garantindo que a cliente possui algo 
              verdadeiramente exclusivo. Não há duas peças iguais, assim como não há duas mulheres iguais.
            </p>

            <p>
              A nossa sede está localizada em <span className="text-[#1A1A1A] font-medium">Luanda, Mufulama</span>, 
              onde uma equipa de artesãs talentosas trabalha diariamente para criar peças que transcendem 
              fronteiras. Já vestimos mulheres em Angola, Portugal, Brasil, Estados Unidos e muitos 
              outros países que reconhecem o valor do artesanato de qualidade.
            </p>

            <p className="text-xl text-[#1A1A1A] border-l-4 border-[#C5A059] pl-6">
              "Quando veste uma peça CROCHÊ STORY, não está apenas a usar um fato de banho. 
              Está a usar história, tradição e o amor de mãos que criaram algo especialmente para si."
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 sm:py-32 bg-[#F5EFE6]" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="text-center mb-16">
            <span className="overline">Os Nossos Valores</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-light text-[#1A1A1A] mt-4">
              O Que Nos Define
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 bg-white border border-[#E8E1D5]">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#F5EFE6] flex items-center justify-center">
                <Heart className="w-8 h-8 text-[#C5A059]" />
              </div>
              <h3 className="font-heading text-xl text-[#1A1A1A] mb-3">Paixão</h3>
              <p className="font-body text-[#5C5C5C] text-sm">
                Cada peça é criada com amor genuíno pelo que fazemos
              </p>
            </div>

            <div className="text-center p-8 bg-white border border-[#E8E1D5]">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#F5EFE6] flex items-center justify-center">
                <Star className="w-8 h-8 text-[#C5A059]" />
              </div>
              <h3 className="font-heading text-xl text-[#1A1A1A] mb-3">Excelência</h3>
              <p className="font-body text-[#5C5C5C] text-sm">
                Compromisso inabalável com a qualidade em cada detalhe
              </p>
            </div>

            <div className="text-center p-8 bg-white border border-[#E8E1D5]">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#F5EFE6] flex items-center justify-center">
                <Gem className="w-8 h-8 text-[#C5A059]" />
              </div>
              <h3 className="font-heading text-xl text-[#1A1A1A] mb-3">Exclusividade</h3>
              <p className="font-body text-[#5C5C5C] text-sm">
                Peças únicas que não encontra em mais nenhum lugar
              </p>
            </div>

            <div className="text-center p-8 bg-white border border-[#E8E1D5]">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#F5EFE6] flex items-center justify-center">
                <Users className="w-8 h-8 text-[#C5A059]" />
              </div>
              <h3 className="font-heading text-xl text-[#1A1A1A] mb-3">Comunidade</h3>
              <p className="font-body text-[#5C5C5C] text-sm">
                Apoiamos artesãs locais e promovemos a tradição
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 sm:py-32" data-testid="location-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1719391083606-da1dd6454a68?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWFjaCUyMHJlc29ydCUyMGFlc3RoZXRpY3xlbnwwfHx8fDE3NzYwMDQxODV8MA&ixlib=rb-4.1.0&q=85"
                alt="Angola coast"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div>
              <span className="overline">A Nossa Localização</span>
              <h2 className="font-heading text-4xl sm:text-5xl font-light text-[#1A1A1A] mt-4">
                Made in <span className="text-[#C5A059]">Angola</span>
              </h2>
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-[#C5A059] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading text-lg text-[#1A1A1A]">Endereço</h4>
                    <p className="font-body text-[#5C5C5C]">Mufulama, Luanda, Angola</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-[#C5A059] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading text-lg text-[#1A1A1A]">Horário de Atendimento</h4>
                    <p className="font-body text-[#5C5C5C]">Segunda a Sexta: 9h às 18h</p>
                    <p className="font-body text-[#5C5C5C]">Sábado: 9h às 13h</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-[#C5A059] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading text-lg text-[#1A1A1A]">Atelier</h4>
                    <p className="font-body text-[#5C5C5C]">
                      Visitas ao atelier mediante agendamento prévio via WhatsApp
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/contacto">
                <Button className="btn-primary mt-8" data-testid="contact-cta-btn">
                  Entre em Contacto
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 sm:py-32 bg-[#1A1A1A]" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-heading text-5xl text-[#C5A059]">500+</p>
              <p className="font-body text-white/70 uppercase tracking-wider text-sm mt-2">
                Clientes Satisfeitas
              </p>
            </div>
            <div>
              <p className="font-heading text-5xl text-[#C5A059]">1000+</p>
              <p className="font-body text-white/70 uppercase tracking-wider text-sm mt-2">
                Peças Criadas
              </p>
            </div>
            <div>
              <p className="font-heading text-5xl text-[#C5A059]">15+</p>
              <p className="font-body text-white/70 uppercase tracking-wider text-sm mt-2">
                Países Alcançados
              </p>
            </div>
            <div>
              <p className="font-heading text-5xl text-[#C5A059]">5</p>
              <p className="font-body text-white/70 uppercase tracking-wider text-sm mt-2">
                Anos de História
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 bg-[#F5EFE6]" data-testid="about-cta">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 text-center">
          <span className="overline">Faça Parte da Nossa História</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-light text-[#1A1A1A] mt-4">
            Pronta para se Sentir Única?
          </h2>
          <p className="font-body text-lg text-[#5C5C5C] mt-6">
            Descubra a coleção CROCHÊ STORY e encontre a peça perfeita para si.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link to="/produtos">
              <Button className="btn-primary" data-testid="shop-now-btn">
                Ver Coleção
              </Button>
            </Link>
            <a
              href="https://wa.me/244934946507?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20a%20CROCH%C3%8A%20STORY."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="btn-outline">
                Falar Connosco
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
