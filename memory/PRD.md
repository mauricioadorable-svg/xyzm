# CROCHÊ STORY - PRD (Product Requirements Document)

## Original Problem Statement
Criar um sistema completo de página de vendas premium para uma marca chamada "CROCHÊ STORY", especializada na venda de fatos de banho de crochê (tops, biquínis e peças sob encomenda). O objetivo principal é CONVERTER visitantes em clientes.

## Brand Identity
- **Nome**: CROCHÊ STORY
- **Estilo**: Sofisticado, artesanal de luxo
- **Cores principais**: Tons nude (#F5EFE6), bege (#EAE3D9), dourado (#C5A059) e branco (#FFFFFF)
- **Tipografia**: Cormorant Garamond (headings) + Outfit (body)

## User Personas
1. **Mulher Angolana 25-45 anos**: Busca exclusividade e peças artesanais únicas
2. **Influenciadora de lifestyle**: Procura peças fotogênicas para conteúdo
3. **Turista/Expatriada**: Interesse em moda local angolana de alta qualidade

## Core Requirements (Static)
- Design moderno, luxuoso, feminino e elegante
- Totalmente responsivo (mobile-first)
- Foco em conversão (gatilhos mentais: escassez, prova social, autoridade, desejo)
- Interface fluida com animações suaves
- Experiência premium similar a marcas de luxo

## What's Been Implemented ✅ (12 Jan 2026)

### Pages Created
1. **Página Inicial (/)**: Hero section impactante, VSL section, produtos em destaque, testemunhos, parcerias
2. **Produtos (/produtos)**: Grid de 9 produtos, filtros por categoria, modal com detalhes
3. **Sobre (/sobre)**: 8 parágrafos da história da marca, valores, localização, estatísticas
4. **Contacto (/contacto)**: Formulário de contacto, informações, FAQ, redes sociais

### Features Implemented
- ✅ Navbar fixa com navegação entre páginas
- ✅ Carrinho funcional em JavaScript (adicionar/remover/quantidade)
- ✅ Checkout via WhatsApp com mensagem automática
- ✅ Botão WhatsApp fixo (canto inferior esquerdo)
- ✅ Modal de produto com descrição, onde usar, benefícios
- ✅ Filtros por categoria (Todos, Biquíni, Top, Conjunto)
- ✅ 7 avaliações com estrelas e depoimentos
- ✅ Seção de parceiros/marcas
- ✅ Footer premium em todas as páginas
- ✅ Animações suaves (fade-in, hover effects, marquee)
- ✅ Design responsivo mobile-first
- ✅ Persistência do carrinho via localStorage

### Technical Stack
- Frontend: React 19 + Tailwind CSS
- Components: Shadcn/UI (Sheet, Dialog, Button, Input, etc.)
- Routing: React Router DOM
- State: React Context (Cart)
- Fonts: Google Fonts (Cormorant Garamond, Outfit)

## Prioritized Backlog

### P0 (Critical) - None remaining
### P1 (High Priority)
- [ ] Integração real de email para formulário de contacto (SendGrid/Resend)
- [ ] Analytics e tracking de conversão

### P2 (Medium Priority)
- [ ] Sistema de gestão de produtos (admin panel)
- [ ] Integração com sistema de pagamentos
- [ ] Multi-idioma (PT-PT, PT-BR, EN)
- [ ] Vídeo real na seção VSL

### P3 (Low Priority/Nice to Have)
- [ ] Blog com dicas de moda
- [ ] Sistema de newsletter
- [ ] Programa de referência/afiliados

## Next Tasks
1. Considerar integração de email real para formulário de contacto
2. Adicionar Google Analytics para tracking
3. Implementar sistema de reviews real
4. Considerar integração de pagamentos (Multicaixa Express para Angola)

## Notes
- WhatsApp: +244 934 946 507
- Email: mauricioadorable@gmail.com
- Localização: Mufulama, Luanda, Angola
