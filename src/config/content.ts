
export type MediaItem = { src: string; alt: string; label: string; ratio: '1:1' | '2:3' | '3:2' | '3:4' }
export type ProductItem = MediaItem & { eyebrow: string; title: string; description: string }

export const pageContent = {
  urgencyBar: { enabled: true, text: 'Kit de comunicação inclusiva para imprimir em casa' },
  hero: {
    image: '/images/hero-mockup.webp',
    imageAlt: 'Criança usando prancha de comunicação com cards coloridos',
    headline: 'Ajude seu filho a dizer o que quer e sente com o Fala Comigo, direto da impressora de casa',
    body: 'Cards pictográficos de CAA + apostila prática e primeiros passos em Libras, para casa, escola e consultório. Imprima, recorte e comece a usar hoje — sem preparo complicado.',
    ctaLabel: 'QUERO O FALA COMIGO!',
    securityImage: '/images/selos-seguranca-compra.svg',
    securityImageAlt: 'Selos de compra segura, satisfação garantida e privacidade protegida',
  },
  results: {
    title: 'Veja como os cards funcionam no dia a dia',
    items: Array.from({ length: 6 }, (_, index) => ({
      src: `/images/modulo-${index + 1}.webp`,
      alt: `Ilustração do kit Fala Comigo ${index + 1}`,
      label: `Fala Comigo ${index + 1}`,
      ratio: '1:1' as const,
    })),
  },
  modulesSection: { title: 'Tudo o que você recebe' },
  modules: [
    { src: '/images/modulo-1.webp', alt: 'Cards de necessidades', label: 'Cards', ratio: '1:1' as const, eyebrow: 'Módulo 01', title: '320 cards em 8 categorias', description: 'Necessidades, rotina, emoções, escola, comida, pessoas, lugares e ações — 40 cards em cada categoria, prontos para imprimir e recortar.' },
    { src: '/images/modulo-2.webp', alt: 'Apostila do kit', label: 'Apostila', ratio: '1:1' as const, eyebrow: 'Módulo 02', title: 'Apostila completa (17 páginas)', description: 'Como começar, montar pranchas, rotina visual, emoções, uso na escola e em casa, em linguagem simples para pais e professores.' },
    { src: '/images/modulo-3.webp', alt: 'Pranchas de comunicação', label: 'Pranchas', ratio: '1:1' as const, eyebrow: 'Módulo 03', title: '4 pranchas prontas + alfabeto em Libras', description: 'Pranchas de rotina, pedidos, emoções e escola, e o alfabeto manual em Libras descrito passo a passo para soletrar nomes.' },
  ],
  bonusesSection: { title: 'No Kit Completo você ainda leva' },
  bonuses: [
    { src: '/images/modulo-4.webp', alt: 'Pranchas prontas', label: 'Pranchas', ratio: '1:1' as const, eyebrow: 'Bônus 01', title: '4 pranchas prontas para usar', description: 'Rotina, o que eu quero, emoções e escola — é só imprimir.', value: '' },
    { src: '/images/modulo-5.webp', alt: 'Alfabeto manual em Libras', label: 'Libras', ratio: '1:1' as const, eyebrow: 'Bônus 02', title: 'Alfabeto manual em Libras', description: 'As 27 configurações de mão descritas em palavras, para praticar e soletrar nomes.', value: '' },
    { src: '/images/modulo-6.webp', alt: 'Checklist da semana', label: 'Checklist', ratio: '1:1' as const, eyebrow: 'Bônus 03', title: 'Checklist da primeira semana', description: 'O passo a passo dos primeiros dias para o kit sair da gaveta e entrar na rotina.', value: '' },
  ],
  offersSection: {
    title: 'Escolha sua oferta',
    paymentSecurityImage: '/images/metodos-pagamento-seguranca.svg',
    paymentSecurityAlt: 'Métodos de pagamento e selos de compra segura',
  },
  offers: {
    simple: {
      title: 'Kit Essencial',
      items: ['Guia rápido de uso', '120 cards essenciais (necessidades, rotina e emoções)', 'Acesso Vitalício'],
      previousPrice: '', installmentCount: 0, installmentValue: '', cashValue: 'R$ 9,90 à vista no Pix', ctaLabel: 'QUERO O ESSENCIAL',
    },
    complete: {
      badge: 'Mais Completo', title: 'Kit Completo',
      items: [
        { label: '320 cards em 8 categorias' },
        { label: 'Apostila completa (17 páginas)' },
        { label: '4 pranchas prontas' },
        { label: 'Alfabeto manual em Libras' },
        { label: 'Acesso Vitalício' },
      ],
      previousPrice: '', installmentCount: 0, installmentValue: '', cashValue: 'R$ 19,90 à vista no Pix', ctaLabel: 'QUERO O COMPLETO',
    },
    popup: {
      eyebrow: 'Espere! Não saia ainda...',
      message: 'Você escolheu o Kit Essencial. Por só R$ 10 a mais, leve o Kit Completo com 320 cards, apostila completa, pranchas e alfabeto em Libras:',
      title: 'Kit Completo', previousPrice: '', installmentCount: 0, installmentValue: '', cashValue: 'R$ 19,90 à vista no Pix',
      ctaLabel: 'QUERO O COMPLETO', secondaryLabel: 'FICAR COM O ESSENCIAL',
    },
  },
  guarantee: {
    image: '/images/selo-garantia-7-dias.svg',
    imageAlt: 'Selo de garantia de 7 dias',
    days: 7,
    title: '7 dias de garantia',
    body: 'Se dentro do prazo de garantia você concluir que o produto não atendeu às suas expectativas, basta solicitar o reembolso. Devolveremos 100% do seu dinheiro, sem burocracia.',
  },
  faqSection: { title: 'Perguntas frequentes' },
  faq: [
    { question: 'Como recebo o kit?', answer: 'Após o pagamento, você acessa os arquivos em PDF na área de membros e pode baixar e imprimir quantas vezes quiser.' },
    { question: 'Preciso saber Libras?', answer: 'Não. A apostila explica como começar do zero e traz o alfabeto manual descrito em palavras. Para aprender Libras de verdade, recomendamos cursos com professores surdos.' },
    { question: 'Serve para qual idade?', answer: 'Os cards atendem crianças e pessoas que se comunicam melhor com imagens, em casa, na escola ou no consultório. Você escolhe as categorias do momento.' },
    { question: 'Isso substitui terapia?', answer: 'Não. É uma ferramenta prática de apoio à comunicação e não substitui fonoaudiólogo nem a equipe que acompanha a criança.' },
    { question: 'Como pago?', answer: 'Pagamento único no Pix, com acesso vitalício e garantia de 7 dias.' },
  ],
  footer: { brand: 'Fala Comigo', copyright: '© 2026 Fala Comigo' },
}
