export interface Department {
  id: string;
  number: string;
  name: string;
  slug: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  route: string;
  name: string;
  shortTitle: string;
  category: string;
  categorySlug: string;
  price: number;
  compareAt: number;
  discountPercent: number;
  image: string;
  imageAlt: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
  shortDescription: string;
  hasLanding: boolean;
}

export interface TrustMarqueeItem {
  id: string;
  label: string;
}

export interface HomeReview {
  id: string;
  author: string;
  location: string;
  productName: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'dept-1',
    number: '01',
    name: 'Casa e Limpeza',
    slug: 'casa-e-limpeza',
    description: 'Soluções eficazes para juntas, humidade e organização doméstica.',
  },
  {
    id: 'dept-2',
    number: '02',
    name: 'Para ela',
    slug: 'para-ela',
    description: 'Acessórios práticos, conforto diário e cuidado pensado ao detalhe.',
  },
  {
    id: 'dept-3',
    number: '03',
    name: 'Sementes',
    slug: 'sementes',
    description: 'Variedades selecionadas para horta urbana, varanda e jardim.',
  },
  {
    id: 'dept-4',
    number: '04',
    name: 'Jardinagem',
    slug: 'jardinagem',
    description: 'Ferramentas leves, rega inteligente e manutenção exterior.',
  },
  {
    id: 'dept-5',
    number: '05',
    name: 'Cuidados Pessoais',
    slug: 'cuidados-pessoais',
    description: 'Rotinas de bem-estar, higiene e alívio no conforto de casa.',
  },
  {
    id: 'dept-6',
    number: '06',
    name: 'Tecnologia',
    slug: 'tecnologia',
    description: 'Dispositivos úteis, conectividade simples e acessórios do dia a dia.',
  },
  {
    id: 'dept-7',
    number: '07',
    name: 'Para o seu veículo',
    slug: 'para-o-seu-veiculo',
    description: 'Limpeza automóvel, segurança e organização em viagem.',
  },
  {
    id: 'dept-8',
    number: '08',
    name: 'Calçado Ortopédico',
    slug: 'calcado-ortopedico',
    description: 'Apoio plantar anatómico para caminhar com mais leveza.',
  },
  {
    id: 'dept-9',
    number: '09',
    name: 'Para o seu animal',
    slug: 'para-o-seu-animal',
    description: 'Higiene, conforto e acessórios práticos para cães e gatos.',
  },
  {
    id: 'dept-10',
    number: '10',
    name: 'Infantil',
    slug: 'infantil',
    description: 'Produtos seguros, funcionais e resistentes para os mais novos.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'byemold',
    slug: 'byemold',
    route: '/byemold',
    name: 'Gel ByeMold 100 ml — Removedor de Bolor e Fungos',
    shortTitle: 'Gel ByeMold 100 ml',
    category: 'Casa e Limpeza',
    categorySlug: 'casa-e-limpeza',
    price: 29.99,
    compareAt: 39.99,
    discountPercent: 25,
    image: '/images/original/byemold/byemold-1.webp',
    imageAlt: 'Gel ByeMold 100 ml para remoção de bolor em juntas e silicone',
    rating: 4.9,
    reviewsCount: 148,
    badge: 'Mais vendido',
    shortDescription:
      'Gel concentrado de aplicação precisa que elimina manchas escuras de bolor em juntas, silicone e azulejos sem escorrer.',
    hasLanding: true,
  },
  {
    id: 'amparo',
    slug: 'amparo',
    route: '/amparo',
    name: 'Amparo™ — Ténis Ortopédicos com Velcro',
    shortTitle: 'Amparo™ Ténis Ortopédicos',
    category: 'Calçado Ortopédico',
    categorySlug: 'calcado-ortopedico',
    price: 36.99,
    compareAt: 49.99,
    discountPercent: 26,
    image: '/images/original/amparo/amparo-1.webp',
    imageAlt: 'Ténis ortopédicos com velcro Amparo™ em camurça macia',
    rating: 4.9,
    reviewsCount: 312,
    badge: 'Conforto diário',
    shortDescription:
      'Ténis em camurça macia com biqueira larga, palmilha ortopédica estabilizadora e fecho prático em velcro (36–41).',
    hasLanding: true,
  },
  {
    id: 'comfybots',
    slug: 'comfybots',
    route: '/comfybots',
    name: 'ComfyBots — Botas de Pele com Forro Polar',
    shortTitle: 'ComfyBots Botas Polares',
    category: 'Calçado Ortopédico',
    categorySlug: 'calcado-ortopedico',
    price: 39.99,
    compareAt: 69.99,
    discountPercent: 43,
    image: '/images/original/comfybots/comfybots-1.webp',
    imageAlt: 'Botas ortopédicas impermeáveis ComfyBots com forro polar',
    rating: 4.8,
    reviewsCount: 1243,
    badge: '-43% Inverno',
    shortDescription:
      'Botas de pele impermeável com forro polar térmico, palmilha ortopédica removível e sola antiderrapante (36–41).',
    hasLanding: true,
  },
  {
    id: 'freshsofa',
    slug: 'freshsofa',
    route: '/freshsofa',
    name: 'FreshSofa — Capa Refrescante Premium para Sofá',
    shortTitle: 'FreshSofa Capa Sofá',
    category: 'Casa e Limpeza',
    categorySlug: 'casa-e-limpeza',
    price: 39.99,
    compareAt: 59.99,
    discountPercent: 33,
    image: '/images/original/freshsofa/freshsofa-1.webp',
    imageAlt: 'Capa protetora acolchoada FreshSofa para sofá de 2, 3 e 4 lugares',
    rating: 4.8,
    reviewsCount: 1267,
    shortDescription:
      'Microfibra refrescante acolchoada de 3 camadas resistente à água, pelos e arranhões para sofás de 2, 3 e 4 lugares.',
    hasLanding: true,
  },
  {
    id: 'noel',
    slug: 'noel',
    route: '/noel',
    name: 'Noel — Árvore de Natal Dobrável Pré-Decorada',
    shortTitle: 'Noel Árvore Dobrável',
    category: 'Casa e Limpeza',
    categorySlug: 'casa-e-limpeza',
    price: 69.99,
    compareAt: 139.99,
    discountPercent: 50,
    image: '/images/original/noel/noel-1.webp',
    imageAlt: 'Árvore de Natal dobrável Noel pré-decorada com 30 bolas',
    rating: 4.8,
    reviewsCount: 1118,
    badge: '-50% Pop-up',
    shortDescription:
      'Árvore pop-up montada em menos de 2 minutos com 30 bolas incluídas, 3 estilos e dobragem plana (150 cm ou 180 cm).',
    hasLanding: true,
  },
  {
    id: 'artbundle',
    slug: 'artbundle',
    route: '/artbundle',
    name: 'ArtBundle — Marcadores Pincel de Tinta Acrílica',
    shortTitle: 'ArtBundle Marcadores Acrílicos',
    category: 'Infantil',
    categorySlug: 'infantil',
    price: 32.99,
    compareAt: 42.99,
    discountPercent: 23,
    image: '/images/original/artbundle/artbundle-1.jpg',
    imageAlt: 'Estojo de marcadores pincel de tinta acrílica ArtBundle',
    rating: 4.8,
    reviewsCount: 1267,
    badge: 'Certificado EN71',
    shortDescription:
      'Marcadores acrílicos Free-Ink com ponta pincel flexível (0,5–4 mm), não tóxicos e multissuperfície em estojos de 12 a 72.',
    hasLanding: true,
  },
  {
    id: 'mandaled',
    slug: 'mandaled',
    route: '/mandaled',
    name: 'MandaLed — Lâmpada Solar com Efeito Mandala',
    shortTitle: 'MandaLed Lâmpada Solar',
    category: 'Jardinagem',
    categorySlug: 'jardinagem',
    price: 29.99,
    compareAt: 39.99,
    discountPercent: 25,
    image: '/images/original/mandaled/mandaled-1.jpg',
    imageAlt: 'Lâmpada solar exterior MandaLed com projeção em mandala',
    rating: 4.8,
    reviewsCount: 1210,
    shortDescription:
      'Candeeiro solar sem fios com proteção IP65, sensor crepuscular automático e até 12 horas de projeção geométrica.',
    hasLanding: true,
  },
  {
    id: 'crystalserum',
    slug: 'crystalserum',
    route: '/crystalserum',
    name: 'CrystalSerum — Revestimento Cerâmico Avançado 9H',
    shortTitle: 'CrystalSerum Cerâmico 9H',
    category: 'Para o seu veículo',
    categorySlug: 'para-o-seu-veiculo',
    price: 29.99,
    compareAt: 39.99,
    discountPercent: 25,
    image: '/images/original/crystalserum/crystalserum-1.jpg',
    imageAlt: 'Frasco de revestimento nanocerâmico CrystalSerum 100 ml',
    rating: 4.8,
    reviewsCount: 1180,
    shortDescription:
      'Nanocerâmica SiO₂ de 100 ml com brilho espelhado, efeito hidrofóbico e proteção 9H até 12 meses para carroçaria e jantes.',
    hasLanding: true,
  },
  {
    id: 'eyeprint',
    slug: 'eyeprint',
    route: '/eyeprint',
    name: 'EyePrint™ — Eyeliner Carimbo Perfeito Instantâneo',
    shortTitle: 'EyePrint™ Eyeliner',
    category: 'Para ela',
    categorySlug: 'para-ela',
    price: 29.99,
    compareAt: 39.99,
    discountPercent: 25,
    image: '/images/original/eyeprint/eyeprint-1.webp',
    imageAlt: 'Caneta dupla eyeliner com carimbo EyePrint™ à prova de água',
    rating: 4.8,
    reviewsCount: 1236,
    badge: '3 seg por olho',
    shortDescription:
      'Eyeliner duplo com carimbo simétrico esquerdo e direito, preto intenso à prova de água e secagem rápida.',
    hasLanding: true,
  },
  {
    id: 'buzzoff',
    slug: 'buzzoff',
    route: '/buzzoff',
    name: 'BuzzOff™ — Repelente Elétrico de Pragas Domésticas',
    shortTitle: 'BuzzOff™ Repelente',
    category: 'Casa e Limpeza',
    categorySlug: 'casa-e-limpeza',
    price: 27.99,
    compareAt: 39.99,
    discountPercent: 30,
    image: '/images/original/buzzoff/buzzoff-1.webp',
    imageAlt: 'Repelente ultrassónico elétrico BuzzOff™ sem químicos',
    rating: 4.8,
    reviewsCount: 1178,
    shortDescription:
      'Repelente ultrassónico silencioso (22–65 kHz) com alcance até 120 m², sem químicos e seguro para crianças e animais.',
    hasLanding: true,
  },
  {
    id: 'aubry',
    slug: 'aubry',
    route: '/aubry',
    name: 'Aubry — Sementes de Aubrieta «O Manto de Deus»',
    shortTitle: 'Aubry Sementes Roxas',
    category: 'Sementes',
    categorySlug: 'sementes',
    price: 24.99,
    compareAt: 34.99,
    discountPercent: 29,
    image: '/images/original/aubry/aubry-1.webp',
    imageAlt: 'Flores perenes roxas das sementes Aubry sobre jardim de pedras',
    rating: 4.9,
    reviewsCount: 540,
    badge: 'Floração perene',
    shortDescription:
      'Sementes perenes tapizantes de cor roxa uniforme resistentes ao sol e terrenos rochosos para muros e taludes.',
    hasLanding: true,
  },
  {
    id: 'loom',
    slug: 'loom',
    route: '/loom',
    name: 'Loom — Painel Luminoso Inteligente para Leitura',
    shortTitle: 'Loom Painel Leitura',
    category: 'Tecnologia',
    categorySlug: 'tecnologia',
    price: 32.99,
    compareAt: 42.99,
    discountPercent: 23,
    image: '/images/original/loom/loom-1.jpg',
    imageAlt: 'Painel luminoso transparente Loom pousado sobre página de livro',
    rating: 4.8,
    reviewsCount: 1352,
    shortDescription:
      'Acrílico ótico sem cintilação que ilumina apenas a página do livro com luz quente regulável e bateria USB-C.',
    hasLanding: true,
  },
  {
    id: 'core',
    slug: 'core',
    route: '/core',
    name: 'Core™ — Almofada de Descompressão Ortopédica',
    shortTitle: 'Core™ Almofada Ortopédica',
    category: 'Cuidados Pessoais',
    categorySlug: 'cuidados-pessoais',
    price: 39.99,
    compareAt: 59.99,
    discountPercent: 33,
    image: '/images/original/core/core-1.jpg',
    imageAlt: 'Almofada ortopédica Core™ em espuma viscoelástica AeroTech',
    rating: 4.8,
    reviewsCount: 1243,
    shortDescription:
      'Espuma viscoelástica AeroTech com recorte para descompressão do cóccix, postura lombar e capa 3D lavável.',
    hasLanding: true,
  },
  {
    id: 'barkstop',
    slug: 'barkstop',
    route: '/barkstop',
    name: 'BarkStop — Dispositivo Tranquilizador Antilatidos',
    shortTitle: 'BarkStop Antilatidos',
    category: 'Para o seu animal',
    categorySlug: 'para-o-seu-animal',
    price: 34.99,
    compareAt: 54.99,
    discountPercent: 36,
    image: '/images/original/barkstop/barkstop-1.webp',
    imageAlt: 'Dispositivo ultrassónico portátil antilatidos BarkStop',
    rating: 4.8,
    reviewsCount: 1184,
    shortDescription:
      'Treino gentil com ondas ultrassónicas 100% inofensivas, 90 g de peso, lanterna LED e até 12 dias de bateria USB.',
    hasLanding: true,
  },
  {
    id: 'cutterpro',
    slug: 'cutterpro',
    route: '/cutterpro',
    name: 'CutterPro — Cortador de Precisão para Berbequim',
    shortTitle: 'CutterPro Cortador Metal',
    category: 'Casa e Limpeza',
    categorySlug: 'casa-e-limpeza',
    price: 34.99,
    compareAt: 54.99,
    discountPercent: 36,
    image: '/images/original/cutterpro/cutterpro-1.webp',
    imageAlt: 'Cortador metálico de dupla roda CutterPro para berbequim',
    rating: 4.8,
    reviewsCount: 1267,
    shortDescription:
      'Acessório de dupla roda em aço temperado para berbequim elétrico que corta ferro, aço, cobre, alumínio e cartão.',
    hasLanding: true,
  },
  {
    id: 'drayvortex',
    slug: 'drayvortex',
    route: '/drayvortex',
    name: 'DrayVortex — Escova Elétrica Desincrustante Sem Fios',
    shortTitle: 'DrayVortex Escova Elétrica',
    category: 'Casa e Limpeza',
    categorySlug: 'casa-e-limpeza',
    price: 49.99,
    compareAt: 79.99,
    discountPercent: 38,
    image: '/images/original/drayvortex/drayvortex-1.webp',
    imageAlt: 'Escova elétrica rotativa sem fios DrayVortex com cabeças',
    rating: 4.8,
    reviewsCount: 1380,
    badge: '90 min autonomia',
    shortDescription:
      'Escova rotativa sem fios com motor de alto binário, cabeças intercambiáveis em nylon e até 90 min de bateria USB.',
    hasLanding: true,
  },
  {
    id: 'brasa',
    slug: 'brasa',
    route: '/brasa',
    name: 'Brasa — Churrasqueira Sem Fumo Compacta para Interior e Exterior',
    shortTitle: 'Brasa Churrasqueira',
    category: 'Casa e Limpeza',
    categorySlug: 'casa-e-limpeza',
    price: 39.99,
    compareAt: 59.99,
    discountPercent: 33,
    image: '/images/original/brasa/brasa-1.webp',
    imageAlt: 'Churrasqueira portátil sem fumo Brasa com grelha em inox',
    rating: 4.8,
    reviewsCount: 1210,
    shortDescription:
      'Grelhador de mesa compacto para 2–5 pessoas com redução de fumo, grelha em inox, pegas em madeira e peças desmontáveis.',
    hasLanding: true,
  },
];

export const TRUST_MARQUEE_ITEMS: TrustMarqueeItem[] = [
  { id: 'tm-1', label: 'Envio grátis em Portugal (48–72 h)' },
  { id: 'tm-2', label: 'Pagamento na entrega disponível' },
  { id: 'tm-3', label: 'MB WAY, Multibanco e Cartão' },
  { id: 'tm-4', label: '30 dias para experimentar sem risco' },
  { id: 'tm-5', label: 'Apoio ao cliente em Português de Portugal' },
];

export const HOME_REVIEWS: HomeReview[] = [
  {
    id: 'hr-1',
    author: 'Rita Carvalho',
    location: 'Lisboa',
    productName: 'Gel ByeMold 100 ml',
    rating: 5,
    quote:
      'As juntas do poliban estavam pretas há meses e nada resultava. Apliquei à noite, passei água de manhã e ficaram brancas sem esforço.',
  },
  {
    id: 'hr-2',
    author: 'Nuno Almeida',
    location: 'Porto',
    productName: 'Pack 2 × Gel ByeMold',
    rating: 5,
    quote:
      'Chegou em dois dias úteis e paguei na entrega sem complicações. O formato em gel faz toda a diferença nas zonas verticais.',
  },
  {
    id: 'hr-3',
    author: 'Mariana Lopes',
    location: 'Braga',
    productName: 'Gel ByeMold 100 ml',
    rating: 5,
    quote:
      'Muito prático de aplicar junto ao lava-louça e às janelas onde aparece condensação no inverno. Recomendo sem hesitar.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'hfaq-1',
    question: 'Quais são os métodos de pagamento disponíveis na Nívora-PT?',
    answer:
      'Pode escolher entre Pagamento na entrega (à cobrança diretamente ao estafeta), MB WAY, Referência Multibanco ou Cartão bancário. Tudo de forma simples e transparente, sem taxas escondidas.',
  },
  {
    id: 'hfaq-2',
    question: 'Quanto tempo demora a entrega em Portugal Continental e Ilhas?',
    answer:
      'As encomendas confirmadas em dias úteis são expedidas em 24 horas e entregues entre 48 e 72 horas úteis em Portugal Continental. Para Madeira e Açores, o prazo habitual é de 4 a 6 dias úteis.',
  },
  {
    id: 'hfaq-3',
    question: 'O envio tem custos adicionais?',
    answer:
      'Não. Nesta proposta todos os artigos incluem envio gratuito para Portugal Continental, independentemente de pagar na entrega ou por MB WAY.',
  },
  {
    id: 'hfaq-4',
    question: 'Como funciona a garantia de 30 dias para experimentar?',
    answer:
      'Se o artigo chegar danificado ou não corresponder ao esperado, dispõe de 30 dias após a receção para contactar o nosso apoio ao cliente e solicitar troca ou reembolso.',
  },
  {
    id: 'hfaq-5',
    question: 'Preciso de criar conta para fazer uma encomenda?',
    answer:
      'Não precisa de registo prévio. Basta adicionar o artigo ao carrinho, indicar o seu nome, telemóvel e morada completa em Portugal e confirmar o pedido em menos de um minuto.',
  },
];

export function getDepartmentBySlug(slug: string): Department | undefined {
  return DEPARTMENTS.find((dept) => dept.slug === slug);
}
