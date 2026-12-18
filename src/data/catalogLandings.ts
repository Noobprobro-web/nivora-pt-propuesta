import type { ProductLandingConfig } from './landingTypes';

const AMPARO_LANDING: ProductLandingConfig = {
  slug: 'amparo',
  route: '/amparo',
  name: 'Amparo™ — Ténis Ortopédicos com Velcro',
  shortName: 'Amparo™ Ténis Ortopédicos',
  faqTitle: 'Perguntas frequentes sobre os ténis Amparo™',
  tagline: 'Conforto ergonómico, biqueira larga e fecho em velcro para caminhar sem dores.',
  badge: 'Conforto Diário · Calçado Ortopédico',
  category: 'Calçado Ortopédico',
  categorySlug: 'calcado-ortopedico',
  theme: {
    accent: '#18181B',
    accentHover: '#09090B',
    accentSoft: '#F4F4F5',
    pastelBg: '#F5F2EE',
    borderAccent: '#D4D4D8',
  },
  hero: {
    eyebrow: 'Calçado Ortopédico · Ajuste Amplo com Velcro',
    title: 'Caminhe o dia inteiro com apoio anatómico e zero pressão nos pés',
    subtitle:
      'Os Amparo™ combinam camurça macia, biqueira larga e palmilha ortopédica estabilizadora com fecho prático em velcro — ideais para pés sensíveis, largos ou com tendência a inchar.',
    rating: 4.9,
    reviewsCount: 312,
    gallery: [
      {
        src: '/images/original/amparo/amparo-1.webp',
        alt: 'Amparo™ Ténis Ortopédicos com Velcro em vista principal',
        label: 'Vista principal',
      },
      {
        src: '/images/original/amparo/amparo-2.webp',
        alt: 'Apoio plantar e cunha ortopédica dos ténis Amparo™',
        label: 'Cunha ortopédica',
      },
      {
        src: '/images/original/amparo/amparo-3.webp',
        alt: 'Acabamento em camurça macia e respirável Amparo™',
        label: 'Camurça macia',
      },
      {
        src: '/images/original/amparo/amparo-4.webp',
        alt: 'Sola antiderrapante e fecho em velcro dos ténis Amparo™',
        label: 'Fecho prático',
      },
      {
        src: '/images/original/amparo/amparo-5.avif',
        alt: 'Pormenor da forma larga e confortável dos Amparo™',
        label: 'Biqueira larga',
      },
    ],
    highlights: [
      'Sola com cunha ortopédica estável que distribui o peso uniformemente',
      'Biqueira larga e fecho em velcro adaptável a pés largos ou inchados',
      'Palmilha ortopédica incluída com tecido respirável e costuras reforçadas',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  price: 36.99,
  compareAt: 49.99,
  packs: [],
  variants: [
    {
      id: 'cor',
      label: 'Cor',
      type: 'swatch',
      options: [
        { id: 'preto', label: 'Preto', swatchHex: '#18181B' },
        { id: 'cinzento', label: 'Cinzento', swatchHex: '#71717A' },
        { id: 'castanho', label: 'Castanho', swatchHex: '#6F4E37' },
      ],
    },
    {
      id: 'tamanho',
      label: 'Tamanho',
      type: 'pills',
      options: [
        { id: '36', label: '36' },
        { id: '37', label: '37' },
        { id: '38', label: '38' },
        { id: '39', label: '39' },
        { id: '40', label: '40' },
        { id: '41', label: '41' },
      ],
    },
  ],
  storyBlocks: [
    {
      id: 'amparo-story-1',
      eyebrow: '01 · Tecnologia Ortopédica',
      title: 'Apoio anatómico pensado para quem passa horas de pé',
      htmlBody:
        'A sola dos <strong>Amparo™</strong> integra um suporte anatómico que estabiliza o calcanhar e distribui a carga plantar a cada passada. Em conjunto com a <strong>palmilha ortopédica</strong>, ajuda a melhorar o alinhamento postural e a reduzir a sobrecarga nos joelhos e tornozelos.',
      image: '/images/original/amparo/amparo-2.webp',
      imageAlt: 'Estrutura da cunha ortopédica dos ténis Amparo™',
      highlights: [
        'Cunha ergonómica que absorve o impacto ao pisar',
        'Ajuda a aliviar o cansaço em jornadas longas de pé',
        'Palmilha concebida para melhor distribuição da pressão',
      ],
    },
    {
      id: 'amparo-story-2',
      eyebrow: '02 · Ajuste Amplo Sem Apertos',
      title: 'Camurça macia e velcro regulável em segundos',
      htmlBody:
        'Os pés tendem a dilatar ao final da tarde ou após caminhadas prolongadas. O corte amplo na zona dos dedos evita atritos desagradáveis, enquanto a <strong>tira de velcro</strong> permite ajustar a abertura com um só gesto, sem ter de se baixar para atar atacadores.',
      image: '/images/original/amparo/amparo-3.webp',
      imageAlt: 'Camurça macia e ajuste com velcro dos ténis Amparo™',
      highlights: [
        'Biqueira larga que respeita a anatomia natural do pé',
        'Camurça suave que cede sem criar pontos de pressão',
        'Fecho rápido e firme em velcro para calçar sem esforço',
      ],
    },
    {
      id: 'amparo-story-3',
      eyebrow: '03 · Segurança e Respirabilidade',
      title: 'Passada firme, leveza diária e interior arejado',
      htmlBody:
        'Com sola de tração segura para passeios urbanos ou piso húmido e materiais respiráveis que evitam a acumulação de humidade, os <strong>Amparo™</strong> oferecem estabilidade discreta para usar no trabalho, em recados ou em caminhadas no parque.',
      image: '/images/original/amparo/amparo-4.webp',
      imageAlt: 'Sola antiderrapante e acabamento duradouro Amparo™',
      highlights: [
        'Sola aderente para caminhar com confiança',
        'Construção leve com costuras reforçadas',
        'Forro respirável que mantém o pé fresco',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Como adaptar ao seu pé',
    title: 'Calçar e ajustar em três gestos simples',
    subtitle: 'Sem atacadores nem apertos incómodos — conforto imediato desde o primeiro passo.',
    steps: [
      {
        stepNumber: '01',
        title: 'Abra totalmente a tira de velcro',
        description:
          'A abertura ampla facilita a entrada do pé mesmo quando existe maior sensibilidade no peito do pé ou inchaço.',
        durationLabel: '5 seg',
        image: '/images/original/amparo/amparo-1.webp',
        imageAlt: 'Abertura ampla com velcro nos ténis Amparo™',
      },
      {
        stepNumber: '02',
        title: 'Apoie o calcanhar na palmilha anatómica',
        description:
          'Encaixe o pé até sentir o apoio suave do arco plantar e o espaço livre na zona frontal dos dedos.',
        durationLabel: '5 seg',
        image: '/images/original/amparo/amparo-2.webp',
        imageAlt: 'Encaixe do pé na palmilha ortopédica Amparo™',
      },
      {
        stepNumber: '03',
        title: 'Regule a tensão ideal para o momento',
        description:
          'Feche o velcro à medida do seu conforto; se o pé dilatar ao longo do dia, basta soltar ligeiramente a tira.',
        durationLabel: '5 seg',
        image: '/images/original/amparo/amparo-5.avif',
        imageAlt: 'Ajuste final dos ténis Amparo™ ao pé',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações dos Ténis Amparo™',
    subtitle: 'Materiais leves e construção pensada para o uso diário.',
    items: [
      { label: 'Exterior', value: 'Camurça macia de toque suave e respirável' },
      { label: 'Fecho', value: 'Tira única em velcro de fixação segura' },
      { label: 'Palmilha', value: 'Ortopédica anatómica com suporte do arco plantar' },
      { label: 'Sola', value: 'Cunha estabilizadora com base antiderrapante' },
      { label: 'Cores disponíveis', value: 'Preto, Cinzento e Castanho' },
      { label: 'Tamanhos', value: '36 ao 41 (forma larga e confortável)' },
    ],
    includedInBox: [
      '1 × Par de Ténis Ortopédicos Amparo™ na cor e tamanho selecionados',
      'Palmilhas ortopédicas já instaladas',
      'Garantia de 30 dias para experimentar em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'O que dizem quem já caminha com os Amparo™',
    averageRating: 4.9,
    totalReviews: 312,
    reviews: [
      {
        id: 'amp-rev-1',
        author: 'Maria João Ferreira',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: 'Preto · Tamanho 38',
        title: 'Caminho sem dor nos calcanhares',
        body: 'Trabalho muitas horas de pé e no final do dia mal conseguia andar. Desde que uso os Amparo™ sinto o pé apoiado e sem apertar.',
      },
      {
        id: 'amp-rev-2',
        author: 'Helena Marques',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: 'Castanho · Tamanho 39',
        title: 'O velcro faz toda a diferença',
        body: 'Quando os pés incham ao fim da tarde, basta alargar um pouco a tira de velcro. Muito leves e fáceis de calçar.',
      },
      {
        id: 'amp-rev-3',
        author: 'Conceição Almeida',
        location: 'Coimbra',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: 'Cinzento · Tamanho 37',
        title: 'Comprei para a minha mãe e adorou',
        body: 'A biqueira é mesmo larga e não magoa os dedos. A sola dá muita segurança em passeios na calçada.',
      },
      {
        id: 'amp-rev-4',
        author: 'Patrícia Lopes',
        location: 'Braga',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: 'Preto · Tamanho 40',
        title: 'Excelente apoio para fascite plantar',
        body: 'Nota-se logo a palmilha ortopédica ao calçar. Chegaram em 48 horas com pagamento na entrega.',
      },
    ],
  },
  faqs: [
    {
      id: 'amp-faq-1',
      question: 'São adequados para quem passa muitas horas de pé?',
      answer:
        'Sim. A palmilha ortopédica e a cunha estável distribuem o peso de forma uniforme e reduzem o impacto nas zonas críticas do pé.',
    },
    {
      id: 'amp-faq-2',
      question: 'Servem para pés largos ou que costumam inchar?',
      answer:
        'Sim. A forma tem biqueira larga, camurça flexível sem pontos rígidos e fecho em velcro que se adapta facilmente ao longo do dia.',
    },
    {
      id: 'amp-faq-3',
      question: 'Que tamanho devo escolher?',
      answer:
        'Recomendamos escolher o seu número habitual entre o 36 e o 41. A forma é generosa na zona frontal sem apertar os dedos.',
    },
    {
      id: 'amp-faq-4',
      question: 'O fecho em velcro aguenta bem o uso diário?',
      answer:
        'Sim, a tira de velcro foi desenhada para fixar com firmeza durante toda a caminhada e facilitar o calçar sem necessidade de se baixar.',
    },
    {
      id: 'amp-faq-5',
      question: 'Posso pagar apenas quando receber a encomenda?',
      answer:
        'Sim. Disponibilizamos pagamento na entrega (à cobrança), além de MB WAY, Multibanco e Cartão, sempre com envio gratuito em Portugal.',
    },
  ],
};

const COMFYBOTS_LANDING: ProductLandingConfig = {
  slug: 'comfybots',
  route: '/comfybots',
  name: 'ComfyBots — Botas de Pele com Forro Polar',
  shortName: 'ComfyBots Botas Polares',
  faqTitle: 'Perguntas frequentes sobre as botas ComfyBots',
  tagline: 'Pele impermeável, forro térmico polar e palmilha ortopédica para o inverno.',
  badge: 'Inverno Quente · Calçado Ortopédico',
  category: 'Calçado Ortopédico',
  categorySlug: 'calcado-ortopedico',
  theme: {
    accent: '#7A1C24',
    accentHover: '#5F141B',
    accentSoft: '#FDF2F2',
    pastelBg: '#F8EFEF',
    borderAccent: '#E2B4B8',
  },
  hero: {
    eyebrow: 'Calçado Ortopédico · Proteção Térmica e Impermeável',
    title: 'Pés quentes e secos todo o dia com apoio ortopédico real',
    subtitle:
      'As botas ComfyBots unem exterior em pele impermeável, forro polar macio e palmilha ortopédica amovível — perfeitas para dias frios e chuvosos sem sacrificar a postura.',
    rating: 4.8,
    reviewsCount: 1243,
    gallery: [
      {
        src: '/images/original/comfybots/comfybots-1.webp',
        alt: 'Botas ComfyBots de pele com forro polar em vista principal',
        label: 'Vista principal',
      },
      {
        src: '/images/original/comfybots/comfybots-2.webp',
        alt: 'Interior térmico com forro polar das botas ComfyBots',
        label: 'Forro polar',
      },
      {
        src: '/images/original/comfybots/comfybots-3.webp',
        alt: 'Palmilha ortopédica e sola antiderrapante ComfyBots',
        label: 'Palmilha ortopédica',
      },
      {
        src: '/images/original/comfybots/comfybots-4.webp',
        alt: 'Exterior em pele impermeável resistente à chuva ComfyBots',
        label: 'Pele impermeável',
      },
      {
        src: '/images/original/comfybots/comfybots-5.webp',
        alt: 'Botas ComfyBots calçadas em uso diário urbano',
        label: 'Uso diário',
      },
    ],
    highlights: [
      'Pés quentinhos sem precisar de meias grossas graças ao forro polar',
      'Palmilha ortopédica removível que absorve o impacto a cada passo',
      'Pele exterior impermeável e sola antiderrapante para piso molhado',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  price: 39.99,
  compareAt: 69.99,
  packs: [],
  variants: [
    {
      id: 'cor',
      label: 'Cor',
      type: 'swatch',
      options: [
        { id: 'preto', label: 'Preto', swatchHex: '#18181B' },
        { id: 'vermelho', label: 'Vermelho', swatchHex: '#7A1C24' },
      ],
    },
    {
      id: 'tamanho',
      label: 'Tamanho',
      type: 'pills',
      options: [
        { id: '36', label: '36' },
        { id: '37', label: '37' },
        { id: '38', label: '38' },
        { id: '39', label: '39' },
        { id: '40', label: '40' },
        { id: '41', label: '41' },
      ],
    },
  ],
  storyBlocks: [
    {
      id: 'cb-story-1',
      eyebrow: '01 · Conforto e Postura',
      title: 'Apoio ortopédico que alivia o cansaço ao fim do dia',
      htmlBody:
        'A palmilha ortopédica das <strong>ComfyBots</strong> ajuda a distribuir a pressão plantar de forma equilibrada e amortece o impacto no calcanhar. O corte largo e flexível evita atritos no tornozelo e nos dedos, tornando-as ideais para muitas horas de pé.',
      image: '/images/original/comfybots/comfybots-3.webp',
      imageAlt: 'Palmilha ortopédica e amortecimento das botas ComfyBots',
      highlights: [
        'Palmilha ortopédica removível e arejável',
        'Design largo que não aperta o peito do pé',
        'Cano flexível que não magoa o tornozelo',
      ],
    },
    {
      id: 'cb-story-2',
      eyebrow: '02 · Isolamento Térmico',
      title: 'Forro polar aconchegante sem volume excessivo',
      htmlBody:
        'O interior revestido a <strong>forro polar térmico</strong> retém o calor natural do corpo desde o primeiro momento, dispensando meias demasiado grossas. Mesmo nas manhãs mais frias de inverno, os pés mantêm uma temperatura confortável.',
      image: '/images/original/comfybots/comfybots-2.webp',
      imageAlt: 'Interior acolchoado com forro polar das ComfyBots',
      highlights: [
        'Toque suave e térmico em todo o interior',
        'Fecho lateral prático para calçar rapidamente',
        'Conforto imediato em dias de frio intenso',
      ],
    },
    {
      id: 'cb-story-3',
      eyebrow: '03 · Chuva e Piso Molhado',
      title: 'Pele impermeável e sola aderente para o dia a dia',
      htmlBody:
        'Com exterior em <strong>pele impermeável</strong> e costuras reforçadas, a humidade e a chuva ficam do lado de fora. A sola antiderrapante garante firmeza em passeios molhados, combinando facilmente com calças de ganga ou visual casual de trabalho.',
      image: '/images/original/comfybots/comfybots-4.webp',
      imageAlt: 'Proteção impermeável das botas ComfyBots',
      highlights: [
        'Barreira eficaz contra chuva, vento e salpicos',
        'Sola com relevo antiderrapante para maior tração',
        'Estilo versátil para trabalhar, passear ou viajar',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Guia de medição rápida',
    title: 'Como escolher o tamanho ideal em 3 passos',
    subtitle: 'Meça o pé em casa em menos de um minuto antes de finalizar a encomenda.',
    steps: [
      {
        stepNumber: '01',
        title: 'Calce as meias habituais de inverno',
        description:
          'Vista as meias que costuma usar nesta estação e encoste o calcanhar suavemente a uma parede sobre uma folha de papel.',
        durationLabel: '30 seg',
        image: '/images/original/comfybots/comfybots-2.webp',
        imageAlt: 'Preparação para medir o pé com meias de inverno',
      },
      {
        stepNumber: '02',
        title: 'Marque o dedo mais comprido',
        description:
          'Faça uma marca no papel na extremidade do dedo mais comprido em ambos os pés — utilize como referência o pé de maior comprimento.',
        durationLabel: '30 seg',
        image: '/images/original/comfybots/comfybots-3.webp',
        imageAlt: 'Medição do comprimento do pé para escolha do número',
      },
      {
        stepNumber: '03',
        title: 'Escolha o seu número habitual (36–41)',
        description:
          'O corte das ComfyBots é largo; se estiver entre dois números ou usar palmilhas próprias mais espessas, opte pelo tamanho acima.',
        durationLabel: '10 seg',
        image: '/images/original/comfybots/comfybots-5.webp',
        imageAlt: 'Botas ComfyBots ajustadas perfeitamente aos pés',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Características das Botas ComfyBots',
    subtitle: 'Construção térmica, leve e preparada para o inverno português.',
    items: [
      { label: 'Material exterior', value: 'Pele tratada impermeável com costuras reforçadas' },
      { label: 'Interior', value: 'Forro polar térmico de toque macio' },
      { label: 'Palmilha', value: 'Ortopédica anatómica amovível' },
      { label: 'Sola', value: 'Borracha flexível antiderrapante' },
      { label: 'Sistema de fecho', value: 'Fecho lateral prático para calçar sem esforço' },
      { label: 'Cores e tamanhos', value: 'Preto e Vermelho · Tamanhos 36 a 41' },
    ],
    includedInBox: [
      '1 × Par de Botas ComfyBots na cor e tamanho escolhidos',
      'Palmilhas ortopédicas amovíveis incluídas',
      '30 dias de garantia de satisfação em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Opiniões reais sobre as ComfyBots',
    averageRating: 4.8,
    totalReviews: 1243,
    reviews: [
      {
        id: 'cb-rev-1',
        author: 'Camila Correia',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 2 dias',
        verifiedPack: 'Preto · Tamanho 38',
        title: 'Quentinhas e muito fáceis de calçar',
        body: 'Adorei estas botas. São muito confortáveis graças ao forro polar interior, leves ao caminhar e o fecho lateral torna tudo muito prático.',
      },
      {
        id: 'cb-rev-2',
        author: 'Beatriz Costa',
        location: 'Braga',
        rating: 5,
        dateLabel: 'Há 6 dias',
        verifiedPack: 'Vermelho · Tamanho 37',
        title: 'Não deixam entrar água nos dias de chuva',
        body: 'Tenho usado todos os dias com chuva no Minho e os pés ficam completamente secos e quentes. A sola agarra muito bem.',
      },
      {
        id: 'cb-rev-3',
        author: 'Isabel Tavares',
        location: 'Guarda',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: 'Preto · Tamanho 39',
        title: 'Ótimas para caminhar sem cansaço',
        body: 'Têm espaço suficiente para os dedos e a palmilha ajuda imenso nas dores lombares quando caminho muito.',
      },
      {
        id: 'cb-rev-4',
        author: 'Susana Moreira',
        location: 'Coimbra',
        rating: 4,
        dateLabel: 'Há 2 semanas',
        verifiedPack: 'Vermelho · Tamanho 40',
        title: 'Cor linda e entrega rápida',
        body: 'O tom vermelho escuro é muito elegante e discreto. Chegou em 48 horas úteis e paguei na entrega ao estafeta.',
      },
    ],
  },
  faqs: [
    {
      id: 'cb-faq-1',
      question: 'Que tamanho devo pedir?',
      answer:
        'Se tem a certeza do seu tamanho habitual, encomende esse mesmo número pois o corte é largo. Se hesitar entre dois números ou usar palmilhas próprias, escolha um tamanho acima.',
    },
    {
      id: 'cb-faq-2',
      question: 'Aquecem e isolam mesmo com chuva forte?',
      answer:
        'Sim. O exterior em pele é impermeável com costuras reforçadas e o forro polar interior retém o calor sem necessitar de meias grossas.',
    },
    {
      id: 'cb-faq-3',
      question: 'É possível retirar a palmilha ortopédica?',
      answer:
        'Sim, a palmilha é totalmente amovível para poder arejar ou substituir por uma palmilha ortopédica personalizada.',
    },
    {
      id: 'cb-faq-4',
      question: 'Servem para uso diário na cidade?',
      answer:
        'Perfeitamente. O design discreto combina com calças de ganga ou roupa casual de trabalho, sendo ideais para caminhar, trabalhar ou passear.',
    },
    {
      id: 'cb-faq-5',
      question: 'São confortáveis para ficar muitas horas de pé?',
      answer:
        'Sim. A palmilha ortopédica distribui a pressão plantar e a sola amortece o impacto, reduzindo a fadiga ao final do dia.',
    },
  ],
};

const FRESHSOFA_LANDING: ProductLandingConfig = {
  slug: 'freshsofa',
  route: '/freshsofa',
  name: 'FreshSofa — Capa Refrescante Premium para Sofá',
  shortName: 'FreshSofa Capa Sofá',
  faqTitle: 'Perguntas frequentes sobre a capa FreshSofa',
  tagline: 'Microfibra acolchoada de 3 camadas resistente a líquidos, pelos e arranhões.',
  badge: 'Casa e Animais · Casa e Limpeza',
  category: 'Casa e Limpeza',
  categorySlug: 'casa-e-limpeza',
  theme: {
    accent: '#7C5C43',
    accentHover: '#634834',
    accentSoft: '#FBF7F4',
    pastelBg: '#F6F1EC',
    borderAccent: '#D6C3B3',
  },
  hero: {
    eyebrow: 'Casa e Limpeza · Proteção 3 Camadas para Sofás',
    title: 'Proteja o seu sofá de pelos, manchas e arranhões sem perder o conforto',
    subtitle:
      'A capa FreshSofa combina microfibra refrescante de 3 camadas com tiras elásticas traseiras de fixação firme — ideal para casas com cães, gatos ou crianças.',
    rating: 4.8,
    reviewsCount: 1267,
    gallery: [
      {
        src: '/images/original/freshsofa/freshsofa-1.webp',
        alt: 'Capa FreshSofa aplicada num sofá moderno de sala',
        label: 'Vista na sala',
      },
      {
        src: '/images/original/freshsofa/freshsofa-2.webp',
        alt: 'Proteção contra pelos e arranhões de animais FreshSofa',
        label: 'Ideal para animais',
      },
      {
        src: '/images/original/freshsofa/freshsofa-3.webp',
        alt: 'Tecido resistente à água FreshSofa que retarda líquidos',
        label: 'Resistente à água',
      },
      {
        src: '/images/original/freshsofa/freshsofa-4.webp',
        alt: 'Microfibra refrescante acolchoada de 3 camadas FreshSofa',
        label: '3 camadas',
      },
      {
        src: '/images/original/freshsofa/freshsofa-5.webp',
        alt: 'Capa FreshSofa em tom Bege com abas para os braços',
        label: 'Cor Bege',
      },
    ],
    highlights: [
      'Tecido resistente a líquidos que dá tempo de limpar antes de penetrar',
      'Microfibra acolchoada de 3 camadas fresca ao toque e antirrasgos',
      'Lavável à máquina a 30 °C e fixa com tiras elásticas sem escorregar',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  variants: [
    {
      id: 'cor',
      label: 'Cor',
      type: 'swatch',
      options: [
        { id: 'bege', label: 'Bege', swatchHex: '#D8C7B2' },
        { id: 'castanho', label: 'Castanho', swatchHex: '#7C5C43' },
      ],
    },
  ],
  packsSectionTitle: 'Escolha a medida',
  packs: [
    {
      id: '2-lugares',
      title: '2 Lugares',
      subtitle: 'Largura total do sofá: 140 a 160 cm (inclui cobertura para braços)',
      units: 1,
      price: 39.99,
      compareAt: 59.99,
      discountLabel: '-33%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/freshsofa/freshsofa-1.webp',
      isPopular: false,
    },
    {
      id: '3-lugares',
      title: '3 Lugares',
      subtitle: 'Largura total do sofá: 180 a 210 cm (inclui cobertura para braços)',
      units: 1,
      price: 44.99,
      compareAt: 64.99,
      discountLabel: '-31%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/freshsofa/freshsofa-1.webp',
      isPopular: true,
    },
    {
      id: '4-lugares',
      title: '4 Lugares',
      subtitle: 'Largura total do sofá: 230 a 270 cm (inclui cobertura para braços)',
      units: 1,
      price: 49.99,
      compareAt: 69.99,
      discountLabel: '-29%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/freshsofa/freshsofa-1.webp',
      isPopular: false,
    },
  ],
  storyBlocks: [
    {
      id: 'fs-story-1',
      eyebrow: '01 · Escudo Anti-Animais',
      title: 'Proteção diária contra pelos, unhas e sujidade',
      htmlBody:
        'A estrutura acolchoada de <strong>3 camadas espessas</strong> da FreshSofa protege os estofos originais contra arranhões, patinhas sujas e acumulação de pelos. Os pelos saem facilmente com um rolo ou sacudidela, mantendo a sala apresentável em segundos.',
      image: '/images/original/freshsofa/freshsofa-2.webp',
      imageAlt: 'Sofá protegido contra pelos e arranhões com capa FreshSofa',
      highlights: [
        'Tecido resistente a garras e desgaste diário',
        'Abas laterais que protegem também os braços do sofá',
        'Não escorrega graças às tiras elásticas traseiras',
      ],
    },
    {
      id: 'fs-story-2',
      eyebrow: '02 · Repelência a Líquidos',
      title: 'Impede que pequenos derrames estraguem o estofo',
      htmlBody:
        'Com tratamento <strong>altamente resistente à água</strong>, os líquidos formam gotas à superfície durante tempo suficiente para passar um pano seco antes que manchem as almofadas do sofá.',
      image: '/images/original/freshsofa/freshsofa-3.webp',
      imageAlt: 'Gotas de água repelidas pelo tecido da capa FreshSofa',
      highlights: [
        'Barreira prática contra café, sumos e salpicos',
        'Superfície fácil de limpar no momento',
        'Ideal para famílias com crianças pequenas',
      ],
    },
    {
      id: 'fs-story-3',
      eyebrow: '03 · Frescura e Higiene',
      title: 'Microfibra refrescante lavável na máquina a 30 °C',
      htmlBody:
        'Ao contrário das capas plásticas ou pesadas que aquecem no verão, a <strong>microfibra respirável FreshSofa</strong> mantém um toque fresco e acolchoado durante todo o ano — e basta colocá-la na máquina a 30 °C para ficar como nova.',
      image: '/images/original/freshsofa/freshsofa-4.webp',
      imageAlt: 'Textura respirável e acolchoada de 3 camadas FreshSofa',
      highlights: [
        'Toque fresco e agradável mesmo no verão',
        'Lavável na máquina até 30 °C com detergente suave',
        'Disponível para sofás de 2, 3 e 4 lugares',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Instalação rápida',
    title: 'Coloque a capa no seu sofá em menos de 2 minutos',
    subtitle: 'Sem ferramentas nem capas apertadas difíceis de enfiar.',
    steps: [
      {
        stepNumber: '01',
        title: 'Estenda a capa sobre o assento e encosto',
        description:
          'Desdobre a FreshSofa por cima do sofá alinhando a secção mais comprida com o encosto e a zona onde se senta.',
        durationLabel: '40 seg',
        image: '/images/original/freshsofa/freshsofa-1.webp',
        imageAlt: 'Estender a capa FreshSofa sobre o sofá',
      },
      {
        stepNumber: '02',
        title: 'Prenda as tiras elásticas atrás',
        description:
          'Passe as tiras elásticas resistentes pela parte traseira do encosto para evitar que a capa deslize ou caia ao levantar-se.',
        durationLabel: '30 seg',
        image: '/images/original/freshsofa/freshsofa-5.webp',
        imageAlt: 'Ajuste com tiras traseiras da capa FreshSofa',
      },
      {
        stepNumber: '03',
        title: 'Cubra os braços e alise o tecido',
        description:
          'Assente as abas laterais sobre ambos os braços do sofá e alise os cantos entre as almofadas para um acabamento perfeito.',
        durationLabel: '30 seg',
        image: '/images/original/freshsofa/freshsofa-2.webp',
        imageAlt: 'Capa FreshSofa perfeitamente ajustada ao sofá',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Medidas e materiais FreshSofa',
    subtitle: 'Meça a largura total do sofá (incluindo os braços) para escolher a opção certa.',
    items: [
      { label: 'Material', value: 'Microfibra refrescante acolchoada de 3 camadas' },
      { label: 'Proteção', value: 'Resistente à água, antimanchas e antirrasgos' },
      { label: 'Medida 2 Lugares', value: 'Largura 140–160 cm · Altura 80–100 cm · Prof. 80–95 cm' },
      { label: 'Medida 3 Lugares', value: 'Largura 180–210 cm · Altura 80–100 cm · Prof. 80–95 cm' },
      { label: 'Medida 4 Lugares', value: 'Largura 230–270 cm · Altura 80–100 cm · Prof. 80–95 cm' },
      { label: 'Lavagem', value: 'Máquina a 30 °C com detergente suave (sem lixívia nem ferro)' },
    ],
    includedInBox: [
      '1 × Capa FreshSofa na cor e medida escolhidas',
      'Tiras elásticas integradas de fixação traseira',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'O que dizem as famílias portuguesas',
    averageRating: 4.8,
    totalReviews: 1267,
    reviews: [
      {
        id: 'fs-rev-1',
        author: 'Inês Carvalho',
        location: 'Setúbal',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: 'Bege · 3 Lugares',
        title: 'Salvou o sofá do meu labrador',
        body: 'Antes passava o aspirador todos os dias no sofá. Agora sacudo a capa em segundos e o tecido é fresco, não aquece nada.',
      },
      {
        id: 'fs-rev-2',
        author: 'Diogo Oliveira',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: 'Castanho · 4 Lugares',
        title: 'Fica presa e não escorrega em pele',
        body: 'O nosso sofá é em pele e todas as mantas escorregavam. Com as tiras elásticas atrás esta capa mantém-se sempre direita.',
      },
      {
        id: 'fs-rev-3',
        author: 'Catarina Almeida',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: 'Bege · 2 Lugares',
        title: 'Já lavei duas vezes e está impecável',
        body: 'O meu filho entornou sumo e consegui limpar antes de passar ao sofá. Lavei a 30 graus e secou num instante.',
      },
      {
        id: 'fs-rev-4',
        author: 'Rui Barbosa',
        location: 'Faro',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: 'Castanho · 3 Lugares',
        title: 'Ótimo aspeto na sala',
        body: 'Fácil de colocar e o tom castanho combina muito bem com a decoração. Entrega rápida em 48 horas.',
      },
    ],
  },
  faqs: [
    {
      id: 'fs-faq-1',
      question: 'A capa escorrega quando nos sentamos?',
      answer:
        'Não. As tiras elásticas reforçadas prendem-se à parte traseira do encosto, garantindo fixação firme mesmo em sofás de pele.',
    },
    {
      id: 'fs-faq-2',
      question: 'É 100% impermeável ou resistente à água?',
      answer:
        'A FreshSofa é altamente resistente à água: retarda a absorção de líquidos para que possa limpar qualquer derrame com um pano antes de atingir o sofá.',
    },
    {
      id: 'fs-faq-3',
      question: 'Como sei qual a medida certa para o meu sofá?',
      answer:
        'Meça a largura total de ponta a ponta incluindo os braços: 140–160 cm corresponde a 2 lugares; 180–210 cm a 3 lugares; 230–270 cm a 4 lugares.',
    },
    {
      id: 'fs-faq-4',
      question: 'Como devo lavar a capa?',
      answer:
        'Lave na máquina a um máximo de 30 °C com detergente suave e deixe secar ao ar livre. Não utilize lixívia nem passe a ferro.',
    },
    {
      id: 'fs-faq-5',
      question: 'Posso pagar na entrega em Portugal?',
      answer:
        'Sim. Pode selecionar Pagamento na entrega, MB WAY, Multibanco ou Cartão, com envio gratuito em 48–72 horas úteis.',
    },
  ],
};

const NOEL_LANDING: ProductLandingConfig = {
  slug: 'noel',
  route: '/noel',
  name: 'Noel — Árvore de Natal Dobrável Pré-Decorada',
  shortName: 'Noel Árvore Dobrável',
  faqTitle: 'Perguntas frequentes sobre a árvore Noel',
  tagline: 'Sistema pop-up que se monta em segundos com 30 bolas incluídas e dobra plano.',
  badge: 'Montagem em Segundos · Casa e Limpeza',
  category: 'Casa e Limpeza',
  categorySlug: 'casa-e-limpeza',
  theme: {
    accent: '#991B1B',
    accentHover: '#7F1D1D',
    accentSoft: '#FEF2F2',
    pastelBg: '#FDF2F2',
    borderAccent: '#FCA5A5',
  },
  hero: {
    eyebrow: 'Casa e Limpeza · Decoração Natalícia Instantânea',
    title: 'Árvore de Natal montada em segundos, pré-decorada e ultra fácil de guardar',
    subtitle:
      'Esqueça horas a abrir ramos e a pendurar enfeites. A árvore Noel abre em espiral sobre o suporte metálico com 30 bolas incluídas e dobra-se num disco plano no fim da época.',
    rating: 4.8,
    reviewsCount: 1118,
    gallery: [
      {
        src: '/images/original/noel/noel-1.webp',
        alt: 'Árvore de Natal dobrável Noel pré-decorada em sala luminosa',
        label: 'Vista principal',
      },
      {
        src: '/images/original/noel/noel-2.webp',
        alt: 'Montagem pop-up instantânea da árvore Noel',
        label: 'Montagem rápida',
      },
      {
        src: '/images/original/noel/noel-3.webp',
        alt: '30 bolas e estrela incluídas na árvore Noel',
        label: 'Pré-decorada',
      },
      {
        src: '/images/original/noel/noel-4.webp',
        alt: 'Árvore Noel dobrada de forma compacta para arrumar',
        label: 'Arrumação plana',
      },
      {
        src: '/images/original/noel/noel-5.webp',
        alt: 'Base metálica antiderrapante da árvore de Natal Noel',
        label: 'Base estável',
      },
    ],
    highlights: [
      'Mecanismo pop-up pronto em menos de 2 minutos sem ferramentas',
      'Inclui 30 bolas e estrela no topo coordenadas com o modelo escolhido',
      'Dobra-se num disco plano compacto para guardar debaixo da cama ou num armário',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  variants: [
    {
      id: 'modelo',
      label: 'Modelo',
      type: 'pills',
      options: [
        { id: 'milao-dourado', label: 'Milão Dourado' },
        { id: 'paris-vermelho', label: 'Paris Vermelho' },
        { id: 'viena-cor-de-rosa', label: 'Viena Cor-de-rosa' },
      ],
    },
  ],
  packsSectionTitle: 'Escolha a altura',
  packs: [
    {
      id: '150-cm',
      title: '150 cm',
      subtitle: 'Altura estilizada de 150 cm · Ideal para apartamentos, quartos ou escritórios',
      units: 1,
      price: 69.99,
      compareAt: 139.99,
      discountLabel: '-50%',
      savingsLabel: 'Poupe 70,00 €',
      image: '/images/original/noel/noel-1.webp',
      isPopular: false,
    },
    {
      id: '180-cm',
      title: '180 cm',
      subtitle: 'Altura imponente de 180 cm · Ideal para salas de estar e entradas amplas',
      units: 1,
      price: 79.99,
      compareAt: 159.99,
      discountLabel: '-50%',
      savingsLabel: 'Poupe 80,00 €',
      image: '/images/original/noel/noel-1.webp',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'noel-story-1',
      eyebrow: '01 · Montagem Sem Esforço',
      title: 'Pronta em menos de 2 minutos com sistema pop-up',
      htmlBody:
        'Basta encaixar os tubos centrais na base metálica e deixar a espiral cair naturalmente até ao chão. Sem ramos espetados, sem instruções complicadas e sem perder a tarde inteira a montar.',
      image: '/images/original/noel/noel-2.webp',
      imageAlt: 'Sistema pop-up de montagem rápida da árvore Noel',
      highlights: [
        'Encaixe vertical simples sem parafusos',
        'Suporte central metálico reforçado',
        'Pés antiderrapantes para máxima estabilidade',
      ],
    },
    {
      id: 'noel-story-2',
      eyebrow: '02 · Já Vem Decorada',
      title: '30 bolas e estrela incluídas em 3 estilos elegantes',
      htmlBody:
        'Cada árvore <strong>Noel</strong> chega pré-decorada com bolas, laços e estrela no topo coordenados no estilo que escolher: <strong>Milão Dourado</strong>, <strong>Paris Vermelho</strong> ou <strong>Viena Cor-de-rosa</strong>. Sem gastos extras em enfeites.',
      image: '/images/original/noel/noel-3.webp',
      imageAlt: 'Bolas e estrela decorativa incluídas na árvore Noel',
      highlights: [
        '30 bolas e adornos coordenados incluídos',
        'Acabamento limpo que não larga resíduos no chão',
        '3 modelos temáticos: Milão, Paris e Viena',
      ],
    },
    {
      id: 'noel-story-3',
      eyebrow: '03 · Arrumação Compacta',
      title: 'Quando termina o Natal, dobra-se quase sem ocupar espaço',
      htmlBody:
        'Em janeiro basta levantar a base inferior acompanhando a espiral para comprimir toda a árvore num <strong>disco plano compacto</strong> que cabe debaixo da cama, num roupeiro ou numa prateleira estreita.',
      image: '/images/original/noel/noel-4.webp',
      imageAlt: 'Árvore de Natal Noel dobrada em caixa fina e compacta',
      highlights: [
        'Dobra-se em plano em menos de 1 minuto',
        'Ideal para casas com pouca arrumação',
        'Reutilizável ano após ano mantendo a forma',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Montagem e arrumação',
    title: 'Três passos para iluminar a sala num instante',
    subtitle: 'Tão rápido a montar em dezembro como a guardar em janeiro.',
    steps: [
      {
        stepNumber: '01',
        title: 'Desdobre a base e encaixe o mastro',
        description:
          'Abra a base metálica com pés antiderrapantes numa zona plana da sala e encaixe os tubos centrais.',
        durationLabel: '30 seg',
        image: '/images/original/noel/noel-5.webp',
        imageAlt: 'Base metálica estável da árvore Noel',
      },
      {
        stepNumber: '02',
        title: 'Solte a árvore a partir do topo',
        description:
          'Coloque a ponteira no topo do mastro e deixe a estrutura em espiral descer naturalmente até formar a árvore completa.',
        durationLabel: '30 seg',
        image: '/images/original/noel/noel-2.webp',
        imageAlt: 'Desdobramento automático da árvore Noel',
      },
      {
        stepNumber: '03',
        title: 'Arrume dobrando em disco plano',
        description:
          'No final das festas, recolha de baixo para cima acompanhando a espiral e guarde na caixa fina até ao próximo ano.',
        durationLabel: '45 seg',
        image: '/images/original/noel/noel-4.webp',
        imageAlt: 'Dobragem compacta da árvore Noel após as festas',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações da Árvore Noel',
    subtitle: 'Estrutura leve, resistente e pronta a usar logo ao abrir a caixa.',
    items: [
      { label: 'Tipo', value: 'Árvore de Natal artificial dobrável tipo pop-up' },
      { label: 'Modelos disponíveis', value: 'Milão Dourado, Paris Vermelho e Viena Cor-de-rosa' },
      { label: 'Alturas disponíveis', value: '150 cm ou 180 cm' },
      { label: 'Decoração incluída', value: '30 bolas temáticas e estrela de topo' },
      { label: 'Base e estrutura', value: 'Mastro central metálico reforçado e pés antiderrapantes' },
      { label: 'Arrumação', value: 'Dobrável em formato plano compacto' },
    ],
    includedInBox: [
      '1 × Árvore de Natal Dobrável Noel (150 cm ou 180 cm)',
      '30 × Bolas decorativas e adornos do modelo escolhido + Estrela de topo',
      '1 × Suporte metálico central desmontável',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Quem já celebrou com a Noel recomenda',
    averageRating: 4.8,
    totalReviews: 1118,
    reviews: [
      {
        id: 'noel-rev-1',
        author: 'Sofia Martins',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 4 dias',
        verifiedPack: 'Paris Vermelho · 180 cm',
        title: 'Montei-a em dois minutos sem ajuda',
        body: 'Vivo num T1 em Lisboa e nunca tinha onde guardar uma árvore tradicional. Esta abre num segundo, fica lindíssima e depois cabe debaixo da cama.',
      },
      {
        id: 'noel-rev-2',
        author: 'Ana Rita Mendes',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: 'Milão Dourado · 150 cm',
        title: 'O dourado dá um toque muito elegante',
        body: 'Já vem com as bolas e estrela, não tive de comprar mais nada. Excelente estabilidade na sala.',
      },
      {
        id: 'noel-rev-3',
        author: 'Margarida Cunha',
        location: 'Aveiro',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: 'Viena Cor-de-rosa · 150 cm',
        title: 'Sem lixo nem folhas no chão',
        body: 'Adorei o modelo Viena em cor-de-rosa, ficou perfeito no escritório e não sujou nada ao montar.',
      },
      {
        id: 'noel-rev-4',
        author: 'João Pedro Silva',
        location: 'Leiria',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: 'Paris Vermelho · 180 cm',
        title: 'Muito prática para quem tem pouco tempo',
        body: 'Chegou em 48 horas e a qualidade da base surpreendeu pela positiva.',
      },
    ],
  },
  faqs: [
    {
      id: 'noel-faq-1',
      question: 'Quanto tempo demora realmente a montar?',
      answer:
        'Menos de 2 minutos. Basta montar o suporte central metálico e soltar a estrutura pop-up a partir do topo.',
    },
    {
      id: 'noel-faq-2',
      question: 'Inclui mesmo as bolas e os enfeites?',
      answer:
        'Sim, vem pré-decorada com 30 bolas, detalhes coordenados consoante o modelo (Milão, Paris ou Viena) e estrela para o topo.',
    },
    {
      id: 'noel-faq-3',
      question: 'Quanto espaço ocupa depois de dobrada?',
      answer:
        'Comprime-se num disco plano fino dentro da caixa original, cabendo facilmente debaixo da cama ou num armário.',
    },
    {
      id: 'noel-faq-4',
      question: 'Deita folhas ou pó branco pelo chão?',
      answer:
        'Não. Os materiais têm fixação duradoura para manter o acabamento limpo ano após ano sem sujar o pavimento.',
    },
    {
      id: 'noel-faq-5',
      question: 'Qual a altura que devo escolher: 150 cm ou 180 cm?',
      answer:
        'A versão de 150 cm é ideal para apartamentos compactos, quartos ou escritórios; a de 180 cm oferece presença clássica em salas principais.',
    },
  ],
};

const ARTBUNDLE_LANDING: ProductLandingConfig = {
  slug: 'artbundle',
  route: '/artbundle',
  name: 'ArtBundle — Marcadores Pincel de Tinta Acrílica',
  shortName: 'ArtBundle Marcadores Acrílicos',
  faqTitle: 'Perguntas frequentes sobre os marcadores ArtBundle',
  tagline: 'Tinta líquida direta, ponta pincel flexível de 0,5 a 4 mm e secagem rápida multissuperfície.',
  badge: 'Criatividade Sem Limites · Infantil',
  category: 'Infantil',
  categorySlug: 'infantil',
  theme: {
    accent: '#1D3557',
    accentHover: '#152741',
    accentSoft: '#EFF6FF',
    pastelBg: '#EFF4FA',
    borderAccent: '#93C5FD',
  },
  hero: {
    eyebrow: 'Infantil · Tinta Acrílica Não Tóxica (EN71)',
    title: 'Desperte a criatividade com cores vibrantes em papel, madeira, pedra ou tecido',
    subtitle:
      'Os marcadores ArtBundle usam sistema direto Free-Ink sem precisar de agitar nem bombear: basta destapar e pintar com traços finos de 0,5 mm ou preenchimentos suaves até 4 mm.',
    rating: 4.8,
    reviewsCount: 1267,
    gallery: [
      {
        src: '/images/original/artbundle/artbundle-1.jpg',
        alt: 'Estojo de marcadores pincel acrílicos ArtBundle com cores vibrantes',
        label: 'Estojo ArtBundle',
      },
      {
        src: '/images/original/artbundle/artbundle-2.webp',
        alt: 'Ponta de pincel flexível de 0,5 a 4 mm dos marcadores ArtBundle',
        label: 'Ponta pincel',
      },
      {
        src: '/images/original/artbundle/artbundle-3.webp',
        alt: 'Pintura em família com marcadores acrílicos ArtBundle',
        label: 'Uso criativo',
      },
      {
        src: '/images/original/artbundle/artbundle-4.webp',
        alt: 'Tinta opaca multissuperfície em pedra, cerâmica e tecido',
        label: 'Multissuperfície',
      },
      {
        src: '/images/original/artbundle/artbundle-5.jpg',
        alt: 'Organização por código numérico em estojo rígido ArtBundle',
        label: 'Identificador de cor',
      },
    ],
    highlights: [
      'Sistema de fluxo contínuo Free-Ink: pinta logo sem agitar nem bombear',
      'Tinta acrílica à base de água, inodora e certificada não tóxica (EN71)',
      'Pinta sobre papel, pedra, madeira, vidro, cerâmica, lona e plástico',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha o estojo',
  packs: [
    {
      id: 'pack-12',
      title: 'Pack 12',
      subtitle: '12 marcadores acrílicos em estojo compacto para iniciação',
      units: 12,
      price: 32.99,
      compareAt: 42.99,
      discountLabel: '-23%',
      savingsLabel: 'Poupe 10,00 €',
      image: '/images/original/artbundle/artbundle-1.jpg',
      isPopular: false,
    },
    {
      id: 'pack-36',
      title: 'Pack 36',
      subtitle: '36 cores intensas ideais para projetos escolares e trabalhos manuais',
      units: 36,
      price: 39.99,
      compareAt: 54.99,
      discountLabel: '-27%',
      savingsLabel: 'Poupe 15,00 €',
      image: '/images/original/artbundle/artbundle-1.jpg',
      isPopular: false,
    },
    {
      id: 'pack-48',
      title: 'Pack 48',
      subtitle: '48 tonalidades com degradés completos e estojo organizador',
      units: 48,
      price: 44.99,
      compareAt: 64.99,
      discountLabel: '-31%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/artbundle/artbundle-1.jpg',
      isPopular: true,
    },
    {
      id: 'pack-72',
      title: 'Pack 72',
      subtitle: '72 marcadores profissionais — a coleção completa para oferta',
      badge: 'Melhor valor',
      units: 72,
      price: 49.99,
      compareAt: 79.99,
      discountLabel: '-38%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/artbundle/artbundle-1.jpg',
      isPopular: false,
    },
  ],
  storyBlocks: [
    {
      id: 'ab-story-1',
      eyebrow: '01 · Ponta Pincel Elástica',
      title: 'De detalhes finos de 0,5 mm a preenchimentos suaves sem falhas',
      htmlBody:
        'A ponta cónica flexível adapta-se ao ângulo da mão: a 90° desenha contornos precisos de <strong>0,5 mm</strong> e a 45° preenche áreas amplas até <strong>4 mm</strong> sem deixar marcas de passagens nem obstruir.',
      image: '/images/original/artbundle/artbundle-2.webp',
      imageAlt: 'Ponta de pincel versátil dos marcadores ArtBundle',
      highlights: [
        'Alimentação direta Free-Ink sem necessidade de bombear',
        'Código numérico de cor em cada marcador',
        'Traço fluido desde o primeiro segundo',
      ],
    },
    {
      id: 'ab-story-2',
      eyebrow: '02 · Tinta Ultraopaca',
      title: 'Cobre mesmo sobre fundos escuros e quase qualquer material',
      htmlBody:
        'Pedra, madeira, cerâmica, vidro, ténis de lona, metal ou cartão: a tinta acrílica de elevada pigmentação fixa-se em <strong>90 a 120 segundos</strong>, permitindo sobrepor tons claros por cima de cores escuras depois de seca.',
      image: '/images/original/artbundle/artbundle-4.webp',
      imageAlt: 'Pintura acrílica ArtBundle em madeira, pedra e cerâmica',
      highlights: [
        'Resistente à água e à luz depois de seca',
        'Secagem limpa em menos de 2 minutos',
        'Ideal para personalizar objetos e prendas',
      ],
    },
    {
      id: 'ab-story-3',
      eyebrow: '03 · Segurança Escolar',
      title: 'À base de água, inodoros e seguros para crianças e adultos',
      htmlBody:
        'Isentos de solventes voláteis e certificados segundo as normas <strong>EN71 e ASTM D-4236</strong>, os marcadores ArtBundle são perfeitos para tardes criativas em família sem odores químicos fortes.',
      image: '/images/original/artbundle/artbundle-3.webp',
      imageAlt: 'Crianças e famílias a pintar em segurança com ArtBundle',
      highlights: [
        'Fórmula 100% não tóxica à base de água',
        'Sai facilmente das mãos com água morna e sabão',
        'Estojo rígido portátil com tampas herméticas',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Como tirar o máximo partido',
    title: 'Três passos simples para resultados de artista',
    subtitle: 'Sem preparação prévia nem sujidade de pincéis e frascos de tinta.',
    steps: [
      {
        stepNumber: '01',
        title: 'Destape e pinte de imediato',
        description:
          'Graças ao sistema de tinta líquida direta Free-Ink, não precisa de agitar nem esmagar a ponta antes de começar.',
        durationLabel: 'Imediato',
        image: '/images/original/artbundle/artbundle-1.jpg',
        imageAlt: 'Marcadores ArtBundle prontos a usar ao destapar',
      },
      {
        stepNumber: '02',
        title: 'Varie a inclinação para controlar o traço',
        description:
          'Use o marcador vertical para contornos de 0,5 mm e incline suavemente a 45° para sombreados e áreas maiores.',
        durationLabel: '1 min',
        image: '/images/original/artbundle/artbundle-2.webp',
        imageAlt: 'Controlo da espessura do traço com ponta pincel',
      },
      {
        stepNumber: '03',
        title: 'Feche até ao clique e guarde na horizontal',
        description:
          'Após 90 segundos a tinta fica seca ao toque para sobrepor novas cores; guarde na horizontal para preservar o fluxo.',
        durationLabel: '90 seg',
        image: '/images/original/artbundle/artbundle-5.jpg',
        imageAlt: 'Marcadores organizados no estojo ArtBundle',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações dos Marcadores ArtBundle',
    subtitle: 'Qualidade de belas-artes pensada para casa e escola.',
    items: [
      { label: 'Ponta', value: 'Pincel cónica flexível (traço variável de 0,5 mm a 4 mm)' },
      { label: 'Sistema de tinta', value: 'Fluxo contínuo direto (Free-Ink), sem bombear' },
      { label: 'Fórmula', value: 'Tinta acrílica à base de água, ultraopaca e inodora' },
      { label: 'Secagem', value: '90 a 120 segundos (impermeável depois de seca)' },
      { label: 'Superfícies', value: 'Papel, pedra, madeira, vidro, cerâmica, tecido, metal e plástico' },
      { label: 'Certificação', value: 'Não tóxico, certificado EN71 / ASTM D-4236' },
    ],
    includedInBox: [
      'Estojo rígido ArtBundle com 12, 36, 48 ou 72 marcadores acrílicos',
      'Tampas herméticas com código numérico de identificação',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'O que dizem pais e entusiastas de artes manuais',
    averageRating: 4.8,
    totalReviews: 1267,
    reviews: [
      {
        id: 'ab-rev-1',
        author: 'Mariana Rodrigues',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 2 dias',
        verifiedPack: 'Pack 48',
        title: 'Prenda de sucesso cá em casa',
        body: 'Ofereci à minha filha de 8 anos e passámos o fim de semana a pintar seixos e canecas. As cores cobrem mesmo por cima do preto.',
      },
      {
        id: 'ab-rev-2',
        author: 'Tiago Santos',
        location: 'Coimbra',
        rating: 5,
        dateLabel: 'Há 5 dias',
        verifiedPack: 'Pack 72',
        title: 'Não precisam de bombear e não têm cheiro',
        body: 'Já tive outros marcadores acrílicos que secavam a ponta. Estes saem logo certinhos e não deixam cheiro na sala.',
      },
      {
        id: 'ab-rev-3',
        author: 'Leonor Correia',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: 'Pack 36',
        title: 'Excelente para trabalhos escolares',
        body: 'O estojo mantém tudo organizado e numerado. Muito práticos para madeira, cartolina e tela.',
      },
      {
        id: 'ab-rev-4',
        author: 'André Pinto',
        location: 'Funchal',
        rating: 4,
        dateLabel: 'Há 2 semanas',
        verifiedPack: 'Pack 48',
        title: 'Ótima pigmentação',
        body: 'Uso para personalizar tábuas de madeira e modelos 3D. Secam rápido e permitem camadas limpas.',
      },
    ],
  },
  faqs: [
    {
      id: 'ab-faq-1',
      question: 'Em que superfícies funcionam estes marcadores?',
      answer:
        'Funcionam em pedra, madeira, cerâmica, vidro, tecido, ténis de lona, metal, plástico e papel, cobrindo com alta opacidade mesmo em fundos escuros.',
    },
    {
      id: 'ab-faq-2',
      question: 'A tinta sai com água depois de secar?',
      answer:
        'Não. Depois de secar (cerca de 90 segundos) torna-se resistente à água e ao sol. Em peças de louça decorativa pode aplicar verniz protetor ou levar ao forno.',
    },
    {
      id: 'ab-faq-3',
      question: 'São seguros para crianças?',
      answer:
        'Sim. São à base de água, 100% não tóxicos, sem solventes nem odores intensos e com certificação EN71 (recomendado a partir dos 3 anos sob supervisão).',
    },
    {
      id: 'ab-faq-4',
      question: 'Saem facilmente da pele ou da roupa?',
      answer:
        'Das mãos e pele saem facilmente com água morna e sabão enquanto estiverem húmidos. Na roupa recomendamos lavar de imediato antes de secar.',
    },
    {
      id: 'ab-faq-5',
      question: 'É necessário agitar ou bombear antes de usar?',
      answer:
        'Não. O sistema Free-Ink alimenta a ponta de forma contínua: basta retirar a tampa para começar a pintar suavemente.',
    },
  ],
};

const MANDALED_LANDING: ProductLandingConfig = {
  slug: 'mandaled',
  route: '/mandaled',
  name: 'MandaLed — Lâmpada Solar com Efeito Mandala',
  shortName: 'MandaLed Lâmpada Solar',
  faqTitle: 'Perguntas frequentes sobre a lâmpada solar MandaLed',
  tagline: 'Projeção geométrica automática ao anoitecer com carregamento 100% solar e IP65.',
  badge: 'Iluminação Exterior · Jardinagem',
  category: 'Jardinagem',
  categorySlug: 'jardinagem',
  theme: {
    accent: '#B47B15',
    accentHover: '#92620E',
    accentSoft: '#FEF9EC',
    pastelBg: '#FDF6E7',
    borderAccent: '#F3D08A',
  },
  hero: {
    eyebrow: 'Jardinagem · Luz Solar Automática Sem Cabos',
    title: 'Transforme o seu jardim ou varanda com projeções luminosas em mandala',
    subtitle:
      'A MandaLed carrega durante o dia com energia solar e acende-se automaticamente ao cair da noite, criando um padrão luminoso acolhedor sem eletricista nem custos na fatura.',
    rating: 4.8,
    reviewsCount: 1210,
    gallery: [
      {
        src: '/images/original/mandaled/mandaled-1.jpg',
        alt: 'Lâmpada solar MandaLed a projetar efeito mandala no jardim',
        label: 'Efeito mandala',
      },
      {
        src: '/images/original/mandaled/mandaled-2.jpg',
        alt: 'Iluminação exterior acolhedora com candeeiros solares MandaLed',
        label: 'Ambiente acolhedor',
      },
      {
        src: '/images/original/mandaled/mandaled-3.jpg',
        alt: 'Painel solar de alta eficiência da lâmpada MandaLed',
        label: 'Carregamento solar',
      },
      {
        src: '/images/original/mandaled/mandaled-4.jpg',
        alt: 'Resistência à chuva IP65 da lâmpada MandaLed no terraço',
        label: 'Proteção IP65',
      },
      {
        src: '/images/original/mandaled/mandaled-5.jpg',
        alt: 'Aplicação da MandaLed em corrimões, mesas e muros exteriores',
        label: 'Versátil sem fios',
      },
    ],
    highlights: [
      'Sensor crepuscular inteligente: acende ao anoitecer e carrega de dia',
      'Certificação IP65 totalmente resistente à chuva, poeira e humidade',
      'Instalação em segundos sem cabos — até 12 h de luz por noite',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: 'Ideal para experimentar numa mesa exterior ou entrada',
      units: 1,
      price: 29.99,
      compareAt: 39.99,
      discountLabel: '-25%',
      savingsLabel: 'Poupe 10,00 €',
      image: '/images/original/mandaled/mandaled-1.jpg',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: 'Simetria perfeita para pilares de entrada ou varanda',
      units: 2,
      price: 36.99,
      compareAt: 56.99,
      discountLabel: '-35%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/mandaled/mandaled-1.jpg',
      isPopular: false,
    },
    {
      id: 'pack-4',
      title: '4 Unidades',
      subtitle: 'Conjunto recomendado para iluminar um terraço ou caminho de jardim',
      units: 4,
      price: 44.99,
      compareAt: 74.99,
      discountLabel: '-40%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/mandaled/mandaled-1.jpg',
      isPopular: true,
    },
    {
      id: 'pack-8',
      title: '8 Unidades',
      subtitle: 'Cobertura completa para muros, escadas e zonas amplas exteriores',
      badge: 'Melhor valor',
      units: 8,
      price: 59.99,
      compareAt: 99.99,
      discountLabel: '-40%',
      savingsLabel: 'Poupe 40,00 €',
      image: '/images/original/mandaled/mandaled-1.jpg',
      isPopular: false,
    },
  ],
  storyBlocks: [
    {
      id: 'ml-story-1',
      eyebrow: '01 · Zero Cabos nem Obras',
      title: 'Instale em segundos em muros, varandins ou mesas de jardim',
      htmlBody:
        'Sem fios à vista nem necessidade de puxar tomadas para o exterior. A <strong>MandaLed</strong> funciona de forma autónoma com energia solar e inclui fita dupla-face resistente e parafusos para fixar em qualquer superfície.',
      image: '/images/original/mandaled/mandaled-5.jpg',
      imageAlt: 'Instalação sem cabos das lâmpadas solares MandaLed',
      highlights: [
        'Dimensões compactas: 8,4 cm de diâmetro × 8,6 cm de altura',
        'Fixação flexível com fita dupla-face ou parafusos',
        'Consumo zero na fatura de eletricidade',
      ],
    },
    {
      id: 'ml-story-2',
      eyebrow: '02 · Sensor Crepuscular Automático',
      title: 'Carrega com o sol durante o dia e brilha até 12 horas à noite',
      htmlBody:
        'O painel solar de elevada eficiência capta energia em 4 a 8 horas de luz natural (mesmo com céu parcialmente nublado). Ao escurecer, o sensor ativa automaticamente a projeção geométrica em mandala até ao amanhecer.',
      image: '/images/original/mandaled/mandaled-3.jpg',
      imageAlt: 'Painel solar de carregamento automático MandaLed',
      highlights: [
        'Autonomia noturna de 8 a 12 horas contínuas',
        'Carregamento eficiente mesmo em dias parcialmente nublados',
        'Basta ligar o interruptor interno uma única vez',
      ],
    },
    {
      id: 'ml-story-3',
      eyebrow: '03 · Resistência Exterior IP65',
      title: 'Preparada para chuva, humidade e intempéries todo o ano',
      htmlBody:
        'Fabricada com materiais resistentes à corrosão e vedação certificada <strong>IP65</strong>, suporta chuva forte, vento e poeira para manter o terraço ou jardim sempre iluminado sem preocupações.',
      image: '/images/original/mandaled/mandaled-4.jpg',
      imageAlt: 'Lâmpada solar MandaLed resistente à chuva com IP65',
      highlights: [
        'Proteção IP65 contra chuva e salpicos',
        'Corpo resistente aos raios UV e corrosão',
        'Projeção quente e decorativa para noites exteriores',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Colocação em funcionamento',
    title: 'Três passos únicos e depois funciona sozinha',
    subtitle: 'Ligue uma vez e deixe o sensor solar fazer tudo todos os dias.',
    steps: [
      {
        stepNumber: '01',
        title: 'Ligue o interruptor interno',
        description:
          'Retire momentaneamente a tampa superior do painel solar e coloque o interruptor na posição ON — só precisa de fazer isto na estreia.',
        durationLabel: '10 seg',
        image: '/images/original/mandaled/mandaled-3.jpg',
        imageAlt: 'Ativação do interruptor solar interno da MandaLed',
      },
      {
        stepNumber: '02',
        title: 'Posicione numa zona com luz solar',
        description:
          'Coloque no muro, corrimão, chão ou mesa de jardim onde receba luz solar direta durante 4 a 8 horas ao longo do dia.',
        durationLabel: '4–8 h',
        image: '/images/original/mandaled/mandaled-4.jpg',
        imageAlt: 'Colocação da lâmpada solar MandaLed no jardim',
      },
      {
        stepNumber: '03',
        title: 'Desfrute da mandala ao anoitecer',
        description:
          'Quando escurece, o sensor acende automaticamente a projeção luminosa durante toda a noite e desliga-se de manhã.',
        durationLabel: '8–12 h',
        image: '/images/original/mandaled/mandaled-1.jpg',
        imageAlt: 'Projeção noturna em efeito mandala no jardim',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações MandaLed Solar',
    subtitle: 'Iluminação autónoma com proteção para exterior.',
    items: [
      { label: 'Dimensões', value: '8,4 cm de diâmetro × 8,6 cm de altura' },
      { label: 'Grau de proteção', value: 'IP65 (à prova de chuva, humidade e poeira)' },
      { label: 'Alimentação', value: 'Painel solar integrado 100% autónomo' },
      { label: 'Tempo de carga', value: '4 a 8 horas de exposição solar diurna' },
      { label: 'Autonomia noturna', value: '8 a 12 horas de iluminação contínua' },
      { label: 'Automatização', value: 'Sensor crepuscular automático (liga ao escurecer)' },
    ],
    includedInBox: [
      '1, 2, 4 ou 8 × Lâmpadas Solares MandaLed consoante o pack escolhido',
      'Acessórios de fixação (fita dupla-face e parafusos)',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Jardins e varandas portuguesas com MandaLed',
    averageRating: 4.8,
    totalReviews: 1210,
    reviews: [
      {
        id: 'ml-rev-1',
        author: 'Ricardo Tavares',
        location: 'Algarve',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: '4 Unidades',
        title: 'O efeito nas paredes da piscina é espetacular',
        body: 'Instalei quatro no muro do terraço sem furar nada, apenas com a fita incluída. À noite ficam acesas até de madrugada.',
      },
      {
        id: 'ml-rev-2',
        author: 'Carla Fonseca',
        location: 'Sintra',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '8 Unidades',
        title: 'Aguentaram chuva intensa sem falhar',
        body: 'Estava receosa por causa da humidade aqui da serra, mas já passaram várias chuvadas e acendem todas as noites.',
      },
      {
        id: 'ml-rev-3',
        author: 'Vasco Monteiro',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '2 Unidades',
        title: 'Ficaram ótimas na varanda',
        body: 'Luz suave e muito decorativa sem gastar eletricidade. Chegaram rápido com MB WAY.',
      },
      {
        id: 'ml-rev-4',
        author: 'Joana Nogueira',
        location: 'Coimbra',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '4 Unidades',
        title: 'Fáceis de instalar',
        body: 'Basta ligar o botão uma vez e esquecer. Dão logo outro ambiente às escadas do quintal.',
      },
    ],
  },
  faqs: [
    {
      id: 'ml-faq-1',
      question: 'É necessária alguma instalação elétrica ou cabos?',
      answer:
        'Não. A MandaLed é 100% autónoma a energia solar e pode ser pousada ou fixada em segundos com a fita dupla-face ou parafusos incluídos.',
    },
    {
      id: 'ml-faq-2',
      question: 'Quanto tempo fica acesa durante a noite?',
      answer:
        'Oferece entre 8 e 12 horas de luz contínua após um carregamento solar normal durante o dia (4 a 8 horas).',
    },
    {
      id: 'ml-faq-3',
      question: 'Suporta chuva forte e humidade?',
      answer:
        'Sim, conta com certificação IP65 e corpo resistente à corrosão, preparado para permanecer no exterior todo o ano.',
    },
    {
      id: 'ml-faq-4',
      question: 'Carrega mesmo em dias nublados?',
      answer:
        'Sim, o painel solar capta energia mesmo sob céu parcialmente nublado, embora a exposição solar direta garanta máxima autonomia.',
    },
    {
      id: 'ml-faq-5',
      question: 'Tenho de ligar e desligar todos os dias?',
      answer:
        'Não. Basta colocar o interruptor interno em ON uma única vez e o sensor crepuscular trata de acender ao anoitecer e apagar de manhã.',
    },
  ],
};

const CRYSTALSERUM_LANDING: ProductLandingConfig = {
  slug: 'crystalserum',
  route: '/crystalserum',
  name: 'CrystalSerum — Revestimento Cerâmico Avançado 9H',
  shortName: 'CrystalSerum Cerâmico 9H',
  faqTitle: 'Perguntas frequentes sobre o CrystalSerum 100 ml',
  tagline: 'Proteção nanocerâmica SiO₂ hidrofóbica com brilho espelhado até 12 meses.',
  badge: 'Detalhe Automóvel · Para o seu veículo',
  category: 'Para o seu veículo',
  categorySlug: 'para-o-seu-veiculo',
  theme: {
    accent: '#1E3A8A',
    accentHover: '#172E6E',
    accentSoft: '#EFF6FF',
    pastelBg: '#EFF4FC',
    borderAccent: '#93C5FD',
  },
  hero: {
    eyebrow: 'Para o seu veículo · Nanocerâmica SiO₂ 100 ml',
    title: 'Brilho espelhado e proteção hidrofóbica profissional sem pagar oficina',
    subtitle:
      'O CrystalSerum cria uma camada cerâmica 9H com partículas de SiO₂ que repele água, pó e sujidade, ajuda a selar micro-riscos e protege contra corrosão ligeira e raios UV.',
    rating: 4.8,
    reviewsCount: 1180,
    gallery: [
      {
        src: '/images/original/crystalserum/crystalserum-1.jpg',
        alt: 'Frasco de revestimento cerâmico CrystalSerum 100 ml',
        label: 'CrystalSerum 100 ml',
      },
      {
        src: '/images/original/crystalserum/crystalserum-2.webp',
        alt: 'Brilho efeito espelho na pintura após aplicar CrystalSerum',
        label: 'Efeito espelho',
      },
      {
        src: '/images/original/crystalserum/crystalserum-3.jpg',
        alt: 'Repelência extrema à água na carroçaria automóvel',
        label: 'Hidrofóbico',
      },
      {
        src: '/images/original/crystalserum/crystalserum-4.jpg',
        alt: 'Proteção contra micro-arranhões e oxidação superficial',
        label: 'Escudo 9H',
      },
      {
        src: '/images/original/crystalserum/crystalserum-5.jpg',
        alt: 'Aplicação rápida caseira com pano de microfibra',
        label: 'Aplicação simples',
      },
    ],
    highlights: [
      'Espelho hidrofóbico com partículas de SiO₂ que repele água e lama',
      'Ajuda a travar oxidação superficial e a selar micro-arranhões',
      'Duração de proteção até 12 meses com um frasco concentrado de 100 ml',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: '1 × Frasco 100 ml — suficiente para proteger o seu automóvel',
      units: 1,
      price: 29.99,
      compareAt: 39.99,
      discountLabel: '-25%',
      savingsLabel: 'Poupe 10,00 €',
      image: '/images/original/crystalserum/crystalserum-1.jpg',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: '2 × Frascos 100 ml — ideal para 2 carros, SUV ou mota',
      units: 2,
      price: 36.99,
      compareAt: 56.99,
      discountLabel: '-35%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/crystalserum/crystalserum-1.jpg',
      isPopular: true,
    },
    {
      id: 'pack-3-1',
      title: '3 Unidades + 1 Grátis',
      subtitle: '4 × Frascos 100 ml ao preço reduzido para proteção anual completa',
      badge: 'Melhor valor',
      units: 4,
      price: 43.99,
      compareAt: 73.99,
      discountLabel: '-41%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/crystalserum/crystalserum-1.jpg',
      isPopular: false,
    },
  ],
  storyBlocks: [
    {
      id: 'cs-story-1',
      eyebrow: '01 · Escudo Cerâmico 9H',
      title: 'Brilho profundo de exposição e menor aderência de sujidade',
      htmlBody:
        'A fórmula nanocerâmica líquida à base de <strong>SiO₂</strong> forma uma película transparente protetora sobre o verniz original, intensificando o reflexo da pintura e reduzindo a fixação de pó, insetos e resina.',
      image: '/images/original/crystalserum/crystalserum-2.webp',
      imageAlt: 'Pintura automóvel com reflexo espelhado tratado com CrystalSerum',
      highlights: [
        'Compatível com pinturas metalizadas, peroladas e verniz claro',
        'Proteção contra oxidação e radiação UV',
        'Fácil de limpar em lavagens futuras',
      ],
    },
    {
      id: 'cs-story-2',
      eyebrow: '02 · Efeito Hidrofóbico',
      title: 'A água escorre de imediato sem deixar marcas calcárias',
      htmlBody:
        'Ao contactar com a chuva ou durante a lavagem, as gotas formam pérolas e deslizam pela carroçaria, vidros e jantes — evitando manchas secas e mantendo o automóvel limpo durante muito mais tempo.',
      image: '/images/original/crystalserum/crystalserum-3.jpg',
      imageAlt: 'Gotas de água a deslizar na pintura tratada com CrystalSerum',
      highlights: [
        'Repelência instantânea à água e salpicos da estrada',
        'Aplicável em carroçaria, metais e jantes',
        'Resistência até 12 meses conforme manutenção',
      ],
    },
    {
      id: 'cs-story-3',
      eyebrow: '03 · Poupança Inteligente',
      title: 'Resultados de detalhe automóvel feitos por si em casa',
      htmlBody:
        'Em vez de gastar centenas de euros numa oficina especializada, basta aplicar algumas gotas por secção e lustrar com um pano de microfibra limpo para conseguir um acabamento suave e selado em minutos.',
      image: '/images/original/crystalserum/crystalserum-5.jpg',
      imageAlt: 'Aplicação manual do CrystalSerum na pintura automóvel',
      highlights: [
        'Ajuda a disfarçar micro-arranhões superficiais',
        'Frasco concentrado de 100 ml de elevado rendimento',
        'Inibidores de corrosão ligeira incorporados',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Aplicação em casa',
    title: 'Três passos simples para selar a pintura do seu carro',
    subtitle: 'Trabalhe à sombra sobre a superfície limpa e seca.',
    steps: [
      {
        stepNumber: '01',
        title: 'Lave e seque bem a carroçaria',
        description:
          'Garanta que a pintura, metais ou jantes estão limpos, frios ao toque e completamente secos antes da aplicação.',
        durationLabel: '5 min',
        image: '/images/original/crystalserum/crystalserum-4.jpg',
        imageAlt: 'Carroçaria limpa pronta a receber o revestimento CrystalSerum',
      },
      {
        stepNumber: '02',
        title: 'Aplique algumas gotas por secção',
        description:
          'Espalhe em pequenas áreas de cada vez com o seu aplicador ou pano limpo em movimentos cruzados uniformes.',
        durationLabel: '5 min',
        image: '/images/original/crystalserum/crystalserum-5.jpg',
        imageAlt: 'Espalhamento uniforme de CrystalSerum na pintura',
      },
      {
        stepNumber: '03',
        title: 'Lustre antes de secar por completo',
        description:
          'Passe um pano de microfibra seco e macio para revelar de imediato o brilho espelhado e o toque sedoso.',
        durationLabel: '2 min',
        image: '/images/original/crystalserum/crystalserum-2.webp',
        imageAlt: 'Acabamento final com brilho espelhado CrystalSerum',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações CrystalSerum 100 ml',
    subtitle: 'Fórmula concentrada de pureza elevada ao melhor preço.',
    items: [
      { label: 'Tipo', value: 'Nanocerâmica líquida de alta densidade (9H)' },
      { label: 'Conteúdo', value: '100 ml por frasco (fórmula concentrada)' },
      { label: 'Composição ativa', value: 'Partículas de SiO₂ e inibidores de corrosão' },
      { label: 'Compatibilidade', value: 'Carroçarias (verniz claro, metalizadas, peroladas), metais e jantes' },
      { label: 'Duração estimada', value: 'Até 12 meses de proteção e repelência hidrofóbica' },
      { label: 'Nota sobre aplicação', value: 'Em tintas mate recomenda-se testar previamente numa zona discreta' },
    ],
    includedInBox: [
      '1, 2 ou 4 × Frascos de 100 ml de CrystalSerum na sua embalagem',
      'Fórmula pura concentrada para usar com os aplicadores da sua preferência',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Opiniões de condutores em Portugal',
    averageRating: 4.8,
    totalReviews: 1180,
    reviews: [
      {
        id: 'cs-rev-1',
        author: 'Filipe Ribeiro',
        location: 'Matosinhos',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: '2 Unidades',
        title: 'A água escorre logo no para-brisas e capô',
        body: 'Apliquei no meu carro preto e ficou com um brilho impressionante. Quando chove parece que a água foge da pintura.',
      },
      {
        id: 'cs-rev-2',
        author: 'Bruno Magalhães',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '3 Unidades + 1 Grátis',
        title: 'Rende muito e é fácil de espalhar',
        body: 'Usei nos carros cá de casa e na mota. As jantes agora lavam-se muito mais depressa porque o pó dos travões não agarra tanto.',
      },
      {
        id: 'cs-rev-3',
        author: 'Henrique Gomes',
        location: 'Aveiro',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '1 Unidade',
        title: 'Disfarçou os micro-riscos das lavagens',
        body: 'O verniz parecia baço ao sol e ganhou logo profundidade. Excelente alternativa às ceras comuns que saem à segunda lavagem.',
      },
      {
        id: 'cs-rev-4',
        author: 'Paulo Antunes',
        location: 'Viseu',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '2 Unidades',
        title: 'Bom produto e entrega rápida',
        body: 'Chegou em 48 h. Recomendo trabalhar à sombra com dois panos de microfibra bons para um resultado perfeito.',
      },
    ],
  },
  faqs: [
    {
      id: 'cs-faq-1',
      question: 'O que vem exatamente incluído na embalagem?',
      answer:
        'Recebe o frasco concentrado de 100 ml de CrystalSerum na sua embalagem (ou 2 / 4 frascos conforme o pack), permitindo utilizar os seus panos e aplicadores preferidos.',
    },
    {
      id: 'cs-faq-2',
      question: 'Como atua sobre oxidação ligeira na carroçaria?',
      answer:
        'Contém inibidores que penetram e travam a corrosão superficial ligeira, selando a zona com uma película impermeável. Oxidação profunda requer lixagem prévia.',
    },
    {
      id: 'cs-faq-3',
      question: 'É seguro para qualquer cor de pintura?',
      answer:
        'Sim, é 100% seguro para verniz transparente, pinturas brilhantes, metalizadas e peroladas de qualquer cor. Em pinturas mate teste primeiro numa pequena área.',
    },
    {
      id: 'cs-faq-4',
      question: 'Preciso de equipamento profissional para aplicar?',
      answer:
        'Não. Basta aplicar poucas gotas sobre a pintura limpa, espalhar por pequenas secções e lustrar com um pano de microfibra antes de secar.',
    },
    {
      id: 'cs-faq-5',
      question: 'Quanto tempo dura a proteção 9H?',
      answer:
        'A camada protetora e a repelência à água duram até 12 meses, consoante o clima e os cuidados de lavagem.',
    },
  ],
};

const EYEPRINT_LANDING: ProductLandingConfig = {
  slug: 'eyeprint',
  route: '/eyeprint',
  name: 'EyePrint™ — Eyeliner Carimbo Perfeito Instantâneo',
  shortName: 'EyePrint™ Eyeliner',
  faqTitle: 'Perguntas frequentes sobre o eyeliner EyePrint™',
  tagline: 'Delineado simétrico em 3 segundos, resistente à água, suor e longa duração.',
  badge: 'Olhar Definido · Para ela',
  category: 'Para ela',
  categorySlug: 'para-ela',
  theme: {
    accent: '#C23B73',
    accentHover: '#9E2B5B',
    accentSoft: '#FDF2F8',
    pastelBg: '#FDF0F5',
    borderAccent: '#F5B8D0',
  },
  hero: {
    eyebrow: 'Para ela · Eyeliner Duplo com Carimbo 2 em 1',
    title: 'Delineado simétrico e intenso em 3 segundos sem tremer a mão',
    subtitle:
      'O EyePrint™ combina uma ponta carimbo específica para cada olho com ponta delineadora precisa numa fórmula preta intensa, à prova de água e de secagem rápida.',
    rating: 4.8,
    reviewsCount: 1236,
    gallery: [
      {
        src: '/images/original/eyeprint/eyeprint-1.webp',
        alt: 'Eyeliner EyePrint™ duplo com carimbo e ponta fina',
        label: 'Vista principal',
      },
      {
        src: '/images/original/eyeprint/eyeprint-2.webp',
        alt: 'Resultado de delineado simétrico nos dois olhos com EyePrint™',
        label: 'Simetria perfeita',
      },
      {
        src: '/images/original/eyeprint/eyeprint-3.webp',
        alt: 'Aplicação rápida do carimbo EyePrint™ em 3 segundos',
        label: 'Pronto em 3 seg',
      },
      {
        src: '/images/original/eyeprint/eyeprint-4.webp',
        alt: 'Fórmula à prova de água e suor EyePrint™',
        label: 'Resistente à água',
      },
      {
        src: '/images/original/eyeprint/eyeprint-5.webp',
        alt: 'Ponta de precisão para unir o traço do eyeliner EyePrint™',
        label: 'Acabamento intenso',
      },
    ],
    highlights: [
      'Design duplo com carimbo esquerdo e direito para simetria sem esforço',
      'Fórmula preta pigmentada 100% resistente à água, suor e lágrimas',
      'Secagem rápida em segundos sem borrar nem transferir ao piscar os olhos',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: '1 × EyePrint™ Duplo (carimbo esquerdo + direito) para 2–3 meses de uso',
      units: 1,
      price: 29.99,
      compareAt: 39.99,
      discountLabel: '-25%',
      savingsLabel: 'Poupe 10,00 €',
      image: '/images/original/eyeprint/eyeprint-1.webp',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: '2 × EyePrint™ — um para o toucador e outro para levar na mala',
      units: 2,
      price: 36.99,
      compareAt: 56.99,
      discountLabel: '-35%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/eyeprint/eyeprint-1.webp',
      isPopular: false,
    },
    {
      id: 'pack-3-softglow',
      title: '3 + 1 Base SoftGlow oferta',
      subtitle: '3 × EyePrint™ + 1 Base de maquilhagem SoftGlow de oferta',
      badge: 'Oferta especial',
      units: 4,
      price: 43.99,
      compareAt: 73.99,
      discountLabel: '-41%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/eyeprint/eyeprint-1.webp',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'ep-story-1',
      eyebrow: '01 · Delineado Sem Esforço',
      title: 'O fim dos olhos desiguais e das tentativas repetidas ao espelho',
      htmlBody:
        'Com uma ponta carimbo desenhada especificamente para o olho esquerdo e outra para o direito, o <strong>EyePrint™</strong> garante o ângulo exato em segundos — mesmo para quem nunca acertou num eyeliner líquido tradicional.',
      image: '/images/original/eyeprint/eyeprint-2.webp',
      imageAlt: 'Delineado simétrico nos dois olhos conseguido com EyePrint™',
      highlights: [
        'Carimbo ergonómico adaptado a cada olho',
        'Ponta fina oposta para ligar e preencher o traço',
        'Ganhe tempo todas as manhãs',
      ],
    },
    {
      id: 'ep-story-2',
      eyebrow: '02 · Fórmula Longa Duração',
      title: 'Preto intenso à prova de água e suor o dia inteiro',
      htmlBody:
        'A tinta altamente pigmentada fixa-se em poucos segundos e mantém o <strong>acabamento definido durante horas</strong> sem borrar com a humidade, calor ou lágrimas.',
      image: '/images/original/eyeprint/eyeprint-4.webp',
      imageAlt: 'Resistência à água da fórmula EyePrint™',
      highlights: [
        'Secagem rápida sem transferir na pálpebra',
        'Adequado para peles sensíveis',
        'Dura o dia todo sem retoques constantes',
      ],
    },
    {
      id: 'ep-story-3',
      eyebrow: '03 · Portátil e Preciso',
      title: 'Tamanho compacto com tampa segura para a sua bolsa de maquilhagem',
      htmlBody:
        'Leve o <strong>EyePrint™</strong> consigo para o trabalho, viagens ou jantares sem receio de derrames. O formato compacto e a vedação firme mantêm a tinta sempre fresca para 2 a 3 meses de utilização regular.',
      image: '/images/original/eyeprint/eyeprint-5.webp',
      imageAlt: 'Ponta fina de precisão do eyeliner EyePrint™',
      highlights: [
        'Rende cerca de 2 a 3 meses com uso frequente',
        'Fácil de remover com desmaquilhante bifásico ou água micelar',
        'Design leve e seguro para transportar na mala',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Modo de aplicação',
    title: 'Três passos para um olhar perfeito em segundos',
    subtitle: 'Simples mesmo para principiantes em maquilhagem.',
    steps: [
      {
        stepNumber: '01',
        title: 'Limpe a oleosidade da pálpebra',
        description:
          'Passe um lenço ou disco de algodão na zona do olho (e um pouco de pó fixador se tiver pálpebra oleosa) para máxima fixação.',
        durationLabel: '10 seg',
        image: '/images/original/eyeprint/eyeprint-1.webp',
        imageAlt: 'Preparação da pele antes de usar o carimbo EyePrint™',
      },
      {
        stepNumber: '02',
        title: 'Carimbe o canto externo (1–2 seg)',
        description:
          'Pressione suavemente o carimbo correspondente ao olho durante 1 a 2 segundos e retire rapidamente na vertical.',
        durationLabel: '3 seg',
        image: '/images/original/eyeprint/eyeprint-3.webp',
        imageAlt: 'Carimbo do eyeliner aplicado no canto externo do olho',
      },
      {
        stepNumber: '03',
        title: 'Una o traço com a ponta fina',
        description:
          'Utilize a ponta delineadora para ligar a cauda à linha das pestanas e volte a tapar bem, guardando na horizontal.',
        durationLabel: '5 seg',
        image: '/images/original/eyeprint/eyeprint-2.webp',
        imageAlt: 'Resultado final simétrico e definido com EyePrint™',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Detalhes do Eyeliner EyePrint™',
    subtitle: 'Precisão, pigmentação e durabilidade num único produto.',
    items: [
      { label: 'Formato', value: 'Caneta dupla: carimbo esquerdo/direito + ponta fina' },
      { label: 'Cor', value: 'Preto intenso de alta pigmentação' },
      { label: 'Resistência', value: 'À prova de água, suor e humidade' },
      { label: 'Secagem', value: 'Rápida (evita manchas e transferências)' },
      { label: 'Tipo de pele', value: 'Adequado a todos os tipos de pele, incluindo sensível' },
      { label: 'Durabilidade estimada', value: '2 a 3 meses por unidade com utilização frequente' },
    ],
    includedInBox: [
      '1, 2 ou 3 × EyePrint™ Eyeliner Carimbo (consoante o pack escolhido)',
      '1 × Base de maquilhagem SoftGlow de oferta no pack 3+1',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'O que dizem as clientes portuguesas',
    averageRating: 4.8,
    totalReviews: 1236,
    reviews: [
      {
        id: 'ep-rev-1',
        author: 'Cláudia Teixeira',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 2 dias',
        verifiedPack: '3 + 1 Base SoftGlow oferta',
        title: 'Finalmente os dois olhos ficam iguais',
        body: 'Demorava dez minutos todas as manhãs e acabava sempre por limpar um olho. Agora carimbo em três segundos e fica simétrico.',
      },
      {
        id: 'ep-rev-2',
        author: 'Raquel Pires',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 6 dias',
        verifiedPack: '2 Unidades',
        title: 'Aguenta o dia todo no trabalho',
        body: 'Não borra nada mesmo em dias húmidos. A base que pedi no pack também tem um acabamento muito natural.',
      },
      {
        id: 'ep-rev-3',
        author: 'Catarina Vieira',
        location: 'Braga',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '1 Unidade',
        title: 'Super fácil para principiantes',
        body: 'Nunca tive jeito para eyeliner e com este acerto à primeira. Chegou muito bem embalado.',
      },
      {
        id: 'ep-rev-4',
        author: 'Inês Ferreira',
        location: 'Setúbal',
        rating: 4,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '2 Unidades',
        title: 'Preto intenso e seca depressa',
        body: 'Seguindo a dica de guardar na horizontal dura imenso tempo sem secar a ponta.',
      },
    ],
  },
  faqs: [
    {
      id: 'ep-faq-1',
      question: 'Borra com o calor, suor ou chuva ligeira?',
      answer:
        'Não. A fórmula à prova de água mantém o traço definido durante horas mesmo com suor ou humidade. Em pálpebras oleosas recomendamos aplicar um toque de pó fixador antes.',
    },
    {
      id: 'ep-faq-2',
      question: 'É fácil de usar para quem nunca soube fazer delineado?',
      answer:
        'Sim. O carimbo cria imediatamente o ângulo simétrico nos dois olhos e a ponta fina serve apenas para unir o traço.',
    },
    {
      id: 'ep-faq-3',
      question: 'É adequado para pele ou olhos sensíveis?',
      answer:
        'Sim, a fórmula é suave, confortável e de secagem rápida para todos os tipos de pele.',
    },
    {
      id: 'ep-faq-4',
      question: 'Quanto tempo dura cada unidade?',
      answer:
        'Com utilização frequente dura cerca de 2 a 3 meses. Lembre-se de tapar bem após usar e guardar na posição horizontal.',
    },
    {
      id: 'ep-faq-5',
      question: 'Como devo pressionar o carimbo para um traço limpo?',
      answer:
        'Com pressão mínima: encoste na pálpebra durante 1 a 2 segundos e levante na vertical de forma limpa.',
    },
  ],
};

const BUZZOFF_LANDING: ProductLandingConfig = {
  slug: 'buzzoff',
  route: '/buzzoff',
  name: 'BuzzOff™ — Repelente Elétrico de Pragas Domésticas',
  shortName: 'BuzzOff™ Repelente',
  faqTitle: 'Perguntas frequentes sobre o repelente BuzzOff™',
  tagline: 'Ondas ultrassónicas silenciosas de até 120 m² sem químicos, cheiros nem recargas.',
  badge: 'Casa Protegida · Casa e Limpeza',
  category: 'Casa e Limpeza',
  categorySlug: 'casa-e-limpeza',
  theme: {
    accent: '#1D63D8',
    accentHover: '#164EAD',
    accentSoft: '#EFF6FF',
    pastelBg: '#EFF5FE',
    borderAccent: '#93C5FD',
  },
  hero: {
    eyebrow: 'Casa e Limpeza · Tecnologia Ultrassónica Sem Químicos',
    title: 'Afaste insetos e pragas da sua casa em silêncio e sem produtos tóxicos',
    subtitle:
      'Basta ligar o BuzzOff™ à tomada para criar um perímetro ultrassónico (22–65 kHz) com alcance até 120 m², seguro para crianças, cães e gatos e sem filtros para substituir.',
    rating: 4.8,
    reviewsCount: 1178,
    gallery: [
      {
        src: '/images/original/buzzoff/buzzoff-1.webp',
        alt: 'Dispositivo repelente elétrico ultrassónico BuzzOff™',
        label: 'Vista principal',
      },
      {
        src: '/images/original/buzzoff/buzzoff-2.jpg',
        alt: 'BuzzOff™ ligado numa tomada doméstica em sala familiar',
        label: 'Plug & Forget',
      },
      {
        src: '/images/original/buzzoff/buzzoff-3.jpg',
        alt: 'Cobertura até 120 m² em modo silencioso e seguro para animais',
        label: 'Seguro para animais',
      },
      {
        src: '/images/original/buzzoff/buzzoff-4.webp',
        alt: 'Proteção contínua contra mosquitos e insetos sem químicos',
        label: 'Sem químicos',
      },
      {
        src: '/images/original/buzzoff/buzzoff-5.webp',
        alt: 'Consumo mínimo inferior a 3 W em funcionamento 24 horas',
        label: 'Baixo consumo',
      },
    ],
    highlights: [
      '100% isento de pesticidas, cheiros, fumo ou armadilhas sujas',
      'Seguro para crianças, cães, gatos, aves e peixes (22–65 kHz)',
      'Alcance até 120 m² em espaço aberto com consumo inferior a 3 W',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: 'Ideal para apartamento T1/T2 (sala + quarto)',
      units: 2,
      price: 27.99,
      compareAt: 39.99,
      discountLabel: '-30%',
      savingsLabel: 'Poupe 12,00 €',
      image: '/images/original/buzzoff/buzzoff-1.webp',
      isPopular: false,
    },
    {
      id: 'pack-4',
      title: '4 Unidades',
      subtitle: 'Cobertura recomendada para apartamento amplo ou moradia de 1 piso',
      units: 4,
      price: 34.99,
      compareAt: 49.99,
      discountLabel: '-30%',
      savingsLabel: 'Poupe 15,00 €',
      image: '/images/original/buzzoff/buzzoff-1.webp',
      isPopular: true,
    },
    {
      id: 'pack-6',
      title: '6 Unidades',
      subtitle: 'Proteção total para moradias de vários pisos, garagem e cozinha',
      badge: 'Casa completa',
      units: 6,
      price: 39.99,
      compareAt: 59.99,
      discountLabel: '-33%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/buzzoff/buzzoff-1.webp',
      isPopular: false,
    },
  ],
  storyBlocks: [
    {
      id: 'bo-story-1',
      eyebrow: '01 · Defesa Inteligente',
      title: 'Ondas biónicas que repelem em vez de espalhar veneno',
      htmlBody:
        'Em vez de sprays tóxicos ou pastilhas que libertam cheiros químicos no ar que respira, o <strong>BuzzOff™</strong> emite frequências ultrassónicas entre <strong>22 e 65 kHz</strong> que incomodam o sistema sensorial de insetos e pequenas pragas, levando-os a abandonar a casa.',
      image: '/images/original/buzzoff/buzzoff-4.webp',
      imageAlt: 'Funcionamento sem químicos do repelente BuzzOff™',
      highlights: [
        'Sem odores, fumo nem resíduos químicos',
        'Inaudível para o ouvido humano',
        'Alternativa limpa e ética às armadilhas',
      ],
    },
    {
      id: 'bo-story-2',
      eyebrow: '02 · Segurança Familiar',
      title: 'Totalmente seguro para bebés, cães e gatos',
      htmlBody:
        'As frequências calibradas do <strong>BuzzOff™</strong> atuam apenas sobre o sistema sensorial das pragas domésticas. Pode utilizá-lo nos quartos das crianças, na cozinha e junto às camas dos seus animais de estimação com total tranquilidade.',
      image: '/images/original/buzzoff/buzzoff-3.jpg',
      imageAlt: 'Família e animais protegidos em casa com BuzzOff™',
      highlights: [
        'Seguro na presença de cães, gatos, aves e peixes',
        'Sem líquidos nem peças quentes ao alcance das crianças',
        'Funcionamento silencioso 24 horas por dia',
      ],
    },
    {
      id: 'bo-story-3',
      eyebrow: '03 · Ligue e Esqueça',
      title: 'Cobertura até 120 m² sem recargas nem manutenção',
      htmlBody:
        'Com consumo ultrabaixo (<strong>menos de 3 W</strong>), não precisa de filtros, cartuchos nem substituições mensais. Ligue uma unidade em cada divisão principal para evitar pontos cegos atrás de paredes espessas.',
      image: '/images/original/buzzoff/buzzoff-2.jpg',
      imageAlt: 'BuzzOff™ ligado na tomada com consumo inferior a 3 W',
      highlights: [
        'Alcance efetivo até 120 m² em espaço aberto',
        'Zero custos recorrentes com recargas',
        'Basta ligar à tomada europeia padrão',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Sistema Plug & Forget',
    title: 'Três passos simples para proteger a casa todo o ano',
    subtitle: 'Instalação imediata sem configurações complicadas.',
    steps: [
      {
        stepNumber: '01',
        title: 'Escolha uma tomada desimpedida',
        description:
          'Ligue o BuzzOff™ numa tomada livre em cada divisão principal, evitando colocá-lo diretamente atrás de cortinas grossas ou sofás.',
        durationLabel: '10 seg',
        image: '/images/original/buzzoff/buzzoff-2.jpg',
        imageAlt: 'Ligação do BuzzOff™ numa tomada livre da divisão',
      },
      {
        stepNumber: '02',
        title: 'Deixe atuar de forma contínua',
        description:
          'O perímetro ultrassónico começa a emitir imediatamente com consumo inferior a 3 W, obrigando as pragas a sair dos esconderijos.',
        durationLabel: '1.ª semana',
        image: '/images/original/buzzoff/buzzoff-5.webp',
        imageAlt: 'Funcionamento contínuo em modo silencioso BuzzOff™',
      },
      {
        stepNumber: '03',
        title: 'Desfrute de um ambiente limpo e tranquilo',
        description:
          'Entre a primeira e a terceira semana de uso contínuo nota-se a estabilização completa sem insetos nem manutenção.',
        durationLabel: '24 h/dia',
        image: '/images/original/buzzoff/buzzoff-3.jpg',
        imageAlt: 'Casa protegida em silêncio com BuzzOff™',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações BuzzOff™',
    subtitle: 'Proteção contínua com eficiência energética máxima.',
    items: [
      { label: 'Tecnologia', value: 'Ondas ultrassónicas biónicas (22–65 kHz)' },
      { label: 'Área de cobertura', value: 'Até 120 m² por unidade (espaço aberto)' },
      { label: 'Consumo elétrico', value: 'Ultrabaixo (< 3 W)' },
      { label: 'Segurança', value: 'Inofensivo para pessoas, cães, gatos, aves e peixes' },
      { label: 'Manutenção', value: 'Zero recargas, zero filtros e zero líquidos' },
      { label: 'Ligação', value: 'Tomada elétrica padrão (Plug-and-Forget)' },
    ],
    includedInBox: [
      '2, 4 ou 6 × Unidades BuzzOff™ consoante o pack escolhido',
      'Manual de posicionamento ideal em Português',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Resultados reais em casas portuguesas',
    averageRating: 4.8,
    totalReviews: 1178,
    reviews: [
      {
        id: 'bo-rev-1',
        author: 'Nuno Baptista',
        location: 'Faro',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: '4 Unidades',
        title: 'Acabaram os mosquitos à noite sem sprays',
        body: 'Tenho duas crianças pequenas e não queria inseticidas nos quartos. Coloquei um em cada quarto e na sala e notámos logo diferença.',
      },
      {
        id: 'bo-rev-2',
        author: 'Mónica Duarte',
        location: 'Santarém',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '6 Unidades',
        title: 'Ótimo para moradia perto de campo',
        body: 'Nos primeiros dias apareceram mais formigas a sair e depois desapareceram por completo. O cão e o gato nem notam.',
      },
      {
        id: 'bo-rev-3',
        author: 'Duarte Cardoso',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '2 Unidades',
        title: 'Silencioso e sem gastar recargas',
        body: 'Já poupei imenso em recargas líquidas. Liga-se à tomada e não faz barulho nenhum.',
      },
      {
        id: 'bo-rev-4',
        author: 'Teresa Azevedo',
        location: 'Leiria',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '4 Unidades',
        title: 'Recomendo uma unidade por divisão',
        body: 'Como temos paredes grossas na casa antiga, o pack de 4 deu exatamente para cobrir todas as divisões.',
      },
    ],
  },
  faqs: [
    {
      id: 'bo-faq-1',
      question: 'É seguro para cães, gatos e crianças?',
      answer:
        'Sim. As ondas biónicas afetam apenas o sistema sensorial das pragas, sendo totalmente inofensivas e inodoras para pessoas, cães, gatos, aves e peixes.',
    },
    {
      id: 'bo-faq-2',
      question: 'Quanto tempo demora a fazer efeito?',
      answer:
        'Começa a atuar imediatamente, com melhores resultados entre a 1.ª e a 3.ª semana de uso contínuo. Nos primeiros dias pode notar mais movimento enquanto as pragas abandonam os esconderijos.',
    },
    {
      id: 'bo-faq-3',
      question: 'Quantas unidades preciso para a minha casa?',
      answer:
        'Cada unidade cobre até 120 m² em espaço aberto. Para casas com vários quartos, andares ou paredes espessas, recomendamos 1 unidade por divisão principal.',
    },
    {
      id: 'bo-faq-4',
      question: 'Faz algum ruído audível durante a noite?',
      answer:
        'Não. Opera na faixa dos 22–65 kHz, acima da audição humana, garantindo silêncio absoluto.',
    },
    {
      id: 'bo-faq-5',
      question: 'Precisa de recargas, líquidos ou manutenção?',
      answer:
        'Nenhum. É um sistema Plug-and-Forget sem consumíveis e com consumo elétrico inferior a 3 W.',
    },
  ],
};

const AUBRY_LANDING: ProductLandingConfig = {
  slug: 'aubry',
  route: '/aubry',
  name: 'Aubry — Sementes de Aubrieta «O Manto de Deus»',
  shortName: 'Aubry Sementes Roxas',
  faqTitle: 'Perguntas frequentes sobre as sementes Aubry',
  tagline: 'Flores perenes tapizantes de cor roxa uniforme para muros, rochas e taludes.',
  badge: 'Floração Perene · Sementes',
  category: 'Sementes',
  categorySlug: 'sementes',
  theme: {
    accent: '#6D28D9',
    accentHover: '#5B21B6',
    accentSoft: '#F5F3FF',
    pastelBg: '#F5F0FD',
    borderAccent: '#C4B5FD',
  },
  hero: {
    eyebrow: 'Sementes · Variedade Perene Tapizante Roxa',
    title: 'Cubra muros, pedras e inclinações com um manto roxo vivo ano após ano',
    subtitle:
      'As sementes de Aubrieta Aubry — conhecidas como «O Manto de Deus» — germinam rapidamente ao sol e formam um tapete floral denso sempre em tom roxo intenso, mesmo em solos pobres e rochosos.',
    rating: 4.9,
    reviewsCount: 540,
    gallery: [
      {
        src: '/images/original/aubry/aubry-1.webp',
        alt: 'Floração roxa intensa das sementes Aubry em jardim de rochas',
        label: 'Floração roxa',
      },
      {
        src: '/images/original/aubry/aubry-2.webp',
        alt: 'Efeito cascata roxa em muro de pedra com Aubry',
        label: 'Efeito cascata',
      },
      {
        src: '/images/original/aubry/aubry-3.webp',
        alt: 'Cobertura densa que ajuda a travar ervas daninhas',
        label: 'Poder tapizante',
      },
      {
        src: '/images/original/aubry/aubry-4.webp',
        alt: 'Resistência ao sol pleno e solos rochosos pobres',
        label: 'Alta resistência',
      },
      {
        src: '/images/original/aubry/aubry-5.webp',
        alt: 'Bordadura florida de jardim com Aubrieta Aubry',
        label: 'Ciclo perene',
      },
    ],
    highlights: [
      'Cor 100% roxa uniforme garantida sem misturas aleatórias',
      'Ciclo perene: semeie uma vez e desfrute da floração todos os anos',
      'Prospera em fendas de pedra, muros, taludes e floreiras altas',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: '1000-sementes',
      title: '1.000 Sementes',
      subtitle: '1 embalagem com 1.000 sementes selecionadas de Aubrieta roxa',
      units: 1,
      price: 24.99,
      compareAt: 34.99,
      discountLabel: '-29%',
      savingsLabel: 'Poupe 10,00 €',
      image: '/images/original/aubry/aubry-1.webp',
      isPopular: false,
    },
    {
      id: '2000-sementes',
      title: '2.000 Sementes',
      subtitle: '2 embalagens (2.000 sementes) para cobrir muros e bordaduras',
      units: 2,
      price: 29.99,
      compareAt: 49.99,
      discountLabel: '-40%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/aubry/aubry-1.webp',
      isPopular: true,
    },
    {
      id: '3000-1000-gratis',
      title: '3.000 + 1.000 Grátis',
      subtitle: '4.000 sementes no total para transformar grandes taludes e jardins',
      badge: 'Melhor valor',
      units: 4,
      price: 34.99,
      compareAt: 64.99,
      discountLabel: '-46%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/aubry/aubry-1.webp',
      isPopular: false,
    },
  ],
  storyBlocks: [
    {
      id: 'au-story-1',
      eyebrow: '01 · Poder Tapizante',
      title: 'Um tapete floral denso onde quase nada cresce',
      htmlBody:
        'A <strong>Aubrieta Aubry</strong> evoluiu para encontrar nutrientes nas fendas mais estreitas entre pedras e muros. Ao crescer em condições de sol pleno, forma uma cobertura compacta em cascata que embeleza e reduz naturalmente o aparecimento de ervas daninhas.',
      image: '/images/original/aubry/aubry-2.webp',
      imageAlt: 'Muro de pedra coberto por cascata roxa de Aubry',
      highlights: [
        'Ideal para jardins de rochas, muros e vasos altos',
        'Suporta exposição solar direta e solos pobres',
        'Reduz o espaço para ervas infestantes',
      ],
    },
    {
      id: 'au-story-2',
      eyebrow: '02 · Cor Sempre Uniforme',
      title: 'Roxo profundo consistente sem surpresas de mistura',
      htmlBody:
        'Ao contrário de pacotes genéricos com cores misturadas que quebram o desenho do jardim, a seleção <strong>Aubry</strong> garante floração <strong>sempre em tom roxo intenso</strong>, contrastando com a folhagem verde perene.',
      image: '/images/original/aubry/aubry-3.webp',
      imageAlt: 'Pétalas roxas uniformes da variedade Aubry',
      highlights: [
        'Tonalidade roxa pura e vibrante',
        'Atrai borboletas e polinizadores ao jardim',
        'Folhagem verde persistente entre florações',
      ],
    },
    {
      id: 'au-story-3',
      eyebrow: '03 · Investimento Perene',
      title: 'Sementeira única para florir ano após ano',
      htmlBody:
        'Por ser uma planta <strong>perene</strong>, depois de estabelecida regressa com ainda mais força a cada primavera. Basta uma poda ligeira após a floração para manter o formato compacto e estimular novos rebentos.',
      image: '/images/original/aubry/aubry-5.webp',
      imageAlt: 'Bordadura perene florida ano após ano com Aubry',
      highlights: [
        'Não precisa de comprar novas sementes todos os anos',
        'Manutenção mínima após enraizamento',
        'Excelente taxa de germinação na primavera',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Guia de cultivo',
    title: 'Três passos simples para semear e ver florescer',
    subtitle: 'Fácil mesmo para quem está a começar o primeiro jardim.',
    steps: [
      {
        stepNumber: '01',
        title: 'Espalhe sobre solo bem drenado',
        description:
          'Distribua as sementes uniformemente sobre a terra limpa (se o solo for argiloso, misture um pouco de areia ou gravilha fina) sem as enterrar fundo.',
        durationLabel: '5 min',
        image: '/images/original/aubry/aubry-4.webp',
        imageAlt: 'Preparação do solo drenado e rochoso para Aubry',
      },
      {
        stepNumber: '02',
        title: 'Pulverize água e dê sol pleno',
        description:
          'Mantenha a terra húmida com pulverização suave — sem encharcar — num local com pelo menos 6 horas de sol direto por dia.',
        durationLabel: 'Germinação',
        image: '/images/original/aubry/aubry-3.webp',
        imageAlt: 'Germinação saudável ao sol pleno das sementes Aubry',
      },
      {
        stepNumber: '03',
        title: 'Desfrute do manto roxo e pode ligeiramente',
        description:
          'Após a floração exuberante da primavera, faça uma poda suave para manter a forma densa para a época seguinte.',
        durationLabel: 'Perene',
        image: '/images/original/aubry/aubry-2.webp',
        imageAlt: 'Floração plena em cascata das flores Aubry',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha botânica',
    title: 'Características das Sementes Aubry',
    subtitle: 'Seleção perene resistente para o clima português.',
    items: [
      { label: 'Espécie', value: 'Aubrieta («O Manto de Deus») — variedade tapizante' },
      { label: 'Ciclo de vida', value: 'Planta perene (floresce ano após ano)' },
      { label: 'Cor da floração', value: 'Roxo profundo uniforme' },
      { label: 'Exposição solar', value: 'Sol pleno (mínimo 6 horas diárias recomendadas)' },
      { label: 'Tipo de solo', value: 'Bem drenado; ideal para pedras, muros e taludes' },
      { label: 'Época recomendada', value: 'Primavera para enraizamento rápido antes do inverno' },
    ],
    includedInBox: [
      '1.000, 2.000 ou 4.000 × Sementes selecionadas Aubry consoante o pack',
      'Guia de sementeira e cuidados em Português',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Jardins portugueses transformados pela Aubry',
    averageRating: 4.9,
    totalReviews: 540,
    reviews: [
      {
        id: 'au-rev-1',
        author: 'António Sousa',
        location: 'Viana do Castelo',
        rating: 5,
        dateLabel: 'Há 4 dias',
        verifiedPack: '2.000 Sementes',
        title: 'Cobriu o muro de granito da entrada',
        body: 'Espalhei nas fendas de um muro antigo na primavera e em poucas semanas formou uma cascata roxa incrível. Já rebentou outra vez este ano.',
      },
      {
        id: 'au-rev-2',
        author: 'Mafalda Ribeiro',
        location: 'Évora',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '3.000 + 1.000 Grátis',
        title: 'Aguentou o calor alentejano ao sol',
        body: 'Tinha um talude inclinado onde nada pegava. Misturei um pouco de areia na terra e agora está todo tapado de roxo.',
      },
      {
        id: 'au-rev-3',
        author: 'Filipe Rocha',
        location: 'Coimbra',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '1.000 Sementes',
        title: 'Cor uniforme sem misturas',
        body: 'Adorei porque saíram todas no mesmo tom roxo profundo, exatamente como nas fotografias. Atrai imensas borboletas.',
      },
      {
        id: 'au-rev-4',
        author: 'Helena Baptista',
        location: 'Sintra',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '2.000 Sementes',
        title: 'Boa taxa de germinação',
        body: 'Segui as instruções de pulverizar água sem encharcar e germinaram depressa. Recomendo.',
      },
    ],
  },
  faqs: [
    {
      id: 'au-faq-1',
      question: 'Crescem mesmo entre pedras e muros?',
      answer:
        'Sim. As raízes da Aubrieta estão adaptadas para procurar humidade nas fendas entre pedras, sendo ideais para muros, rochas e taludes.',
    },
    {
      id: 'au-faq-2',
      question: 'Qual é a melhor altura para semear?',
      answer:
        'A primavera é a época ideal para permitir que a planta desenvolva raízes fortes, embora em zonas amenas também possa semear no início do outono.',
    },
    {
      id: 'au-faq-3',
      question: 'E se o meu solo for muito argiloso?',
      answer:
        'Como a Aubrieta prefere drenagem rápida, basta misturar um pouco de areia ou gravilha fina na zona de sementeira para evitar o encharcamento.',
    },
    {
      id: 'au-faq-4',
      question: 'As flores voltam todos os anos?',
      answer:
        'Sim, trata-se de uma espécie perene: semeia uma única vez e volta a florescer na primavera seguinte.',
    },
    {
      id: 'au-faq-5',
      question: 'Quantas sementes vêm em cada embalagem?',
      answer:
        'Pode escolher entre 1.000 sementes, 2.000 sementes ou a oferta especial de 3.000 + 1.000 sementes grátis (4.000 no total).',
    },
  ],
};

const LOOM_LANDING: ProductLandingConfig = {
  slug: 'loom',
  route: '/loom',
  name: 'Loom — Painel Luminoso Inteligente para Leitura',
  shortName: 'Loom Painel Leitura',
  faqTitle: 'Perguntas frequentes sobre o painel de leitura Loom',
  tagline: 'Ilumina apenas a página do livro com luz quente regulável e bateria USB-C sem fios.',
  badge: 'Leitura Confortável · Tecnologia',
  category: 'Tecnologia',
  categorySlug: 'tecnologia',
  theme: {
    accent: '#0F766E',
    accentHover: '#0D5E58',
    accentSoft: '#F0FDFA',
    pastelBg: '#EDF7F5',
    borderAccent: '#99F6E4',
  },
  hero: {
    eyebrow: 'Tecnologia · Acrílico Ótico Sem Cintilação',
    title: 'Leia na cama à noite sem incomodar quem dorme ao seu lado',
    subtitle:
      'O painel transparente Loom pousa diretamente sobre a página do livro e distribui uma luz quente uniforme apenas onde está a ler — sem cabos, sem encandear e com indicador digital de bateria.',
    rating: 4.8,
    reviewsCount: 1352,
    gallery: [
      {
        src: '/images/original/loom/loom-1.jpg',
        alt: 'Painel luminoso inteligente Loom sobre livro aberto à noite',
        label: 'Vista principal',
      },
      {
        src: '/images/original/loom/loom-2.jpg',
        alt: 'Iluminação uniforme da página inteira sem cintilação Loom',
        label: 'Luz uniforme',
      },
      {
        src: '/images/original/loom/loom-3.jpg',
        alt: 'Acrílico ótico resistente a riscos e moldura ABS Loom',
        label: 'Acrílico ótico',
      },
      {
        src: '/images/original/loom/loom-4.jpg',
        alt: 'Bateria recarregável por USB-C com visor LED Loom',
        label: 'Sem fios USB-C',
      },
      {
        src: '/images/original/loom/loom-5.jpg',
        alt: 'Leitura noturna tranquila sem acender o candeeiro de cabeceira',
        label: 'Leitura noturna',
      },
    ],
    highlights: [
      'Direciona 100% da luz para a página sem iluminar o quarto todo',
      'Brilho regulável com luz quente suave que reduz a fadiga ocular',
      'Bateria de lítio recarregável via USB-C com ecrã indicador de carga',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: '1 × Painel Luminoso Loom com cabo de carregamento incluído',
      units: 1,
      price: 32.99,
      compareAt: 42.99,
      discountLabel: '-23%',
      savingsLabel: 'Poupe 10,00 €',
      image: '/images/original/loom/loom-1.jpg',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: '2 × Painéis Loom — ideal para casal ou oferecer a quem gosta de ler',
      badge: 'Pack 2 unidades',
      units: 2,
      price: 42.99,
      compareAt: 62.99,
      discountLabel: '-32%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/loom/loom-1.jpg',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'lm-story-1',
      eyebrow: '01 · Luz Direcionada',
      title: 'Fim às discussões por causa do candeeiro ligado na cama',
      htmlBody:
        'Ao contrário dos candeeiros de mesa que iluminam toda a divisão ou das molas de leitura que criam sombras duras, o painel em acrílico ótico do <strong>Loom</strong> conduz a luz diretamente para as linhas do livro sem dispersão lateral.',
      image: '/images/original/loom/loom-5.jpg',
      imageAlt: 'Leitura noturna tranquila com o painel Loom sem incomodar',
      highlights: [
        'Ilumina a página por completo sem sombras',
        'Mantém o resto do quarto escuro para quem descansa',
        'Serve também como marcador de livro elegante',
      ],
    },
    {
      id: 'lm-story-2',
      eyebrow: '02 · Proteção Ocular',
      title: 'Luz quente regulável e sem cintilação para ler sem cansar a vista',
      htmlBody:
        'Os LEDs de baixo consumo emitem uma tonalidade quente confortável e livre de cintilação (flicker-free). Pode ajustar a intensidade consoante a escuridão do ambiente para proteger os olhos antes de dormir.',
      image: '/images/original/loom/loom-2.jpg',
      imageAlt: 'Distribuição uniforme de luz quente na página com Loom',
      highlights: [
        'Intensidade de brilho regulável ao seu gosto',
        'Acrílico de elevada transparência resistente a riscos',
        'Conforto visual em sessões longas de leitura',
      ],
    },
    {
      id: 'lm-story-3',
      eyebrow: '03 · Sem Fios nem Pilhas',
      title: 'Bateria recarregável por USB-C com ecrã de percentagem',
      htmlBody:
        'Leve o <strong>Loom</strong> na mochila, em viagens de comboio ou avião e na mesa de cabeceira. A bateria integrada recarrega por cabo USB e mostra a percentagem exata de carga num pequeno visor digital.',
      image: '/images/original/loom/loom-4.jpg',
      imageAlt: 'Painel Loom recarregável sem fios com visor de bateria',
      highlights: [
        'Ultraleve e fino para caber dentro de qualquer saco',
        'Ecrã LED indicador da percentagem de carga',
        'Caixa protetora em ABS resistente a impactos',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Modo de utilização',
    title: 'Quatro gestos simples — sem molas nem cabos',
    subtitle: 'Basta pousar sobre a página e desfrutar da leitura.',
    steps: [
      {
        stepNumber: '01',
        title: 'Ligue e ajuste a intensidade',
        description:
          'Prima o botão frontal e selecione o nível de brilho quente mais confortável para o momento.',
        durationLabel: '3 seg',
        image: '/images/original/loom/loom-4.jpg',
        imageAlt: 'Controlo do botão e brilho no painel Loom',
      },
      {
        stepNumber: '02',
        title: 'Pouse sobre a página aberta',
        description:
          'Coloque o acrílico transparente diretamente sobre a página do livro: toda a folha fica iluminada de forma uniforme.',
        durationLabel: 'Leitura',
        image: '/images/original/loom/loom-1.jpg',
        imageAlt: 'Painel Loom pousado sobre a página do livro',
      },
      {
        stepNumber: '03',
        title: 'Levante suavemente ao virar a folha',
        description:
          'Para mudar de página basta levantar ou deslizar o painel ultraleve com uma mão.',
        durationLabel: '1 seg',
        image: '/images/original/loom/loom-3.jpg',
        imageAlt: 'Manuseamento leve do painel Loom ao virar a página',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações do Painel Loom',
    subtitle: 'Conceção minimalista pensada para leitores assíduos.',
    items: [
      { label: 'Material do painel', value: 'Acrílico ótico transparente resistente a riscos' },
      { label: 'Estrutura', value: 'Moldura protetora leve em ABS' },
      { label: 'Iluminação', value: 'LED de baixo consumo, luz quente regulável sem cintilação' },
      { label: 'Alimentação', value: 'Bateria de lítio recarregável por cabo USB-C' },
      { label: 'Indicador', value: 'Visor digital LED com percentagem de bateria' },
      { label: 'Compatibilidade', value: 'Livros de bolso, romances, cadernos e partituras' },
    ],
    includedInBox: [
      '1 ou 2 × Painéis Luminosos Loom conforme o pack escolhido',
      '1 × Cabo de carregamento USB',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'O que dizem os leitores em Portugal',
    averageRating: 4.8,
    totalReviews: 1352,
    reviews: [
      {
        id: 'lm-rev-1',
        author: 'Gonçalo Pereira',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 2 dias',
        verifiedPack: '2 Unidades',
        title: 'A melhor compra para ler à noite na cama',
        body: 'A minha mulher adormece cedo e eu adoro ler antes de dormir. O painel ilumina a página certinha sem mandar luz para o teto.',
      },
      {
        id: 'lm-rev-2',
        author: 'Beatriz Almeida',
        location: 'Braga',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '1 Unidade',
        title: 'Luz muito suave para os olhos',
        body: 'O facto de ter regulação de brilho e indicador da bateria faz toda a diferença. Uso todas as noites e dura imenso tempo.',
      },
      {
        id: 'lm-rev-3',
        author: 'Miguel Sousa',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '2 Unidades',
        title: 'Levo sempre nas viagens de comboio',
        body: 'Não pesa nada e carrega com o mesmo cabo USB-C do telemóvel. Excelente qualidade de acrílico.',
      },
      {
        id: 'lm-rev-4',
        author: 'Helena Cardoso',
        location: 'Faro',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '1 Unidade',
        title: 'Prático e fácil de usar',
        body: 'Muito melhor do que as luzes de mola que ficavam sempre a cair do livro. Entrega rápida em Portugal.',
      },
    ],
  },
  faqs: [
    {
      id: 'lm-faq-1',
      question: 'Incomoda quem dorme ao meu lado?',
      answer:
        'Não. O painel em acrílico ótico direciona a luz diretamente para a página onde está pousado, evitando iluminar o resto do quarto.',
    },
    {
      id: 'lm-faq-2',
      question: 'Posso regular a intensidade da luz?',
      answer:
        'Sim, permite ajustar o nível de brilho de uma luz quente mais suave até uma iluminação mais intensa consoante a preferência.',
    },
    {
      id: 'lm-faq-3',
      question: 'Funciona sem fios ou precisa de pilhas?',
      answer:
        'Funciona sem fios através de bateria interna recarregável por USB-C, com visor digital que indica a percentagem de carga restante.',
    },
    {
      id: 'lm-faq-4',
      question: 'O acrílico risca com facilidade?',
      answer:
        'O painel utiliza acrílico de elevada transparência com tratamento resistente a riscos e moldura protetora em ABS.',
    },
    {
      id: 'lm-faq-5',
      question: 'Dá para qualquer tamanho de livro?',
      answer:
        'Sim, cobre confortavelmente livros de bolso e formatos normais de romance, podendo deslizar facilmente em livros maiores.',
    },
  ],
};

const CORE_LANDING: ProductLandingConfig = {
  slug: 'core',
  route: '/core',
  name: 'Core™ — Almofada de Descompressão Ortopédica',
  shortName: 'Core™ Almofada Ortopédica',
  faqTitle: 'Perguntas frequentes sobre a almofada ortopédica Core™',
  tagline: 'Espuma viscoelástica AeroTech com recorte para cóccix, ciática e postura lombar.',
  badge: 'Alívio Sentado · Cuidados Pessoais',
  category: 'Cuidados Pessoais',
  categorySlug: 'cuidados-pessoais',
  theme: {
    accent: '#27272A',
    accentHover: '#18181B',
    accentSoft: '#F4F4F5',
    pastelBg: '#F4F3F0',
    borderAccent: '#D4D4D8',
  },
  hero: {
    eyebrow: 'Cuidados Pessoais · Espuma AeroTech de Alta Densidade',
    title: 'Trabalhe ou conduza horas seguidas sem pressão no cóccix nem dor lombar',
    subtitle:
      'A almofada ortopédica Core™ alinha suavemente a pélvis e suspende o cóccix graças ao recorte ergonómico traseiro, com malha 3D respirável e base antiderrapante.',
    rating: 4.8,
    reviewsCount: 1243,
    gallery: [
      {
        src: '/images/original/core/core-1.jpg',
        alt: 'Almofada ortopédica de descompressão Core™ em vista principal',
        label: 'Vista principal',
      },
      {
        src: '/images/original/core/core-2.jpg',
        alt: 'Recorte ergonómico para alívio do cóccix e nervo ciático Core™',
        label: 'Descompressão U',
      },
      {
        src: '/images/original/core/core-3.jpg',
        alt: 'Utilização da almofada Core™ em cadeira de escritório',
        label: 'Escritório e casa',
      },
      {
        src: '/images/original/core/core-4.jpg',
        alt: 'Malha 3D respirável e capa lavável da almofada Core™',
        label: 'Malha 3D lavável',
      },
      {
        src: '/images/original/core/core-5.jpg',
        alt: 'Espuma viscoelástica AeroTech de retorno lento Core™',
        label: 'Espuma AeroTech',
      },
    ],
    highlights: [
      'Recorte traseiro anatómico que liberta a pressão do cóccix e ciática',
      'Espuma viscoelástica AeroTech que não abate com o uso diário',
      'Capa respirável 3D amovível com fecho e lavável à máquina (30 °C)',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: '1 × Almofada Core™ para cadeira de escritório, casa ou carro',
      units: 1,
      price: 39.99,
      compareAt: 59.99,
      discountLabel: '-33%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/core/core-1.jpg',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: '2 × Almofadas Core™ — uma para o escritório/teletrabalho e outra para o carro',
      badge: 'Casa + Escritório',
      units: 2,
      price: 54.99,
      compareAt: 84.99,
      discountLabel: '-35%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/core/core-1.jpg',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'cr-story-1',
      eyebrow: '01 · Alívio da Pressão',
      title: 'Descompressão ativa para cóccix, coluna lombar e ciática',
      htmlBody:
        'As cadeiras comuns concentram o peso corporal diretamente na base da coluna. O recorte em U da <strong>Core™</strong> cria uma zona livre de contacto sob o cóccix, reduzindo a pressão nos discos intervertebrais e aliviando a tensão lombar desde o primeiro minuto.',
      image: '/images/original/core/core-2.jpg',
      imageAlt: 'Design ergonómico de descompressão do cóccix da Core™',
      highlights: [
        'Alívio imediato ao sentar em cadeiras rígidas',
        'Distribui o peso uniformemente pelas coxas',
        'Ajuda a prevenir formigueiro nas pernas',
      ],
    },
    {
      id: 'cr-story-2',
      eyebrow: '02 · Postura Natural',
      title: 'Corrige passivamente o alinhamento pélvico frente ao ecrã',
      htmlBody:
        'A inclinação subtil da espuma viscoelástica <strong>AeroTech</strong> inclina a pélvis para uma posição neutra, evitando que se curve para a frente durante longas horas de teletrabalho ou condução.',
      image: '/images/original/core/core-3.jpg',
      imageAlt: 'Postura alinhada ao trabalhar com almofada Core™',
      highlights: [
        'Núcleo AeroTech de alta densidade que recupera sempre a forma',
        'Base antiderrapante para não escorregar no assento',
        'Compatível com cadeiras de escritório, jantar, sofá e carro',
      ],
    },
    {
      id: 'cr-story-3',
      eyebrow: '03 · Frescura Contínua',
      title: 'Capa em malha 3D arejada e lavável à máquina',
      htmlBody:
        'A capa exterior em <strong>malha 3D respirável</strong> deixa o ar circular para evitar acumulação de calor e humidade. Quando precisar de limpar, basta abrir o fecho e lavar a capa exterior na máquina a 30 °C.',
      image: '/images/original/core/core-4.jpg',
      imageAlt: 'Capa amovível com fecho e malha respirável Core™',
      highlights: [
        'Ventilação contínua sem aquecer ao fim de várias horas',
        'Capa exterior amovível com fecho prático',
        'Fácil de transportar entre casa, trabalho e automóvel',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Como usar corretamente',
    title: 'Três passos para sentir a diferença logo ao sentar-se',
    subtitle: 'Adapta-se a praticamente qualquer assento em segundos.',
    steps: [
      {
        stepNumber: '01',
        title: 'Posicione com o recorte voltado para trás',
        description:
          'Pouse a Core™ sobre o assento com a base antiderrapante para baixo e a abertura em U alinhada com o encosto.',
        durationLabel: '5 seg',
        image: '/images/original/core/core-1.jpg',
        imageAlt: 'Posicionamento correto da almofada Core™ na cadeira',
      },
      {
        stepNumber: '02',
        title: 'Sente-se alinhando o cóccix no recorte',
        description:
          'Ao encostar as costas, o cóccix fica suspenso sobre a zona de alívio enquanto a espuma AeroTech suporta as ancas.',
        durationLabel: '8 h conforto',
        image: '/images/original/core/core-3.jpg',
        imageAlt: 'Utilização confortável da Core™ em jornadas de trabalho',
      },
      {
        stepNumber: '03',
        title: 'Retire a capa para lavar quando desejar',
        description:
          'Abra o fecho e lave apenas a capa em água fria ou a 30 °C (o núcleo de espuma viscoelástica não deve ser molhado).',
        durationLabel: '30 °C',
        image: '/images/original/core/core-4.jpg',
        imageAlt: 'Manutenção simples com capa amovível lavável Core™',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações Core™ Ortopédica',
    subtitle: 'Engenharia de suporte concebida para durar anos sem perder densidade.',
    items: [
      { label: 'Núcleo interior', value: 'Espuma viscoelástica AeroTech de alta densidade' },
      { label: 'Capa exterior', value: 'Malha 3D respirável com fecho (amovível e lavável a 30 °C)' },
      { label: 'Base', value: 'Superfície antiderrapante para estabilidade total' },
      { label: 'Desenho ergonómico', value: 'Recorte traseiro em U para descompressão do cóccix' },
      { label: 'Compatibilidade', value: 'Cadeiras de escritório, bancos auto, sofás e cadeiras de sala' },
      { label: 'Cuidado do núcleo', value: 'Não lavar nem molhar o núcleo de espuma viscoelástica' },
    ],
    includedInBox: [
      '1 ou 2 × Almofadas Ortopédicas Core™ consoante o pack escolhido',
      'Capa respirável 3D lavável já colocada',
      'Garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Quem passa o dia sentado nota logo a diferença',
    averageRating: 4.8,
    totalReviews: 1243,
    reviews: [
      {
        id: 'cr-rev-1',
        author: 'Pedro Vieira',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: '2 Unidades',
        title: 'Indispensável para teletrabalho',
        body: 'Trabalho 8 horas por dia ao computador e acabava com dores no cóccix. Comprei o pack de duas: uma para a secretária e outra para o carro.',
      },
      {
        id: 'cr-rev-2',
        author: 'Sofia Azevedo',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '1 Unidade',
        title: 'Não abate nada mesmo após meses',
        body: 'Já tinha comprado almofadas baratas que ficavam espalmadas numa semana. Esta espuma é firme, confortável e não aquece.',
      },
      {
        id: 'cr-rev-3',
        author: 'Carlos Mendes',
        location: 'Setúbal',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '1 Unidade',
        title: 'Aliviou imenso a minha ciática a conduzir',
        body: 'Faço muitos quilómetros por semana e a base antiderrapante mantém a almofada firme no banco do carro.',
      },
      {
        id: 'cr-rev-4',
        author: 'Ana Paula Silva',
        location: 'Coimbra',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '2 Unidades',
        title: 'Capa fácil de lavar',
        body: 'Excelente acabamento, tirei a capa para lavar a 30 graus e ficou impecável.',
      },
    ],
  },
  faqs: [
    {
      id: 'cr-faq-1',
      question: 'A almofada abate ou perde firmeza com o tempo?',
      answer:
        'Não. É fabricada com espuma viscoelástica AeroTech de alta densidade que regressa à forma original após cada utilização.',
    },
    {
      id: 'cr-faq-2',
      question: 'Serve em qualquer cadeira ou banco de carro?',
      answer:
        'Sim. Tem dimensões universais para cadeiras de escritório, bancos automóveis, cadeiras de jantar e sofás, com base antiderrapante.',
    },
    {
      id: 'cr-faq-3',
      question: 'Posso lavar a almofada na máquina?',
      answer:
        'Pode lavar a capa exterior amovível na máquina até 30 °C. Importante: o núcleo de espuma viscoelástica nunca deve ser molhado.',
    },
    {
      id: 'cr-faq-4',
      question: 'Ajuda no alívio de dor ciática ou no cóccix?',
      answer:
        'Sim. O recorte traseiro reduz o contacto direto sobre o cóccix e favorece o alinhamento pélvico, aliviando a pressão na zona lombar.',
    },
    {
      id: 'cr-faq-5',
      question: 'Aquece demasiado após várias horas sentado?',
      answer:
        'Não. A capa em malha 3D respirável permite circulação contínua do ar para evitar acumulação de calor e humidade.',
    },
  ],
};

const BARKSTOP_LANDING: ProductLandingConfig = {
  slug: 'barkstop',
  route: '/barkstop',
  name: 'BarkStop — Dispositivo Tranquilizador Antilatidos',
  shortName: 'BarkStop Antilatidos',
  faqTitle: 'Perguntas frequentes sobre o BarkStop',
  tagline: 'Treino portátil com ondas ultrassónicas 100% inofensivas, USB e lanterna LED.',
  badge: 'Treino Gentil · Para o seu animal',
  category: 'Para o seu animal',
  categorySlug: 'para-o-seu-animal',
  theme: {
    accent: '#D9531E',
    accentHover: '#B84315',
    accentSoft: '#FFF7ED',
    pastelBg: '#FFF3EC',
    borderAccent: '#FDBA74',
  },
  hero: {
    eyebrow: 'Para o seu animal · Treino Ultrassónico Sem Castigos',
    title: 'Reduza os latidos excessivos de forma gentil, portátil e 100% inofensiva',
    subtitle:
      'O BarkStop emite um sinal ultrassónico seguro (impercetível para humanos) que capta de imediato a atenção do cão sem dor nem coleiras de choque, com 90 g e até 12 dias de bateria.',
    rating: 4.8,
    reviewsCount: 1184,
    gallery: [
      {
        src: '/images/original/barkstop/barkstop-1.webp',
        alt: 'Dispositivo tranquilizador antilatidos BarkStop ultraleve',
        label: 'Vista principal',
      },
      {
        src: '/images/original/barkstop/barkstop-2.jpg',
        alt: 'Utilização do BarkStop durante passeios ao ar livre com o cão',
        label: 'Passeios tranquilos',
      },
      {
        src: '/images/original/barkstop/barkstop-3.jpg',
        alt: 'Treino positivo sem castigos físicos em casa com BarkStop',
        label: 'Sem castigos',
      },
      {
        src: '/images/original/barkstop/barkstop-4.jpg',
        alt: 'Carregamento rápido por cabo USB e autonomia até 12 dias',
        label: 'Bateria 12 dias',
      },
      {
        src: '/images/original/barkstop/barkstop-5.jpg',
        alt: 'Design compacto de 90 g com lanterna LED integrada BarkStop',
        label: '90 g portátil',
      },
    ],
    highlights: [
      'Ondas ultrassónicas 100% inofensivas que não causam dor nem lesões',
      'Peso ultraleve de 90 g para transportar no bolso em todos os passeios',
      'Carregamento USB em 2 h com autonomia até 12 dias e lanterna LED',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: '1 × BarkStop com cabo USB e lanterna LED integrada',
      units: 1,
      price: 34.99,
      compareAt: 54.99,
      discountLabel: '-36%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/barkstop/barkstop-1.webp',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: '2 × BarkStop — um em casa junto à porta e outro no bolso para passeios',
      badge: 'Pack 2 unidades',
      units: 2,
      price: 44.99,
      compareAt: 74.99,
      discountLabel: '-40%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/barkstop/barkstop-1.webp',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'bs-story-1',
      eyebrow: '01 · Treino Sem Castigos',
      title: 'Interrompe o latido compulsivo sem coleiras nem sustos',
      htmlBody:
        'Ao contrário de coleiras desconfortáveis que apertam o pescoço, o <strong>BarkStop</strong> funciona à distância com um único botão: emite um som ultrassónico incómodo apenas para a audição canina, redirecionando a atenção do animal de forma ética e sem dor.',
      image: '/images/original/barkstop/barkstop-3.jpg',
      imageAlt: 'Cão calmo em casa durante treino gentil com BarkStop',
      highlights: [
        'Totalmente indolor para o sistema auditivo do cão',
        'Funciona em cães dentro de casa e durante passeios',
        'Ajuda a reforçar comandos verbais de calma',
      ],
    },
    {
      id: 'bs-story-2',
      eyebrow: '02 · Portátil de 90 g',
      title: 'Cabe no bolso para passeios mais tranquilos à trela',
      htmlBody:
        'Com apenas <strong>90 gramas</strong> e formato ergonómico, leva o dispositivo facilmente na mão ou no bolso. Inclui ainda <strong>lanterna LED e luz intermitente</strong> para maior segurança nos passeios ao fim da tarde ou à noite.',
      image: '/images/original/barkstop/barkstop-2.jpg',
      imageAlt: 'Passeio com cão levando o BarkStop de 90 g na mão',
      highlights: [
        'Superleve (90 g) e ergonómico',
        'Lanterna LED incorporada para passeios noturnos',
        'Botão intuitivo sem configurações complexas',
      ],
    },
    {
      id: 'bs-story-3',
      eyebrow: '03 · Bateria Duradoura',
      title: 'Carregamento rápido via USB para até 12 dias de utilização',
      htmlBody:
        'Esqueça as pilhas descartáveis. Ligue o cabo USB incluído durante cerca de <strong>2 horas</strong> e desfrute de até <strong>12 dias de autonomia</strong> pronta a usar em qualquer momento.',
      image: '/images/original/barkstop/barkstop-4.jpg',
      imageAlt: 'Carregamento USB prático do BarkStop',
      highlights: [
        'Carga completa em apenas 2 horas via USB',
        'Indicador LED de estado da bateria',
        'Até 12 dias de autonomia por carga',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Guia de utilização rápida',
    title: 'Três passos simples para educar sem stress',
    subtitle: 'A consistência ao longo dos primeiros dias consolida o bom comportamento.',
    steps: [
      {
        stepNumber: '01',
        title: 'Carregue totalmente via USB (2 h)',
        description:
          'Antes da estreia, ligue o cabo USB incluído a um carregador padrão durante cerca de 2 horas até o indicador LED confirmar carga completa.',
        durationLabel: '2 horas',
        image: '/images/original/barkstop/barkstop-4.jpg',
        imageAlt: 'Carregamento inicial via cabo USB do BarkStop',
      },
      {
        stepNumber: '02',
        title: 'Aponte e prima o botão no momento exato',
        description:
          'Assim que o cão começar a ladrar em excesso ou agitar-se, aponte na direção dele e prima o botão de ultrassom acompanhando com o comando de calma.',
        durationLabel: '1–2 seg',
        image: '/images/original/barkstop/barkstop-3.jpg',
        imageAlt: 'Aplicação imediata do sinal ultrassónico ao ladrar',
      },
      {
        stepNumber: '03',
        title: 'Recompense quando fizer silêncio',
        description:
          'Com o uso consistente, o animal associa rapidamente o latir excessivo ao sinal e adota uma postura mais serena.',
        durationLabel: 'Consistência',
        image: '/images/original/barkstop/barkstop-2.jpg',
        imageAlt: 'Cão tranquilo durante passeio após treino consistente',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações Técnicas BarkStop',
    subtitle: 'Leveza, autonomia e segurança num só equipamento.',
    items: [
      { label: 'Peso', value: '90 g (design compacto de bolso)' },
      { label: 'Tecnologia', value: 'Ondas ultrassónicas inofensivas para cães' },
      { label: 'Tempo de carga', value: 'Aproximadamente 2 horas' },
      { label: 'Autonomia', value: 'Até 12 dias de utilização por carregamento' },
      { label: 'Carregamento', value: 'Via cabo USB (incluído na caixa)' },
      { label: 'Extras', value: 'Lanterna LED e modo de luz intermitente' },
    ],
    includedInBox: [
      '1 ou 2 × Dispositivos BarkStop consoante o pack escolhido',
      'Cabo de carregamento USB',
      'Manual rápido em Português e garantia de 30 dias',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Tutores portugueses mais descansados',
    averageRating: 4.8,
    totalReviews: 1184,
    reviews: [
      {
        id: 'bs-rev-1',
        author: 'Joana Almeida',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: '2 Unidades',
        title: 'Os vizinhos agradeceram imenso',
        body: 'O meu cão ladrava a qualquer barulho nas escadas do prédio. Bastou premir o botão duas ou três vezes nos primeiros dias para ele parar e vir ter comigo.',
      },
      {
        id: 'bs-rev-2',
        author: 'Diogo Ferreira',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '1 Unidade',
        title: 'Não aleija e funciona nos passeios',
        body: 'Nunca quis usar coleiras de choque. Este aparelho é super leve, cabe no bolso do casaco e a lanterna dá muito jeito à noite.',
      },
      {
        id: 'bs-rev-3',
        author: 'Mariana Castro',
        location: 'Braga',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '2 Unidades',
        title: 'Bateria dura mesmo quase duas semanas',
        body: 'Carrega rápido por USB e fico descansada por saber que não magoa o ouvido do meu cão.',
      },
      {
        id: 'bs-rev-4',
        author: 'Rui Oliveira',
        location: 'Aveiro',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '1 Unidade',
        title: 'Simples e eficaz com consistência',
        body: 'Super intuitivo. Se associarmos logo um biscoito quando ele se cala, aprende num instante.',
      },
    ],
  },
  faqs: [
    {
      id: 'bs-faq-1',
      question: 'O ultrassom causa dor ou prejudica a audição do cão?',
      answer:
        'Não. A tecnologia do BarkStop é totalmente inofensiva: emite um som que capta imediatamente a atenção do cão sem causar dor nem sequelas físicas.',
    },
    {
      id: 'bs-faq-2',
      question: 'Como se carrega e quanto tempo dura a bateria?',
      answer:
        'Recarrega-se por cabo USB (incluído) em cerca de 2 horas, oferecendo até 12 dias de autonomia.',
    },
    {
      id: 'bs-faq-3',
      question: 'Preciso de conhecimentos de treino canino para usar?',
      answer:
        'Não. Basta apontar e premir o botão quando o cão começa a ladrar excessivamente; o funcionamento é totalmente intuitivo.',
    },
    {
      id: 'bs-faq-4',
      question: 'Dá para levar nos passeios na rua?',
      answer:
        'Sim, pesa apenas 90 g, cabe no bolso e ainda inclui lanterna LED para caminhadas ao anoitecer.',
    },
    {
      id: 'bs-faq-5',
      question: 'Posso pagar na entrega em Portugal?',
      answer:
        'Sim, pode pagar ao estafeta na entrega ou utilizar MB WAY, Multibanco e Cartão, com envio grátis.',
    },
  ],
};

const CUTTERPRO_LANDING: ProductLandingConfig = {
  slug: 'cutterpro',
  route: '/cutterpro',
  name: 'CutterPro — Cortador de Precisão para Berbequim',
  shortName: 'CutterPro Cortador Metal',
  faqTitle: 'Perguntas frequentes sobre o cortador CutterPro',
  tagline: 'Dupla roda de corte em aço temperado compatível com o seu berbequim elétrico.',
  badge: 'Bricolage e Oficina · Casa e Limpeza',
  category: 'Casa e Limpeza',
  categorySlug: 'casa-e-limpeza',
  theme: {
    accent: '#1E4D3B',
    accentHover: '#163A2C',
    accentSoft: '#ECFDF5',
    pastelBg: '#EEF5F1',
    borderAccent: '#A7F3D0',
  },
  hero: {
    eyebrow: 'Casa e Limpeza · Acessório de Corte para Berbequim',
    title: 'Transforme o seu berbequim numa tesoura metálica de corte limpo e preciso',
    subtitle:
      'O CutterPro acopla-se à maioria dos berbequins elétricos comuns com sistema de dupla roda em aço temperado, permitindo cortes retos ou curvos em chapa sem esforço.',
    rating: 4.8,
    reviewsCount: 1267,
    gallery: [
      {
        src: '/images/original/cutterpro/cutterpro-1.webp',
        alt: 'Cortador de precisão CutterPro acoplado a berbequim elétrico',
        label: 'Vista principal',
      },
      {
        src: '/images/original/cutterpro/cutterpro-2.png',
        alt: 'Corte limpo sem rebarbas comparado a tesouras manuais CutterPro',
        label: 'Corte sem esforço',
      },
      {
        src: '/images/original/cutterpro/cutterpro-3.webp',
        alt: 'Materiais compatíveis: ferro, aço, cobre, alumínio e cartão',
        label: 'Multimateriais',
      },
      {
        src: '/images/original/cutterpro/cutterpro-4.png',
        alt: 'Montagem rápida no mandril do berbequim elétrico CutterPro',
        label: 'Montagem simples',
      },
      {
        src: '/images/original/cutterpro/cutterpro-5.png',
        alt: 'Kit completo CutterPro com acessórios de fixação e ajuste',
        label: 'Kit completo',
      },
    ],
    highlights: [
      'Sistema de dupla roda de corte em aço temperado e corpo metálico',
      'Corta ferro, aço galvanizado, cobre, alumínio e cartão com controlo',
      'Inclui acessórios de fixação, adaptação e chaves de ajuste',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: '1 × Kit CutterPro completo com acessórios de fixação e ajuste',
      units: 1,
      price: 34.99,
      compareAt: 54.99,
      discountLabel: '-36%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/cutterpro/cutterpro-1.webp',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: '2 × Kits CutterPro — para oficina, obra ou partilhar em família',
      badge: 'Mais vantajoso',
      units: 2,
      price: 44.99,
      compareAt: 74.99,
      discountLabel: '-40%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/cutterpro/cutterpro-1.webp',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'cp-story-1',
      eyebrow: '01 · Cortes Limpos',
      title: 'Esqueça o cansaço nas mãos com tesouras manuais de chapa',
      htmlBody:
        'Cortar chapa fina com tesoura manual deforma o metal e cansa o pulso. O <strong>CutterPro</strong> utiliza a força rotativa do berbequim que já tem em casa e duas rodas em aço temperado para avançar com fluidez e cortes mais limpos.',
      image: '/images/original/cutterpro/cutterpro-2.png',
      imageAlt: 'Comparação de corte preciso do CutterPro face a tesoura manual',
      highlights: [
        'Menos esforço físico e maior rapidez no trabalho',
        'Permite cortes retos e curvas suaves',
        'Aproveita o seu berbequim elétrico habitual',
      ],
    },
    {
      id: 'cp-story-2',
      eyebrow: '02 · Construção em Aço',
      title: 'Rodas temperadas e estrutura metálica para ferro, alumínio e cobre',
      htmlBody:
        'Concebido para trabalhar sobre <strong>ferro, aço galvanizado, aço, cobre, alumínio e cartão</strong> dentro das espessuras indicadas, oferecendo duas opções de fixação para manter a ferramenta firme durante o corte.',
      image: '/images/original/cutterpro/cutterpro-3.webp',
      imageAlt: 'Corte de chapas metálicas e materiais com CutterPro',
      highlights: [
        'Rodas de corte de alta dureza em aço temperado',
        'Estrutura metálica robusta',
        'Compatível com múltiplos metais finos e cartão',
      ],
    },
    {
      id: 'cp-story-3',
      eyebrow: '03 · Kit Completo',
      title: 'Traz todos os componentes de adaptação e fixação necessários',
      htmlBody:
        'Na caixa recebe o cabeçal cortador, a barra/mola de fixação auxiliar, os parafusos de adaptação consoante o berbequim e as ferramentas de ajuste para começar a trabalhar em minutos.',
      image: '/images/original/cutterpro/cutterpro-5.png',
      imageAlt: 'Componentes e chaves incluídos no kit CutterPro',
      highlights: [
        'Duas opções de fixação consoante a montagem',
        'Chaves e parafusos de ajuste incluídos',
        'Arrumação compacta na caixa de ferramentas',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Montagem e segurança',
    title: 'Quatro passos práticos para cortar com precisão',
    subtitle: 'Monte sempre com o berbequim desligado e a chapa bem presa.',
    steps: [
      {
        stepNumber: '01',
        title: 'Monte e fixe com o berbequim desligado',
        description:
          'Desligue o berbequim da tomada ou retire a bateria, encaixe o eixo hexagonal no mandril e prenda o acessório de fixação escolhido.',
        durationLabel: '2 min',
        image: '/images/original/cutterpro/cutterpro-4.png',
        imageAlt: 'Encaixe seguro do CutterPro no berbequim desligado',
      },
      {
        stepNumber: '02',
        title: 'Imobilize a chapa e verifique a espessura',
        description:
          'Confirme que o material está dentro dos limites do manual e prenda a peça firmemente com grampos antes de ligar.',
        durationLabel: '30 seg',
        image: '/images/original/cutterpro/cutterpro-3.webp',
        imageAlt: 'Preparação da chapa metálica para corte controlado',
      },
      {
        stepNumber: '03',
        title: 'Avance de forma controlada sem forçar',
        description:
          'Faça um pequeno corte de teste e deixe as rodas duplas puxarem suavemente o avanço mantendo linha reta ou curva.',
        durationLabel: 'Corte limpo',
        image: '/images/original/cutterpro/cutterpro-1.webp',
        imageAlt: 'Corte preciso em andamento com CutterPro',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações do CutterPro',
    subtitle: 'Acessório versátil para reparações domésticas, coberturas e bricolage.',
    items: [
      { label: 'Mecanismo', value: 'Sistema de dupla roda de corte com avanço estável' },
      { label: 'Materiais da peça', value: 'Rodas em aço temperado e estrutura metálica' },
      { label: 'Compatibilidade', value: 'Maioria dos berbequins elétricos standard' },
      { label: 'Materiais cortáveis', value: 'Ferro, aço galvanizado, aço, cobre, alumínio e cartão' },
      { label: 'Fixação', value: 'Duas opções de ancoragem incluídas conforme montagem' },
      { label: 'Tipos de corte', value: 'Cortes retos e curvos controlados' },
    ],
    includedInBox: [
      '1 ou 2 × Cortadores CutterPro consoante o pack escolhido',
      'Componentes de adaptação, fixação e ferramentas de ajuste',
      'Manual de montagem e garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'O que dizem utilizadores de bricolage em Portugal',
    averageRating: 4.8,
    totalReviews: 1267,
    reviews: [
      {
        id: 'cp-rev-1',
        author: 'António Cardoso',
        location: 'Braga',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: '1 Unidade',
        title: 'Cortou chapa galvanizada como manteiga',
        body: 'Precisava de ajustar umas chapas para um telheiro e com tesoura era impossível. No meu berbequim cortou direito e sem esforço.',
      },
      {
        id: 'cp-rev-2',
        author: 'Vítor Neves',
        location: 'Leiria',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '2 Unidades',
        title: 'Acessório muito bem pensado',
        body: 'Fica bem preso ao corpo do berbequim com a mola de fixação. Excelente para alumínio e caleiras.',
      },
      {
        id: 'cp-rev-3',
        author: 'Carlos Teixeira',
        location: 'Setúbal',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '1 Unidade',
        title: 'Traz tudo o que é preciso para montar',
        body: 'Chegou com as chaves e adaptadores todos. Montei em dois minutos e fiz curvas limpas em chapa fina.',
      },
      {
        id: 'cp-rev-4',
        author: 'Sérgio Batista',
        location: 'Porto',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '2 Unidades',
        title: 'Poupa imenso tempo na garagem',
        body: 'Boa robustez das rodas em aço. Recomendo usar luvas e prender sempre bem a chapa com grampos.',
      },
    ],
  },
  faqs: [
    {
      id: 'cp-faq-1',
      question: 'Funciona com o meu berbequim elétrico normal?',
      answer:
        'Sim, é compatível com a grande maioria dos berbequins elétricos standard com mandril convencional.',
    },
    {
      id: 'cp-faq-2',
      question: 'Que materiais consegue cortar?',
      answer:
        'Corta ferro, aço galvanizado, aço, cobre, alumínio e cartão dentro das espessuras recomendadas no manual.',
    },
    {
      id: 'cp-faq-3',
      question: 'Faz apenas cortes retos ou também curvos?',
      answer:
        'Permite executar tanto cortes retos como cortes curvos controlados, respeitando o raio de viragem sem forçar o avanço.',
    },
    {
      id: 'cp-faq-4',
      question: 'O que vem incluído no kit?',
      answer:
        'Inclui o cortador de dupla roda, os acessórios de adaptação e fixação ao berbequim e as chaves de ajuste.',
    },
    {
      id: 'cp-faq-5',
      question: 'Posso pagar apenas na entrega?',
      answer:
        'Sim, aceitamos pagamento na entrega, MB WAY, Multibanco e Cartão com envio grátis em 48–72 h úteis.',
    },
  ],
};

const DRAYVORTEX_LANDING: ProductLandingConfig = {
  slug: 'drayvortex',
  route: '/drayvortex',
  name: 'DrayVortex — Escova Elétrica Desincrustante Sem Fios',
  shortName: 'DrayVortex Escova Elétrica',
  faqTitle: 'Perguntas frequentes sobre a escova elétrica DrayVortex',
  tagline: 'Motor rotativo de alto binário sem fios com cabeças intercambiáveis e 90 min de autonomia.',
  badge: 'Limpeza Sem Esforço · Casa e Limpeza',
  category: 'Casa e Limpeza',
  categorySlug: 'casa-e-limpeza',
  theme: {
    accent: '#0E7490',
    accentHover: '#0A5A70',
    accentSoft: '#ECFEFF',
    pastelBg: '#ECFAFC',
    borderAccent: '#A5F3FC',
  },
  hero: {
    eyebrow: 'Casa e Limpeza · Motor Rotativo Sem Fios',
    title: 'Limpeza profunda em minutos sem esfregar com força nem dores nos braços',
    subtitle:
      'A DrayVortex combina motor rotativo potente de alto binário, pega ergonómica antiderrapante e cabeças intercambiáveis em nylon de alta densidade para eliminar gordura, calcário e sujidade incrustada.',
    rating: 4.8,
    reviewsCount: 1380,
    gallery: [
      {
        src: '/images/original/drayvortex/drayvortex-1.webp',
        alt: 'Escova elétrica desincrustante DrayVortex com cabeças intercambiáveis',
        label: 'Vista principal',
      },
      {
        src: '/images/original/drayvortex/drayvortex-2.webp',
        alt: 'Limpeza de azulejos e casa de banho sem esforço com DrayVortex',
        label: 'Casa de banho',
      },
      {
        src: '/images/original/drayvortex/drayvortex-3.webp',
        alt: 'Remoção de gordura incrustada na cozinha com DrayVortex',
        label: 'Cozinha sem gordura',
      },
      {
        src: '/images/original/drayvortex/drayvortex-4.jpg',
        alt: 'Cabeças em nylon de alta densidade suaves para acabamentos DrayVortex',
        label: 'Cerdas suaves',
      },
      {
        src: '/images/original/drayvortex/drayvortex-5.webp',
        alt: 'Bateria recarregável por USB com até 90 min de autonomia DrayVortex',
        label: 'Sem fios 90 min',
      },
    ],
    highlights: [
      'Motor rotativo de alto binário que faz o trabalho pesado por si',
      'Bateria recarregável sem fios com até 90 minutos de autonomia contínua',
      'Cabeças intercambiáveis com cerdas em nylon que não riscam superfícies',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: '1 × Escova DrayVortex sem fios com conjunto de cabeças incluído',
      units: 1,
      price: 49.99,
      compareAt: 79.99,
      discountLabel: '-38%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/drayvortex/drayvortex-1.webp',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: '2 × Escovas DrayVortex — mantenha uma na cozinha e outra na casa de banho',
      badge: 'Melhor valor',
      units: 2,
      price: 69.99,
      compareAt: 109.98,
      discountLabel: '-36%',
      savingsLabel: 'Poupe 39,99 €',
      image: '/images/original/drayvortex/drayvortex-1.webp',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'dv-story-1',
      eyebrow: '01 · Alto Binário',
      title: 'Deixe o motor rotativo trabalhar enquanto apenas guia a escova',
      htmlBody:
        'Esfregar manualmente juntas de azulejo, banheiras ou tachos queimados cansa os pulsos e as costas. O motor de alto binário da <strong>DrayVortex</strong> mantém rotação constante mesmo sob pressão ligeira, soltando calcário e gordura em minutos.',
      image: '/images/original/drayvortex/drayvortex-2.webp',
      imageAlt: 'Motor rotativo DrayVortex a limpar azulejos sem esforço',
      highlights: [
        'Sem necessidade de aplicar força manual',
        'Cabo ergonómico com aderência antiderrapante',
        'Ideal para casa de banho, cozinha, jantes e varanda',
      ],
    },
    {
      id: 'dv-story-2',
      eyebrow: '02 · Proteção das Superfícies',
      title: 'Implacável com a sujidade, delicada com os acabamentos',
      htmlBody:
        'As cabeças intercambiáveis usam <strong>cerdas em nylon de alta densidade</strong> concebidas para desincrustar sem riscar vidro, cerâmica, torneiras cromadas ou bancadas.',
      image: '/images/original/drayvortex/drayvortex-4.jpg',
      imageAlt: 'Cabeças intercambiáveis em nylon de alta densidade DrayVortex',
      highlights: [
        'Cabeças laváveis facilmente em água quente com detergente da loiça',
        'Troca rápida entre escova plana, cónica e esponja',
        'Segura para loiça sanitária, vidro e inox',
      ],
    },
    {
      id: 'dv-story-3',
      eyebrow: '03 · Liberdade Sem Fios',
      title: 'Até 90 minutos de limpeza contínua com carga rápida USB',
      htmlBody:
        'Sem cabos a atrapalhar junto à água nem necessidade de procurar tomadas perto do poliban. A bateria interna oferece até <strong>90 minutos de autonomia</strong> com um carregamento rápido via USB.',
      image: '/images/original/drayvortex/drayvortex-5.webp',
      imageAlt: 'Utilização sem fios em qualquer divisão da casa com DrayVortex',
      highlights: [
        'Porta de carregamento protegida no cabo',
        'Autonomia até 90 minutos por carga',
        'Leve e fácil de arrumar na despensa',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Utilização e manutenção',
    title: 'Três passos simples para uma limpeza sem esforço',
    subtitle: 'Simples de montar, usar e higienizar após cada tarefa.',
    steps: [
      {
        stepNumber: '01',
        title: 'Encaixe a cabeça adequada e aplique detergente',
        description:
          'Escolha a cabeça mais indicada para cantos, superfícies planas ou panelas e aplique o seu produto de limpeza habitual.',
        durationLabel: '10 seg',
        image: '/images/original/drayvortex/drayvortex-4.jpg',
        imageAlt: 'Seleção da cabeça intercambiável DrayVortex',
      },
      {
        stepNumber: '02',
        title: 'Ligue e deslize suavemente sem pressionar demasiado',
        description:
          'Deixe o motor rotativo atuar sobre o calcário, sabão seco ou gordura enquanto apenas orienta a escova.',
        durationLabel: '2–5 min',
        image: '/images/original/drayvortex/drayvortex-3.webp',
        imageAlt: 'Limpeza rotativa rápida na cozinha com DrayVortex',
      },
      {
        stepNumber: '03',
        title: 'Lave a cabeça utilizada em água corrente',
        description:
          'Retire a cabeça e passe por água quente com detergente da loiça; limpe o corpo da escova com um pano húmido.',
        durationLabel: '30 seg',
        image: '/images/original/drayvortex/drayvortex-2.webp',
        imageAlt: 'Superfície limpa e cabeça higienizada após uso',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Especificações DrayVortex',
    subtitle: 'Potência rotativa e ergonomia pensada para a limpeza doméstica.',
    items: [
      { label: 'Tipo', value: 'Escova de limpeza elétrica motorizada sem fios' },
      { label: 'Motor', value: 'Alto binário com rotação constante' },
      { label: 'Autonomia', value: 'Até 90 minutos de utilização contínua' },
      { label: 'Carregamento', value: 'Bateria interna recarregável por cabo USB' },
      { label: 'Cabeças', value: 'Sistema intercambiável com cerdas em nylon de alta densidade' },
      { label: 'Pega', value: 'Cabo ergonómico com revestimento antiderrapante' },
    ],
    includedInBox: [
      '1 ou 2 × Escovas Elétricas DrayVortex consoante o pack escolhido',
      'Conjunto de cabeças de limpeza intercambiáveis',
      'Cabo de carregamento USB e garantia de 30 dias em Portugal',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Menos esforço nas limpezas de fim de semana',
    averageRating: 4.8,
    totalReviews: 1380,
    reviews: [
      {
        id: 'dv-rev-1',
        author: 'Susana Pires',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 2 dias',
        verifiedPack: '2 Unidades',
        title: 'O vidro do duche e os azulejos nunca estiveram tão limpos',
        body: 'Tenho tendinite no pulso e esfregar a casa de banho era um castigo. Com a DrayVortex faço tudo em metade do tempo sem dor.',
      },
      {
        id: 'dv-rev-2',
        author: 'Ricardo Almeida',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '1 Unidade',
        title: 'Ótima até nas jantes do carro e fogão',
        body: 'Tem força suficiente para tirar gordura seca sem riscar. A bateria dura imenso entre carregamentos.',
      },
      {
        id: 'dv-rev-3',
        author: 'Carla Mendes',
        location: 'Coimbra',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '2 Unidades',
        title: 'Muito prática sem cabos',
        body: 'Uso uma na cozinha para tachos e lava-louça e outra na casa de banho. Cabeças fáceis de lavar.',
      },
      {
        id: 'dv-rev-4',
        author: 'Bruno Tavares',
        location: 'Faro',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '1 Unidade',
        title: 'Excelente binário',
        body: 'Não trava mesmo quando encosto mais nos cantos dos azulejos. Entrega rápida em 48 h.',
      },
    ],
  },
  faqs: [
    {
      id: 'dv-faq-1',
      question: 'Quanto tempo dura a bateria por carga?',
      answer:
        'A bateria de alto rendimento oferece até 90 minutos de utilização contínua com um único carregamento via USB.',
    },
    {
      id: 'dv-faq-2',
      question: 'É preciso fazer força com o braço?',
      answer:
        'Não. O motor de alto binário faz o trabalho de fricção por si — basta guiar suavemente a escova sobre a superfície.',
    },
    {
      id: 'dv-faq-3',
      question: 'As cerdas riscam azulejos, vidro ou inox?',
      answer:
        'Não. As cerdas em nylon de alta densidade removem a sujidade preservando os acabamentos delicados.',
    },
    {
      id: 'dv-faq-4',
      question: 'Como devo limpar o aparelho depois de usar?',
      answer:
        'Retire a cabeça usada, lave-a em água quente corrente com detergente da loiça e passe um pano húmido pelo corpo da escova.',
    },
    {
      id: 'dv-faq-5',
      question: 'Funciona sem fios dentro do poliban?',
      answer:
        'Sim, funciona 100% sem fios com porta de carregamento protegida no cabo para total comodidade.',
    },
  ],
};

const BRASA_LANDING: ProductLandingConfig = {
  slug: 'brasa',
  route: '/brasa',
  name: 'Brasa — Churrasqueira Sem Fumo Compacta para Interior e Exterior',
  shortName: 'Brasa Churrasqueira',
  faqTitle: 'Perguntas frequentes sobre a churrasqueira Brasa',
  tagline: 'Grelhador de mesa compacto em aço cerâmico e inox com pegas em madeira.',
  badge: 'Grelhados em Casa · Casa e Limpeza',
  category: 'Casa e Limpeza',
  categorySlug: 'casa-e-limpeza',
  theme: {
    accent: '#C84B28',
    accentHover: '#A33B1E',
    accentSoft: '#FFF7ED',
    pastelBg: '#FFF4EE',
    borderAccent: '#FDBA74',
  },
  hero: {
    eyebrow: 'Casa e Limpeza · Churrasqueira Sem Fumo Portátil',
    title: 'Sabor a grelhado verdadeiro na cozinha, varanda ou campismo sem encher a casa de fumo',
    subtitle:
      'A Brasa combina corpo em aço com revestimento cerâmico, grelha de aço inoxidável alimentar, pegas termoisolantes em madeira e peças totalmente desmontáveis fáceis de lavar.',
    rating: 4.8,
    reviewsCount: 1210,
    gallery: [
      {
        src: '/images/original/brasa/brasa-1.webp',
        alt: 'Churrasqueira compacta sem fumo Brasa para interior e exterior',
        label: 'Vista principal',
      },
      {
        src: '/images/original/brasa/brasa-2.jpg',
        alt: 'Grelhador portátil Brasa usado em mesa de cozinha ou varanda',
        label: 'Interior e varanda',
      },
      {
        src: '/images/original/brasa/brasa-3.webp',
        alt: 'Grelha em aço inoxidável alimentar e ventilação inferior Brasa',
        label: 'Grelha inox',
      },
      {
        src: '/images/original/brasa/brasa-4.jpg',
        alt: 'Pegas de madeira termoisolantes e corpo cerâmico resistente Brasa',
        label: 'Pegas seguras',
      },
      {
        src: '/images/original/brasa/brasa-5.webp',
        alt: 'Peças desmontáveis da churrasqueira Brasa para limpeza rápida',
        label: 'Fácil de lavar',
      },
    ],
    highlights: [
      'Grelhador de mesa concebido para reduzir o fumo ao mínimo em espaços fechados',
      'Acendimento rápido para 2 a 5 pessoas — ideal em varandas, cozinha ou campismo',
      'Peças internas e grelha inox desmontáveis para limpeza fácil na cozinha',
    ],
    guaranteeNote: 'Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Cartão',
  },
  packsSectionTitle: 'Escolha a sua oferta',
  packs: [
    {
      id: 'pack-1',
      title: '1 Unidade',
      subtitle: '1 × Churrasqueira Compacta Brasa para 2 a 5 pessoas',
      units: 1,
      price: 39.99,
      compareAt: 59.99,
      discountLabel: '-33%',
      savingsLabel: 'Poupe 20,00 €',
      image: '/images/original/brasa/brasa-1.webp',
      isPopular: false,
    },
    {
      id: 'pack-2',
      title: '2 Unidades',
      subtitle: '2 × Churrasqueiras Brasa — perfeita para casa + casa de férias ou oferta',
      badge: 'Pack família',
      units: 2,
      price: 59.99,
      compareAt: 89.99,
      discountLabel: '-33%',
      savingsLabel: 'Poupe 30,00 €',
      image: '/images/original/brasa/brasa-1.webp',
      isPopular: true,
    },
  ],
  storyBlocks: [
    {
      id: 'br-story-1',
      eyebrow: '01 · Grelhar Sem Fumo',
      title: 'Desfrute de carne, peixe e legumes grelhados mesmo em apartamento',
      htmlBody:
        'A arquitetura cilíndrica da <strong>Brasa</strong> com janelas de ventilação inferiores regula o fluxo de ar de forma natural, reduzindo drasticamente a emissão de fumo e odores para poder grelhar na varanda ou na cozinha.',
      image: '/images/original/brasa/brasa-2.jpg',
      imageAlt: 'Grelhado sem fumo na mesa com churrasqueira Brasa',
      highlights: [
        'Ideal para 2 a 5 pessoas à volta da mesa',
        'Pronta para grelhar em poucos minutos',
        'Perfeita para varandas, terraços e campismo',
      ],
    },
    {
      id: 'br-story-2',
      eyebrow: '02 · Materiais Seguros',
      title: 'Inox alimentar, revestimento cerâmico e pegas frias em madeira',
      htmlBody:
        'O corpo exterior em aço com revestimento cerâmico resiste a altas temperaturas e riscos, enquanto a <strong>grelha em aço inoxidável alimentar</strong> distribui o calor de modo uniforme e as <strong>pegas em madeira maciça</strong> permitem mover o grelhador com segurança.',
      image: '/images/original/brasa/brasa-4.jpg',
      imageAlt: 'Pegas de madeira termoisolantes e grelha inox da Brasa',
      highlights: [
        'Pegas termoisolantes anti-queimaduras',
        'Corpo estável em aço com acabamento cerâmico',
        'Grelha de inox própria para contacto alimentar',
      ],
    },
    {
      id: 'br-story-3',
      eyebrow: '03 · Limpeza Instantânea',
      title: 'Desmonta-se por completo e arruma-se em qualquer armário',
      htmlBody:
        'Depois de arrefecer, a grelha superior e os compartimentos internos separam-se facilmente para lavar debaixo da torneira com uma esponja suave — sem cinzas presas nem esforço.',
      image: '/images/original/brasa/brasa-5.webp',
      imageAlt: 'Componentes desmontáveis da Brasa fáceis de lavar e arrumar',
      highlights: [
        'Componentes internos totalmente desmontáveis',
        'Lavagem simples na banca ou máquina de lavar loiça',
        'Tamanho compacto para guardar numa prateleira',
      ],
    },
  ],
  demoSection: {
    eyebrow: 'Preparação e utilização',
    title: 'Três passos simples para um churrasco rápido sem complicações',
    subtitle: 'Do acendimento à limpeza em poucos minutos.',
    steps: [
      {
        stepNumber: '01',
        title: 'Prepare a base e a fonte de calor',
        description:
          'Pouse a Brasa numa superfície plana e estável, confirme que a bandeja interior está encaixada e prepare o combustível na zona central.',
        durationLabel: '2 min',
        image: '/images/original/brasa/brasa-3.webp',
        imageAlt: 'Montagem da bandeja interior e ventilação da Brasa',
      },
      {
        stepNumber: '02',
        title: 'Coloque a grelha inox e grelhe',
        description:
          'Assente a grelha de aço inoxidável e disponha carnes, peixes ou legumes enquanto as janelas laterais mantêm o fluxo de ar.',
        durationLabel: '10–15 min',
        image: '/images/original/brasa/brasa-2.jpg',
        imageAlt: 'Alimentos a grelhar uniformemente na Brasa',
      },
      {
        stepNumber: '03',
        title: 'Deixe arrefecer, desmonte e lave',
        description:
          'Quando terminar, aguarde o arrefecimento completo antes de retirar os componentes interiores e lavar com esponja e detergente.',
        durationLabel: '3 min',
        image: '/images/original/brasa/brasa-5.webp',
        imageAlt: 'Desmontagem e lavagem rápida das peças Brasa',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Ficha técnica',
    title: 'Materiais e Especificações Brasa',
    subtitle: 'Construção compacta e resistente para uso doméstico e ar livre.',
    items: [
      { label: 'Tipo', value: 'Grelhador de mesa compacto com redução de fumo' },
      { label: 'Capacidade ideal', value: 'Refeições de 2 a 5 pessoas' },
      { label: 'Corpo exterior', value: 'Aço com revestimento cerâmico resistente ao calor e riscos' },
      { label: 'Grelha', value: 'Aço inoxidável de qualidade alimentar' },
      { label: 'Pegas', value: 'Madeira maciça tratada termoisolante' },
      { label: 'Limpeza', value: 'Peças desmontáveis laváveis na banca ou máquina da loiça' },
    ],
    includedInBox: [
      '1 ou 2 × Churrasqueiras Compactas Brasa consoante o pack escolhido',
      'Grelha de aço inoxidável e compartimentos desmontáveis',
      'Manual em Português e garantia de 30 dias',
    ],
  },
  reviewsSection: {
    eyebrow: 'Avaliações verificadas em Portugal',
    title: 'Sabor a brasa em apartamentos e campismo',
    averageRating: 4.8,
    totalReviews: 1210,
    reviews: [
      {
        id: 'br-rev-1',
        author: 'Tiago Magalhães',
        location: 'Lisboa',
        rating: 5,
        dateLabel: 'Há 3 dias',
        verifiedPack: '1 Unidade',
        title: 'Perfeita para a nossa varanda',
        body: 'Moramos num apartamento e nunca podíamos fazer grelhados. A Brasa aquece depressa, quase não faz fumo e lava-se num instante.',
      },
      {
        id: 'br-rev-2',
        author: 'Margarida Lopes',
        location: 'Faro',
        rating: 5,
        dateLabel: 'Há 1 semana',
        verifiedPack: '2 Unidades',
        title: 'Levámos para o parque de campismo e foi um sucesso',
        body: 'Super compacta na mala do carro e segura de pegar pelas asas de madeira. Grelhámos peixe e legumes para 4 pessoas sem esforço.',
      },
      {
        id: 'br-rev-3',
        author: 'Duarte Pinto',
        location: 'Porto',
        rating: 5,
        dateLabel: 'Há 2 semanas',
        verifiedPack: '1 Unidade',
        title: 'Fácil de desmontar e arrumar',
        body: 'O facto de desmontar toda facilita muito na hora de lavar na banca da cozinha. Cabe perfeitamente no armário.',
      },
      {
        id: 'br-rev-4',
        author: 'Paulo Ferreira',
        location: 'Aveiro',
        rating: 4,
        dateLabel: 'Há 3 semanas',
        verifiedPack: '2 Unidades',
        title: 'Ótima qualidade dos materiais',
        body: 'A grelha de inox é resistente e o acabamento cerâmico limpa-se muito bem. Entrega em 48 horas.',
      },
    ],
  },
  faqs: [
    {
      id: 'br-faq-1',
      question: 'Para quantas pessoas é indicada a churrasqueira Brasa?',
      answer:
        'Foi concebida para grupos de 2 a 5 pessoas, sendo ideal para refeições em família, varandas ou jantares com amigos.',
    },
    {
      id: 'br-faq-2',
      question: 'Posso usar numa varanda ou terraço de apartamento?',
      answer:
        'Sim. Graças ao fluxo de ar otimizado que reduz o fumo ao mínimo e ao tamanho portátil, é excelente para varandas, terraços, cozinhas ventiladas e campismo.',
    },
    {
      id: 'br-faq-3',
      question: 'É difícil de limpar depois de cozinhar?',
      answer:
        'Não. A grelha e os compartimentos internos desmontam-se por completo e lavam-se facilmente na banca ou na máquina da loiça.',
    },
    {
      id: 'br-faq-4',
      question: 'As pegas aquecem durante a utilização?',
      answer:
        'As pegas laterais são em madeira maciça termoisolante para permitir um manuseamento seguro sem risco de queimaduras.',
    },
    {
      id: 'br-faq-5',
      question: 'Posso pagar apenas na entrega?',
      answer:
        'Sim. Aceitamos pagamento à cobrança na entrega, MB WAY, Multibanco e Cartão, sempre com envio grátis em Portugal.',
    },
  ],
};

export const CATALOG_LANDINGS: Record<string, ProductLandingConfig> = {
  amparo: AMPARO_LANDING,
  comfybots: COMFYBOTS_LANDING,
  freshsofa: FRESHSOFA_LANDING,
  noel: NOEL_LANDING,
  artbundle: ARTBUNDLE_LANDING,
  mandaled: MANDALED_LANDING,
  crystalserum: CRYSTALSERUM_LANDING,
  eyeprint: EYEPRINT_LANDING,
  buzzoff: BUZZOFF_LANDING,
  aubry: AUBRY_LANDING,
  loom: LOOM_LANDING,
  core: CORE_LANDING,
  barkstop: BARKSTOP_LANDING,
  cutterpro: CUTTERPRO_LANDING,
  drayvortex: DRAYVORTEX_LANDING,
  brasa: BRASA_LANDING,
};
