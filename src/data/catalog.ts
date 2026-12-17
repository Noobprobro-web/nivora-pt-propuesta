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
