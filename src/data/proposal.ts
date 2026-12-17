export interface ProposalFinding {
  id: string;
  area: string;
  severity: 'Crítico' | 'Conversão' | 'Confiança';
  beforeTitle: string;
  beforeDetail: string;
  afterTitle: string;
  afterDetail: string;
}

export const PROPOSAL_SUMMARY = {
  studioName: 'Joha IA Studio',
  clientName: 'Nívora-PT',
  sourceDomain: 'nivora-pt.com',
  headline: 'Redesenho Estratégico Nívora-PT — Diagnóstico e Melhoria Real',
  intro:
    'Comparativa direta entre os problemas detetados na auditoria a nivora-pt.com e as soluções implementadas nesta proposta interativa 100% em Português Europeu (pt-PT).',
};

export const PROPOSAL_FINDINGS: ProposalFinding[] = [
  {
    id: 'pf-1',
    area: 'Hero & Primeira Impressão',
    severity: 'Crítico',
    beforeTitle: 'Hero partido em telemóvel com 500 px em branco',
    beforeDetail:
      'No ecrã móvel atual, o bloco inicial apresentava um espaço vazio superior a 500 px antes de qualquer conteúdo útil ou chamada à ação.',
    afterTitle: 'Hero editorial compacto e conversão imediata',
    afterDetail:
      'Acima da dobra vê-se de imediato o título único H1, proposta de valor em pt-PT, botão Explorar catálogo e fotografia limpa 1:1 sem sobreposições.',
  },
  {
    id: 'pf-2',
    area: 'Catálogo na Página Inicial',
    severity: 'Crítico',
    beforeTitle: '0 produtos visíveis na Home',
    beforeDetail:
      'A página inicial não mostrava produtos reais nem cartões clicáveis, obrigando o visitante a procurar manualmente o que comprar.',
    afterTitle: 'Produto real ByeMold visível + 10 categorias reais',
    afterDetail:
      'A Home apresenta o catálogo de imediato com cartão clicável para /byemold, descontos claros e navegação para todas as 10 categorias oficiais.',
  },
  {
    id: 'pf-3',
    area: 'Localização Linguística (pt-PT)',
    severity: 'Conversão',
    beforeTitle: 'Mistura de Espanhol e Português do Brasil',
    beforeDetail:
      'Textos misturavam termos em espanhol e pt-BR, quebrando a naturalidade e a confiança junto do consumidor português.',
    afterTitle: 'Copy 100% Português Europeu (pt-PT)',
    afterDetail:
      'Terminologia consistente em toda a loja: Pesquisar, Perguntas frequentes, Telemóvel, Morada, Código postal, Pagamento na entrega e Poupa X €.',
  },
  {
    id: 'pf-4',
    area: 'Página de Produto ByeMold',
    severity: 'Crítico',
    beforeTitle: '5 FAQs vazias na landing de ByeMold',
    beforeDetail:
      'As cinco perguntas frequentes exibiam títulos sem resposta ao abrir, gerando desconfiança mesmo antes do checkout.',
    afterTitle: '5 FAQs reais, detalhadas e acessíveis',
    afterDetail:
      'Acordeão nativo (<details>) com respostas concretas sobre capacidade real (100 ml), tempo de atuação, superfícies, cheiro e pagamento na entrega.',
  },
  {
    id: 'pf-5',
    area: 'Coerência de Preços e Packs',
    severity: 'Conversão',
    beforeTitle: 'Selo "POUPE 30€" matematicamente incoerente',
    beforeDetail:
      'A diferença exibida entre o preço riscado e o preço promocional não correspondia à poupança anunciada, além de inconsistências de ml/capacidade.',
    afterTitle: 'Cálculos exatos e ficha técnica unificada (100 ml)',
    afterDetail:
      '1 × Gel por 29,99 € (antes 39,99 €, -25% · Poupa 10,00 €) e Pack 2 × por 39,99 € (antes 79,98 €, -50% · Poupa 39,99 €), tudo a 100 ml / 3.38 fl.oz.',
  },
  {
    id: 'pf-6',
    area: 'Métodos de Pagamento Locais',
    severity: 'Conversão',
    beforeTitle: 'Sem MB WAY nem Multibanco visíveis',
    beforeDetail:
      'Faltavam os métodos de pagamento preferidos em Portugal e clareza no fluxo de pagamento à cobrança.',
    afterTitle: 'Pagamento na entrega, MB WAY e Multibanco / Cartão',
    afterDetail:
      'Seletor integrado diretamente no carrinho e no formulário de encomenda rápida em pt-PT com prazos reais de envio em Portugal.',
  },
  {
    id: 'pf-7',
    area: 'Cabeçalho e Pesquisa',
    severity: 'Conversão',
    beforeTitle: 'Menu em 3 filas + pesquisa cortada ("Bu")',
    beforeDetail:
      'O menu partia-se em várias linhas desalinhadas e o campo de pesquisa aparecia cortado com o texto incompleto "Bu".',
    afterTitle: 'Cápsula cristal em 1 linha + Megamenú + Pesquisa real',
    afterDetail:
      'Cabeçalho flutuante limpo com barra de pesquisa funcional ("Pesquisar na Nívora..."), megamenú ao passar o rato com as 10 categorias e carrinho acessível.',
  },
  {
    id: 'pf-8',
    area: 'Confiança Legal em Portugal',
    severity: 'Confiança',
    beforeTitle: 'Sem NIPC nem Livro de Reclamações no rodapé',
    beforeDetail:
      'Ausência de identificação fiscal portuguesa e de acesso às páginas legais obrigatórias.',
    afterTitle: 'Rodapé preparado com NIPC Demo e Livro de Reclamações',
    afterDetail:
      'Estrutura legal planeada (Condições de compra, Privacidade, Cookies e Livro de Reclamações assinalados para a próxima fase) e bloco de identificação PT.',
  },
];
