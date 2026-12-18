import type { ProductLandingConfig } from './landingTypes';

export const BYEMOLD_LANDING: ProductLandingConfig = {
  slug: 'byemold',
  route: '/byemold',
  name: 'Gel ByeMold 100 ml — Removedor de Bolor e Fungos',
  shortName: 'Gel ByeMold 100 ml',
  faqTitle: 'Perguntas frequentes sobre o Gel ByeMold 100 ml',
  tagline: 'Fórmula em gel concentrado para juntas, silicone, azulejos e cantos húmidos.',
  badge: 'Mais vendido · Casa e Limpeza',
  category: 'Casa e Limpeza',
  categorySlug: 'casa-e-limpeza',
  theme: {
    accent: '#153A75',
    accentHover: '#0F2A56',
    accentSoft: '#EFF6FF',
    pastelBg: '#EAF6FC',
    borderAccent: '#93C5FD',
  },
  hero: {
    eyebrow: 'Casa e Limpeza · Fórmula em Gel de Alta Aderência',
    title: 'Elimine o bolor persistente sem esfregar nem desperdiçar produto',
    subtitle:
      'O Gel ByeMold de 100 ml adere exatamente às juntas verticais, borrachas e cantos de silicone onde os sprays líquidos escorrem. Aplique, deixe atuar e passe por água.',
    rating: 4.9,
    reviewsCount: 148,
    gallery: [
      {
        src: '/images/original/byemold/byemold-1.webp',
        alt: 'Frasco aplicador de Gel ByeMold 100 ml (3.38 fl.oz)',
        label: 'Gel ByeMold 100 ml',
      },
      {
        src: '/images/original/byemold/byemold-2.webp',
        alt: 'Resultado antes e depois em juntas de silicone com bolor',
        label: 'Antes e depois visível',
      },
      {
        src: '/images/original/byemold/byemold-3.webp',
        alt: 'Bico de precisão a aplicar gel em juntas de casa de banho',
        label: 'Aplicação precisa',
      },
      {
        src: '/images/original/byemold/byemold-4.webp',
        alt: 'Aplicação versátil em casa de banho, cozinha e janelas',
        label: 'Multissuperfícies',
      },
      {
        src: '/images/original/byemold/byemold-5.webp',
        alt: 'Tempo de atuação do gel em silicone escurecido',
        label: 'Ação concentrada',
      },
      {
        src: '/images/original/byemold/byemold-6.webp',
        alt: 'Superfície limpa e renovada após enxaguar com água',
        label: 'Acabamento limpo',
      },
    ],
    highlights: [
      'Gel espesso que não escorre em paredes nem cantos verticais',
      'Bico fino dosador para juntas, silicone e borrachas difíceis',
      'Frasco de 100 ml (3.38 fl.oz) de elevado rendimento',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packs: [
    {
      id: 'pack-1',
      title: '1 unidade · 100 ml',
      subtitle: 'Ideal para uma casa de banho ou manutenção pontual',
      units: 1,
      price: 29.99,
      compareAt: 39.99,
      discountLabel: '-25%',
      savingsLabel: 'Poupe 10,00 €',
      image: '/images/original/byemold/byemold-1.webp',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 unidades · 200 ml no total',
      subtitle: 'Recomendado para casa de banho, cozinha e borrachas da máquina',
      badge: 'Melhor valor · 2.ª unidade com desconto',
      units: 2,
      price: 39.99,
      compareAt: 79.98,
      discountLabel: '-50%',
      savingsLabel: 'Poupe 39,99 €',
      image: '/images/original/byemold/byemold-1.webp',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'story-1',
      eyebrow: '01 · Ação Profunda',
      title: 'Limpeza profunda visível desde a primeira aplicação',
      htmlBody:
        'As manchas escuras de humidade incrustam-se nos poros do silicone e nas juntas dos azulejos, onde os produtos comuns apenas clareiam à superfície. A textura concentrada do <strong>Gel ByeMold 100 ml</strong> mantém o princípio ativo em contacto contínuo com a mancha, atuando em profundidade <strong>sem necessidade de esfregar com força</strong>.',
      image: '/images/original/byemold/byemold-2.webp',
      imageAlt: 'Comparação antes e depois em juntas de silicone tratadas com Gel ByeMold',
      highlights: [
        'Penetra nos poros do silicone e argamassa',
        'Ajuda a devolver a cor original às juntas',
        'Resultados visíveis após 3 a 5 horas de atuação',
      ],
    },
    {
      id: 'story-2',
      eyebrow: '02 · Precisão Sem Desperdício',
      title: 'Aplicação de precisão sem escorrer nem desperdiçar',
      htmlBody:
        'Ao contrário dos pulverizadores líquidos que escorrem logo após aplicar e libertam névoa no ar, o <strong>bico aplicador fino</strong> permite desenhar um cordão uniforme exatamente sobre o silicone, rodapés ou borrachas. Cada gota fica no sítio certo durante horas, aumentando o rendimento de cada frasco de <strong>100 ml (3.38 fl.oz)</strong>.',
      image: '/images/original/byemold/byemold-3.webp',
      imageAlt: 'Aplicação com bico de precisão do Gel ByeMold numa junta vertical',
      highlights: [
        'Consistência em gel estável em superfícies verticais',
        'Zero salpicos nem desperdício de produto',
        'Aplicador estreito para cantos de difícil acesso',
      ],
    },
    {
      id: 'story-3',
      eyebrow: '03 · Uso Versátil em Casa',
      title: 'Versatilidade total para casa de banho e cozinha',
      htmlBody:
        'Ideal para <strong>cabines de duche, banheiras, juntas de azulejo, bancadas de cozinha, borracha da máquina de lavar roupa</strong> e caixilhos de janelas com condensação. Uma solução prática para manter toda a casa protegida contra a humidade recorrente do inverno.',
      image: '/images/original/byemold/byemold-4.webp',
      imageAlt: 'Zonas de aplicação do Gel ByeMold na casa de banho e cozinha',
      highlights: [
        'Seguro para cerâmica, vidro, silicone e acrílico',
        'Prático para janelas, lava-louças e máquinas de lavar',
        'Conservação prolongada com tampa de fecho hermético',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Modo de utilização',
    title: 'Três passos simples para juntas impecáveis',
    subtitle: 'Sem ferramentas especiais nem esforço físico. Basta aplicar, aguardar e enxaguar.',
    steps: [
      {
        stepNumber: '01',
        title: 'Seque a zona e aplique o gel',
        description:
          'Passe um pano seco sobre o silicone ou junta para retirar a humidade superficial. De seguida, aplique uma linha contínua de Gel ByeMold diretamente sobre as manchas escuras.',
        durationLabel: '1 min',
        image: '/images/original/byemold/byemold-1.webp',
        imageAlt: 'Aplicação do Gel ByeMold diretamente sobre a junta seca',
      },
      {
        stepNumber: '02',
        title: 'Deixe atuar em contacto direto',
        description:
          'Deixe o gel atuar entre 3 a 5 horas (ou durante a noite em manchas antigas). Como não escorre, continua ativo enquanto faz a sua rotina habitual.',
        durationLabel: '3 a 5 h',
        image: '/images/original/byemold/byemold-5.webp',
        imageAlt: 'Gel ByeMold a atuar de forma uniforme sobre a mancha de bolor',
      },
      {
        stepNumber: '03',
        title: 'Enxague com água ou passe um pano húmido',
        description:
          'Retire os resíduos com água corrente ou um pano húmido e ventile a divisão. Se alguma mancha mais antiga persistir, repita uma segunda aplicação localizada.',
        durationLabel: '1 min',
        image: '/images/original/byemold/byemold-6.webp',
        imageAlt: 'Resultado final limpo após enxaguar o Gel ByeMold',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Características',
    subtitle: 'Informação exata do produto entregue em sua casa.',
    items: [
      { label: 'Conteúdo líquido', value: '100 ml (3.38 fl.oz)' },
      { label: 'Formato', value: 'Gel concentrado de alta aderência' },
      { label: 'Aplicador', value: 'Bico de precisão com tampa de segurança' },
      { label: 'Superfícies indicadas', value: 'Silicone, juntas de azulejo, cerâmica, vidro e borrachas' },
      { label: 'Tempo de atuação', value: '3 a 5 horas (até 8 h em manchas antigas)' },
      { label: 'Conservação', value: 'Guardar em local fresco, seco e fora do alcance de crianças' },
    ],
    includedInBox: [
      '1 × ou 2 × Frasco Gel ByeMold 100 ml (3.38 fl.oz) conforme o pack escolhido',
      'Bico aplicador de precisão integrado',
      'Instruções de utilização e segurança em Português',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'O que dizem os clientes que já experimentaram',
    averageRating: 4.9,
    totalReviews: 148,
    reviews: [
      {
        id: 'rev-1',
        author: 'Rita Carvalho',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 4 dias',
        verifiedPack: 'Pack 2 × Gel ByeMold 100 ml',
        title: 'Resultado incrível no silicone do duche',
        body: 'Vivo numa zona com muita humidade e o silicone da cabine já tinha manchas que nem com lixívia saíam. Deixei o gel durante a noite e de manhã estava praticamente novo.',
      },
      {
        id: 'rev-2',
        author: 'Nuno Almeida',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '1 × Gel ByeMold 100 ml',
        title: 'Não escorre e rende bastante',
        body: 'O melhor é mesmo não escorrer pelos azulejos abaixo. Apliquei nas janelas do quarto e na borracha da máquina de lavar roupa e ainda sobrou meio frasco.',
      },
      {
        id: 'rev-3',
        author: 'Mariana Lopes',
        location: 'Braga',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: 'Pack 2 × Gel ByeMold 100 ml',
        title: 'Entrega rápida e pagamento na entrega',
        body: 'Encomendei o pack de dois frascos com pagamento na entrega para experimentar sem receios. Chegou em 48 horas e funcionou logo à primeira na casa de banho.',
      },
      {
        id: 'rev-4',
        author: 'Pedro Ferreira',
        location: 'Aveiro',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '1 × Gel ByeMold 100 ml',
        title: 'Muito prático nas juntas da cozinha',
        body: 'Fácil de aplicar mesmo nos cantos atrás da torneira. Numa zona muito antiga precisei de repetir uma segunda vez, mas saiu tudo sem estragar o silicone.',
      },
    ],
  },
  faqs: [
    {
      id: 'bm-faq-1',
      question: 'Qual é a capacidade real de cada frasco de ByeMold?',
      answer:
        'Cada frasco contém 100 ml (3.38 fl.oz) de gel concentrado. Como é aplicado diretamente em fio fino apenas sobre as juntas e zonas afetadas, um frasco rende para várias aplicações em casa de banho e cozinha.',
    },
    {
      id: 'bm-faq-2',
      question: 'Quanto tempo devo deixar o gel atuar?',
      answer:
        'Para manchas recentes recomendamos entre 3 e 5 horas. Em juntas muito antigas ou escurecidas há bastante tempo, pode aplicar à noite antes de dormir e enxaguar na manhã seguinte.',
    },
    {
      id: 'bm-faq-3',
      question: 'Posso usar na borracha da máquina de lavar roupa e nas janelas?',
      answer:
        'Sim. O Gel ByeMold é adequado para borrachas de vedação de máquinas de lavar, caixilhos de janelas em alumínio ou PVC, silicone de banheiras, juntas de azulejos e lavatórios.',
    },
    {
      id: 'bm-faq-4',
      question: 'Tem cheiro intenso? Que cuidados devo ter durante a aplicação?',
      answer:
        'Por ser um gel espesso e sem aerossol, reduz significativamente a dispersão no ar face a sprays comuns. Ainda assim, recomendamos arejar a divisão durante e após a aplicação e usar luvas se tiver pele sensível.',
    },
    {
      id: 'bm-faq-5',
      question: 'Posso pagar apenas quando receber a encomenda em casa?',
      answer:
        'Sim. Pode selecionar Pagamento na entrega diretamente no carrinho, ou pagar no momento por MB WAY, Multibanco ou Cartão, sempre com envio gratuito em Portugal (48–72 h úteis).',
    },
  ],
};
