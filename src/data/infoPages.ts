export type InfoPageCategory = 'Apoio ao Cliente' | 'Informação Legal';

export interface InfoTextSegment {
  bold?: string;
  text: string;
}

export interface InfoSection {
  id: string;
  title: string;
  paragraphs: InfoTextSegment[];
  bullets?: InfoTextSegment[];
  callout?: {
    title: string;
    body: string;
    tone?: 'warm' | 'trust';
  };
}

export interface InfoHighlight {
  label: string;
  value: string;
}

export interface InfoPageData {
  slug: string;
  path: string;
  category: InfoPageCategory;
  title: string;
  subtitle: string;
  updatedAt: string;
  highlights: InfoHighlight[];
  sections: InfoSection[];
  relatedPaths: string[];
  hasContactForm?: boolean;
  externalAction?: {
    label: string;
    url: string;
    description: string;
  };
}

export const INFO_PAGES: InfoPageData[] = [
  {
    slug: 'apoio-ao-cliente',
    path: '/apoio-ao-cliente',
    category: 'Apoio ao Cliente',
    title: 'Apoio ao Cliente',
    subtitle:
      'Equipa de atendimento em Português Europeu para acompanhar encomendas, trocas, garantias e dúvidas sobre os nossos produtos em Portugal.',
    updatedAt: 'Atualizado para Portugal (pt-PT)',
    hasContactForm: true,
    highlights: [
      { label: 'Prazo de resposta', value: '< 24 h úteis' },
      { label: 'Horário (Lisboa)', value: 'Seg. a Sex. · 09h00–18h00' },
      { label: 'E-mail direto', value: 'suporte@nivora-pt.com' },
      { label: 'WhatsApp (Demo)', value: '+351 910 000 000' },
    ],
    sections: [
      {
        id: 'canais-atendimento',
        title: 'Canais de atendimento e horários em Portugal',
        paragraphs: [
          {
            bold: 'Atendimento em Português de Portugal:',
            text: 'A equipa da Nívora-PT presta assistência dedicada de segunda a sexta-feira, entre as 09h00 e as 18h00 (hora de Portugal Continental), exceto feriados nacionais.',
          },
          {
            bold: 'Tempo médio de resposta inferior a 24 horas úteis:',
            text: 'Todas as mensagens recebidas por e-mail ou através do formulário nesta página recebem resposta estruturada em menos de 24 horas úteis, por ordem de chegada.',
          },
        ],
        bullets: [
          {
            bold: 'Correio eletrónico oficial:',
            text: 'suporte@nivora-pt.com — ideal para anexar fotografias, números de encomenda ou pedidos de garantia.',
          },
          {
            bold: 'WhatsApp de apoio (Canal Demo):',
            text: '+351 910 000 000 — canal demonstrativo para acompanhamento rápido do estado de entrega.',
          },
          {
            bold: 'Identificação do operador:',
            text: 'Nívora-PT Comércio Digital, Lda. (Dados Demo) — [Denominação Social / NIPC Demo], Lisboa, Portugal.',
          },
        ],
      },
      {
        id: 'acompanhamento-encomendas',
        title: 'Como agilizar o seu pedido',
        paragraphs: [
          {
            bold: 'Indique o número da encomenda:',
            text: 'Sempre que nos contactar sobre uma compra já efetuada, inclua a referência da encomenda (ex.: NV-PT-2026-0000) e o telemóvel ou e-mail utilizado no registo.',
          },
          {
            bold: 'Alterações de morada ou horário:',
            text: 'Se precisar de ajustar a morada de entrega ou deixar indicações para o estafeta, envie-nos mensagem nas primeiras horas após a compra para intervirmos antes da expedição.',
          },
        ],
        callout: {
          title: 'Resolução rápida antes de reclamar',
          body: 'Mais de 95% das questões de envio, devolução ou garantia ficam resolvidas no primeiro contacto com o nosso apoio ao cliente, sem burocracias.',
          tone: 'trust',
        },
      },
      {
        id: 'formulario-contacto',
        title: 'Formulário de contacto direto',
        paragraphs: [
          {
            bold: 'Envie-nos a sua questão agora:',
            text: 'Preencha os campos abaixo com os seus dados. Receberá uma confirmação imediata no ecrã com a referência do seu pedido de apoio.',
          },
        ],
      },
    ],
    relatedPaths: [
      '/envios-e-entregas',
      '/devolucoes-e-reembolsos',
      '/garantias',
      '/livro-de-reclamacoes',
    ],
  },
  {
    slug: 'envios-e-entregas',
    path: '/envios-e-entregas',
    category: 'Apoio ao Cliente',
    title: 'Envios e Entregas',
    subtitle:
      'Expedição rápida a partir de armazém logístico em 24 horas úteis e entrega gratuita em Portugal Continental e Ilhas entre 48 e 72 horas úteis.',
    updatedAt: 'Atualizado para Portugal (pt-PT)',
    highlights: [
      { label: 'Preparação', value: 'Até 24 h úteis' },
      { label: 'Entrega estimada', value: '48–72 h úteis' },
      { label: 'Custo de envio', value: 'Grátis em Portugal' },
      { label: 'Cobertura', value: 'Continente e Ilhas' },
    ],
    sections: [
      {
        id: 'preparacao-prazos',
        title: 'Preparação e prazos de entrega',
        paragraphs: [
          {
            bold: 'Preparação em 24 horas úteis:',
            text: 'As encomendas confirmadas até às 14h00 de um dia útil entram em preparação no próprio dia e são expedidas no prazo máximo de 24 horas úteis.',
          },
          {
            bold: 'Entrega grátis em 48–72 horas úteis:',
            text: 'Em Portugal Continental, a entrega ocorre habitualmente entre 48 e 72 horas úteis após a expedição, sem custos adicionais de portes para o cliente.',
          },
          {
            bold: 'Regiões Autónomas (Açores e Madeira):',
            text: 'Também efetuamos envios gratuitos para os arquipélagos da Madeira e dos Açores. Consoante a ilha de destino e a ligação marítima ou aérea da transportadora, o prazo pode acrescer de 2 a 4 dias úteis face ao Continente.',
          },
        ],
      },
      {
        id: 'seguimento-encomenda',
        title: 'Seguimento e notificações',
        paragraphs: [
          {
            bold: 'Código de seguimento (tracking):',
            text: 'Assim que a transportadora recolher a sua encomenda, receberá uma notificação por e-mail ou SMS com a ligação de seguimento em tempo real.',
          },
        ],
        bullets: [
          {
            bold: 'Pagamento na entrega:',
            text: 'Caso tenha optado por Pagamento na entrega, tenha o valor exato preparado em numerário ou confirme a disponibilidade de terminal multibanco junto do estafeta.',
          },
          {
            bold: 'Verificação exterior da embalagem:',
            text: 'Se notar a caixa visivelmente danificada no momento da receção, registe uma reserva na guia do estafeta e contacte suporte@nivora-pt.com no prazo de 24 horas.',
          },
        ],
      },
      {
        id: 'tentativas-entrega',
        title: 'Tentativas de entrega e ausências',
        paragraphs: [
          {
            bold: 'Até duas tentativas de entrega:',
            text: 'A transportadora realiza até duas tentativas na morada indicada. Sempre que possível, o estafeta efetua contacto telefónico prévio para o telemóvel associado à encomenda.',
          },
          {
            bold: 'Reagendamento ou ponto de recolha:',
            text: 'Se não estiver ninguém na morada, será deixada indicação para reagendamento ou levantamento num ponto de recolha parceiro próximo da sua zona.',
          },
        ],
        callout: {
          title: 'Dica de entrega rápida',
          body: 'Se passa o dia fora de casa, pode indicar a morada do seu local de trabalho ou adicionar notas para o estafeta no momento da encomenda.',
          tone: 'warm',
        },
      },
    ],
    relatedPaths: [
      '/devolucoes-e-reembolsos',
      '/condicoes-gerais-de-contratacao',
      '/apoio-ao-cliente',
      '/garantias',
    ],
  },
  {
    slug: 'devolucoes-e-reembolsos',
    path: '/devolucoes-e-reembolsos',
    category: 'Apoio ao Cliente',
    title: 'Política de Devoluções e Reembolsos',
    subtitle:
      'Dispõe de 30 dias seguidos para experimentar os artigos Nívora-PT com tranquilidade, processo simples de recolha e reembolso transparente.',
    updatedAt: 'Atualizado para Portugal (pt-PT)',
    highlights: [
      { label: 'Período de teste', value: '30 dias seguidos' },
      { label: 'Recolha', value: 'Agendada em casa' },
      { label: 'Prazo de reembolso', value: 'Até 5–7 dias úteis' },
      { label: 'Pagamentos à cobrança', value: 'Reembolso por IBAN' },
    ],
    sections: [
      {
        id: 'prazo-30-dias',
        title: '30 dias para experimentar sem preocupações',
        paragraphs: [
          {
            bold: 'Prazo alargado de satisfação:',
            text: 'Para além do direito legal de livre resolução de 14 dias previsto na legislação portuguesa, a Nívora-PT oferece-lhe até 30 dias seguidos após a receção da encomenda para avaliar o artigo.',
          },
          {
            bold: 'Como iniciar uma devolução:',
            text: 'Basta enviar um e-mail para suporte@nivora-pt.com com o assunto «Devolução + N.º de Encomenda», indicando o motivo da devolução ou pedido de troca.',
          },
        ],
      },
      {
        id: 'estado-artigo',
        title: 'Condições e estado do artigo',
        paragraphs: [
          {
            bold: 'Critérios de aceitação:',
            text: 'O artigo deve ser devolvido completo, sem sinais de utilização abusiva ou danos causados por uso indevido, acompanhado da embalagem original e de todos os acessórios, manuais ou frascos incluídos no pack.',
          },
        ],
        bullets: [
          {
            bold: 'Produtos de higiene ou selados:',
            text: 'Por razões de proteção da saúde e higiene, artigos selados cuja embalagem tenha sido aberta após a entrega só são aceites em caso de defeito ou não conformidade.',
          },
          {
            bold: 'Artigos com defeito à chegada:',
            text: 'Se o produto chegar danificado ou apresentar anomalia funcional, a Nívora-PT assume integralmente os custos de recolha e substituição ou reembolso total.',
          },
        ],
      },
      {
        id: 'recolha-reembolsos',
        title: 'Recolha e meios de reembolso',
        paragraphs: [
          {
            bold: 'Recolha cómoda na sua morada:',
            text: 'Após validação do pedido pela nossa equipa, agendamos a recolha por estafeta na morada indicada por si ou fornecemos etiqueta de envio para entrega num ponto parceiro.',
          },
          {
            bold: 'Processamento do reembolso:',
            text: 'Assim que o artigo chegue ao nosso armazém e passe a inspeção de conformidade, emitimos o reembolso no prazo máximo de 5 a 7 dias úteis (e nunca superior a 14 dias legais).',
          },
        ],
        bullets: [
          {
            bold: 'MB WAY, Multibanco ou Cartão:',
            text: 'O valor é devolvido preferencialmente através do mesmo método de pagamento utilizado na compra original.',
          },
          {
            bold: 'Pagamento na entrega (à cobrança):',
            text: 'Para encomendas pagas em numerário ou ao estafeta no ato da entrega, o reembolso é efetuado por transferência bancária para o IBAN indicado pelo titular da encomenda.',
          },
        ],
      },
    ],
    relatedPaths: [
      '/garantias',
      '/condicoes-gerais-de-contratacao',
      '/envios-e-entregas',
      '/apoio-ao-cliente',
    ],
  },
  {
    slug: 'garantias',
    path: '/garantias',
    category: 'Apoio ao Cliente',
    title: 'Informação sobre Garantias',
    subtitle:
      'Todos os bens comercializados pela Nívora-PT beneficiam da garantia legal de conformidade de 3 anos em Portugal, ao abrigo do Decreto-Lei n.º 84/2021.',
    updatedAt: 'Conforme ao Decreto-Lei n.º 84/2021',
    highlights: [
      { label: 'Garantia legal (PT)', value: '3 anos' },
      { label: 'Enquadramento', value: 'Decreto-Lei n.º 84/2021' },
      { label: 'Presunção legal', value: 'Primeiros 2 anos' },
      { label: 'Contacto técnico', value: 'suporte@nivora-pt.com' },
    ],
    sections: [
      {
        id: 'garantia-legal-3-anos',
        title: 'Garantia legal de 3 anos em Portugal',
        paragraphs: [
          {
            bold: 'Prazo de 3 anos a contar da entrega:',
            text: 'Nos termos do Decreto-Lei n.º 84/2021, de 18 de outubro, que regula os direitos do consumidor na compra e venda de bens em Portugal, todos os artigos novos adquiridos na Nívora-PT dispõem de um prazo de garantia de 3 anos a partir da data de entrega.',
          },
          {
            bold: 'Presunção de não conformidade:',
            text: 'Durante os primeiros 2 anos após a entrega, presume-se que qualquer falta de conformidade manifestada já existia na data em que o bem foi entregue, salvo quando tal for incompatível com a natureza do bem ou com as características da falta de conformidade.',
          },
        ],
      },
      {
        id: 'cobertura-exclusoes',
        title: 'O que está coberto e o que fica excluído',
        paragraphs: [
          {
            bold: 'Cobertura de conformidade:',
            text: 'A garantia cobre defeitos de fabrico, falhas de materiais, avarias técnicas não provocadas pelo utilizador e desconformidades entre o artigo entregue e a descrição apresentada na loja.',
          },
        ],
        bullets: [
          {
            bold: 'Soluções disponíveis por lei:',
            text: 'Em caso de falta de conformidade, o consumidor tem direito à reposição da conformidade através de reparação ou substituição gratuita, redução proporcional do preço ou resolução do contrato nos termos legais.',
          },
          {
            bold: 'Exclusões normais:',
            text: 'Não estão abrangidos o desgaste natural decorrente da utilização normal (como consumíveis, líquidos ou recargas), danos por quedas, humidade fora das especificações do produto, ligação elétrica inadequada ou abertura/reparação não autorizada.',
          },
        ],
      },
      {
        id: 'como-acionar',
        title: 'Como acionar a garantia passo a passo',
        paragraphs: [
          {
            bold: 'Comunicação rápida:',
            text: 'Caso detete alguma anomalia durante o período de garantia, contacte suporte@nivora-pt.com indicando o número da encomenda, a descrição detalhada do problema e fotografias ou vídeo curto que evidenciem a avaria.',
          },
          {
            bold: 'Análise e resposta sem custos:',
            text: 'A nossa equipa avalia o processo em menos de 24 horas úteis e organiza a recolha ou substituição sem encargos para o cliente sempre que a não conformidade se confirme.',
          },
        ],
        callout: {
          title: 'Guarde a confirmação da sua encomenda',
          body: 'O e-mail de confirmação ou a fatura digital servem como comprovativo da data de entrega para efeitos de garantia.',
          tone: 'trust',
        },
      },
    ],
    relatedPaths: [
      '/devolucoes-e-reembolsos',
      '/condicoes-gerais-de-contratacao',
      '/apoio-ao-cliente',
      '/livro-de-reclamacoes',
    ],
  },
  {
    slug: 'termos-de-servico',
    path: '/termos-de-servico',
    category: 'Informação Legal',
    title: 'Termos de Serviço',
    subtitle:
      'Regras gerais de acesso, navegação e utilização da loja online Nívora-PT, incluindo transparência de preços com IVA incluído e disponibilidade.',
    updatedAt: 'Atualizado para Portugal (pt-PT)',
    highlights: [
      { label: 'Moeda e impostos', value: 'EUR (€) · IVA incluído' },
      { label: 'Âmbito territorial', value: 'Portugal' },
      { label: 'Entidade Demo', value: '[Denominação Social / NIPC Demo]' },
      { label: 'Suporte', value: 'suporte@nivora-pt.com' },
    ],
    sections: [
      {
        id: 'objeto-aceitacao',
        title: 'Objeto e aceitação dos termos',
        paragraphs: [
          {
            bold: 'Utilização da plataforma:',
            text: 'Os presentes Termos de Serviço regulam o acesso e a utilização do sítio web Nívora-PT, gerido em ambiente demonstrativo por Nívora-PT Comércio Digital, Lda. (Dados Demo) — [Denominação Social / NIPC Demo], com sede em Lisboa, Portugal.',
          },
          {
            bold: 'Aceitação pelo utilizador:',
            text: 'Ao navegar na loja, adicionar artigos ao carrinho ou submeter um pedido, o utilizador declara ter lido e aceite estes Termos de Serviço, bem como a Política de Privacidade e as Condições Gerais de Contratação.',
          },
        ],
      },
      {
        id: 'precos-iva',
        title: 'Preços, IVA incluído e disponibilidade',
        paragraphs: [
          {
            bold: 'Preços finais transparentes:',
            text: 'Todos os preços apresentados na Nívora-PT estão expressos em Euros (€) e incluem o Imposto sobre o Valor Acrescentado (IVA) à taxa legal aplicável em Portugal.',
          },
          {
            bold: 'Disponibilidade de stock:',
            text: 'Os produtos exibidos encontram-se sujeitos à disponibilidade de existências em armazém. Em caso de rutura pontual após a submissão de encomenda, o cliente será informado de imediato para optar por aguardar reposição, trocar de artigo ou cancelar com reembolso integral.',
          },
          {
            bold: 'Erros informáticos ou tipográficos:',
            text: 'Reservamo-nos o direito de corrigir eventuais lapsos manifestos de preço, imagem ou descrição antes da expedição da encomenda, dando sempre ao cliente a possibilidade de confirmar ou anular o pedido.',
          },
        ],
      },
      {
        id: 'propriedade-intelectual',
        title: 'Propriedade intelectual e uso adequado',
        paragraphs: [
          {
            bold: 'Direitos reservados:',
            text: 'Todos os textos, marcas, logótipos, fotografias, ilustrações e código visual presentes no portal pertencem à Nívora-PT ou aos respetivos licenciantes, sendo proibida a sua reprodução comercial sem autorização prévia por escrito.',
          },
          {
            bold: 'Utilização lícita:',
            text: 'O utilizador compromete-se a fornecer dados verdadeiros e completos aquando da realização de encomendas e a não utilizar o sítio web para fins ilícitos ou que prejudiquem o seu funcionamento normal.',
          },
        ],
      },
    ],
    relatedPaths: [
      '/condicoes-gerais-de-contratacao',
      '/aviso-legal',
      '/politica-de-privacidade',
      '/livro-de-reclamacoes',
    ],
  },
  {
    slug: 'condicoes-gerais-de-contratacao',
    path: '/condicoes-gerais-de-contratacao',
    category: 'Informação Legal',
    title: 'Condições Gerais de Contratação',
    subtitle:
      'Condições aplicáveis às compras realizadas na Nívora-PT em Portugal: processo de encomenda, Pagamento na entrega, MB WAY, Multibanco, livre resolução e RAL.',
    updatedAt: 'Atualizado para Portugal (pt-PT)',
    highlights: [
      { label: 'Métodos locais', value: 'Cobrança · MB WAY · Multibanco' },
      { label: 'Livre resolução', value: '14 dias legais / 30 dias loja' },
      { label: 'Garantia legal', value: '3 anos (DL 84/2021)' },
      { label: 'Resolução litígios', value: 'Entidades RAL (PT)' },
    ],
    sections: [
      {
        id: 'processo-compra',
        title: 'Processo de compra e celebração do contrato',
        paragraphs: [
          {
            bold: 'Passo a passo simples:',
            text: 'Para efetuar uma compra, o cliente seleciona o artigo ou pack pretendido, adiciona ao carrinho ou abre o formulário de encomenda rápida, preenche os dados de entrega em Portugal e escolhe o método de pagamento.',
          },
          {
            bold: 'Confirmação contratual:',
            text: 'O contrato considera-se celebrado após a confirmação final da encomenda e a verificação dos dados de envio. Em encomendas pagas na entrega, a nossa equipa pode validar o número de telemóvel antes da expedição para evitar falhas de estafeta.',
          },
        ],
      },
      {
        id: 'metodos-pagamento',
        title: 'Métodos de pagamento disponíveis em Portugal',
        paragraphs: [
          {
            bold: 'Pagamentos locais seguros:',
            text: 'A Nívora-PT disponibiliza os métodos de pagamento preferidos pelos consumidores portugueses, sem comissões ocultas.',
          },
        ],
        bullets: [
          {
            bold: 'Pagamento na entrega (à cobrança):',
            text: 'Paga diretamente ao estafeta no momento em que recebe a encomenda em casa ou no trabalho.',
          },
          {
            bold: 'MB WAY:',
            text: 'Pagamento instantâneo através do seu número de telemóvel associado à aplicação MB WAY, com autorização segura no telemóvel.',
          },
          {
            bold: 'Multibanco e Cartão:',
            text: 'Pagamento por referência Multibanco (entidade e referência geradas no checkout) ou cartão bancário Visa/Mastercard.',
          },
        ],
      },
      {
        id: 'livre-resolucao',
        title: 'Direito de livre resolução (14 / 30 dias)',
        paragraphs: [
          {
            bold: 'Direito legal de 14 dias (DL n.º 24/2014):',
            text: 'Nos contratos celebrados à distância, o consumidor tem o direito de resolver livremente o contrato no prazo de 14 dias de calendário a contar da receção do bem, sem necessidade de indicar motivo.',
          },
          {
            bold: 'Extensão comercial Nívora-PT para 30 dias:',
            text: 'De forma complementar, a Nívora-PT estende a possibilidade de devolução até aos 30 dias seguidos, desde que o artigo cumpra os requisitos indicados na Política de Devoluções e Reembolsos.',
          },
        ],
      },
      {
        id: 'ral-litigios',
        title: 'Resolução Alternativa de Litígios (RAL)',
        paragraphs: [
          {
            bold: 'Informação ao consumidor (Lei n.º 144/2015):',
            text: 'Em caso de litígio de consumo, o consumidor residente em Portugal pode recorrer a uma Entidade de Resolução Alternativa de Litígios de Consumo (RAL), nomeadamente ao Centro de Arbitragem de Conflitos de Consumo competente pela sua área geográfica (por exemplo, CACCL em Lisboa ou CICAP no Porto).',
          },
          {
            bold: 'Portal oficial:',
            text: 'Mais informações sobre a rede de centros de arbitragem em Portugal encontram-se disponíveis no Portal do Consumidor em www.consumidor.gov.pt. Operador demo: [Denominação Social / NIPC Demo].',
          },
        ],
      },
    ],
    relatedPaths: [
      '/devolucoes-e-reembolsos',
      '/envios-e-entregas',
      '/garantias',
      '/livro-de-reclamacoes',
    ],
  },
  {
    slug: 'politica-de-privacidade',
    path: '/politica-de-privacidade',
    category: 'Informação Legal',
    title: 'Política de Privacidade',
    subtitle:
      'Tratamento de dados pessoais em conformidade com o RGPD e a legislação portuguesa aplicável, com transparência total sobre direitos e conservação.',
    updatedAt: 'Conforme ao RGPD (UE) 2016/679',
    highlights: [
      { label: 'Enquadramento', value: 'RGPD · Lei n.º 58/2019' },
      { label: 'Autoridade (PT)', value: 'CNPD' },
      { label: 'Responsável Demo', value: '[Denominação Social / NIPC Demo]' },
      { label: 'Contacto privacidade', value: 'suporte@nivora-pt.com' },
    ],
    sections: [
      {
        id: 'responsavel-tratamento',
        title: 'Responsável pelo tratamento dos dados',
        paragraphs: [
          {
            bold: 'Entidade responsável (Dados Demo):',
            text: 'O tratamento dos dados pessoais recolhidos através deste portal é da responsabilidade de Nívora-PT Comércio Digital, Lda. (Dados Demo) — [Denominação Social / NIPC Demo], NIPC demo 500 000 000, com sede em Lisboa, Portugal, e contacto suporte@nivora-pt.com.',
          },
          {
            bold: 'Nota de demonstração:',
            text: 'Nesta proposta interativa, os formulários de encomenda e apoio ao cliente processam os dados apenas localmente no navegador para fins de demonstração funcional, não sendo enviados para servidores comerciais externos.',
          },
        ],
      },
      {
        id: 'dados-finalidades',
        title: 'Dados recolhidos, finalidades e conservação',
        paragraphs: [
          {
            bold: 'Princípio da minimização:',
            text: 'Recolhemos exclusivamente os dados estritamente necessários para processar encomendas, efetuar entregas e prestar apoio ao cliente em Portugal.',
          },
        ],
        bullets: [
          {
            bold: 'Execução de encomendas e entregas:',
            text: 'Nome completo, telemóvel, morada, código postal, localidade e indicações para o estafeta — conservados durante o prazo necessário à entrega, garantia de 3 anos e obrigações fiscais legais.',
          },
          {
            bold: 'Apoio ao cliente e garantias:',
            text: 'Nome, endereço de e-mail, referência da encomenda e conteúdo da mensagem — conservados enquanto o pedido estiver ativo e para registo de qualidade do serviço.',
          },
          {
            bold: 'Segurança e prevenção de fraude:',
            text: 'Registos técnicos mínimos de navegação para proteção contra acessos indevidos.',
          },
        ],
      },
      {
        id: 'direitos-cnpd',
        title: 'Direitos do titular e reclamação junto da CNPD',
        paragraphs: [
          {
            bold: 'Os seus direitos ao abrigo do RGPD:',
            text: 'Pode exercer a qualquer momento os direitos de acesso, retificação, apagamento («direito a ser esquecido»), limitação do tratamento, portabilidade dos dados e oposição ao tratamento, escrevendo para suporte@nivora-pt.com.',
          },
          {
            bold: 'Comissão Nacional de Proteção de Dados (CNPD):',
            text: 'Caso entenda que o tratamento dos seus dados pessoais viola o Regulamento Geral sobre a Proteção de Dados, assiste-lhe o direito de apresentar reclamação junto da autoridade de controlo portuguesa — a CNPD (www.cnpd.pt).',
          },
        ],
      },
    ],
    relatedPaths: [
      '/politica-de-cookies',
      '/aviso-legal',
      '/termos-de-servico',
      '/apoio-ao-cliente',
    ],
  },
  {
    slug: 'politica-de-cookies',
    path: '/politica-de-cookies',
    category: 'Informação Legal',
    title: 'Política de Cookies',
    subtitle:
      'Explicação clara sobre os cookies utilizados na loja Nívora-PT, a sua finalidade técnica ou analítica e como os gerir no seu navegador.',
    updatedAt: 'Atualizado para Portugal (pt-PT)',
    highlights: [
      { label: 'Cookies técnicas', value: 'Essenciais à loja' },
      { label: 'Cookies analíticas', value: 'Métricas agregadas' },
      { label: 'Controlo', value: 'Fácil de gerir' },
      { label: 'Contacto', value: 'suporte@nivora-pt.com' },
    ],
    sections: [
      {
        id: 'o-que-sao-cookies',
        title: 'O que são cookies e para que servem',
        paragraphs: [
          {
            bold: 'Pequenos ficheiros de navegador:',
            text: 'Os cookies e tecnologias semelhantes de armazenamento local são pequenos ficheiros guardados no seu computador ou telemóvel quando visita um sítio web, permitindo memorizar preferências e assegurar o funcionamento correto do carrinho de compras.',
          },
        ],
      },
      {
        id: 'tipos-cookies',
        title: 'Tipos de cookies utilizados',
        paragraphs: [
          {
            bold: 'Classificação por finalidade:',
            text: 'Na Nívora-PT distinguimos de forma transparente as categorias de cookies usadas para operar a loja.',
          },
        ],
        bullets: [
          {
            bold: 'Cookies técnicas e estritamente necessárias:',
            text: 'Indispensáveis para manter os artigos no carrinho, recordar o método de pagamento selecionado e garantir a navegação estável entre páginas. Não podem ser desativadas nos sistemas essenciais sem comprometer a compra.',
          },
          {
            bold: 'Cookies analíticas e de desempenho:',
            text: 'Permitem medir de forma agregada e anónima quais as páginas mais visitadas e identificar eventuais erros de carregamento para melhorar a experiência de utilização.',
          },
        ],
      },
      {
        id: 'como-gerir-cookies',
        title: 'Como gerir ou desativar cookies no navegador',
        paragraphs: [
          {
            bold: 'Controlo total pelo utilizador:',
            text: 'Pode gerir, bloquear ou eliminar cookies a qualquer momento diretamente nas definições de privacidade do seu navegador de Internet.',
          },
        ],
        bullets: [
          {
            bold: 'Google Chrome:',
            text: 'Definições > Privacidade e segurança > Cookies de terceiros e dados dos sites para gerir permissões.',
          },
          {
            bold: 'Apple Safari:',
            text: 'Definições / Preferências > Privacidade > Gerir dados dos sítios web.',
          },
          {
            bold: 'Mozilla Firefox:',
            text: 'Definições > Privacidade e segurança > Cookies e dados do site > Gerir dados.',
          },
          {
            bold: 'Microsoft Edge:',
            text: 'Definições > Cookies e permissões do site > Gerir e eliminar cookies e dados do site.',
          },
        ],
        callout: {
          title: 'Impacto ao desativar cookies essenciais',
          body: 'Se optar por bloquear todos os cookies técnicos, funcionalidades como a memorização do carrinho de compras podem deixar de funcionar corretamente.',
          tone: 'warm',
        },
      },
    ],
    relatedPaths: [
      '/politica-de-privacidade',
      '/termos-de-servico',
      '/aviso-legal',
      '/apoio-ao-cliente',
    ],
  },
  {
    slug: 'aviso-legal',
    path: '/aviso-legal',
    category: 'Informação Legal',
    title: 'Aviso Legal',
    subtitle:
      'Informação identificativa da entidade titular do domínio e das responsabilidades legais aplicáveis à atividade digital demonstrativa da Nívora-PT.',
    updatedAt: 'Identificação Legal (Dados Demo)',
    highlights: [
      { label: 'Titular Demo', value: 'Nívora-PT Comércio Digital, Lda.' },
      { label: 'NIPC Demo', value: '500 000 000' },
      { label: 'Sede Demo', value: 'Lisboa, Portugal' },
      { label: 'E-mail', value: 'suporte@nivora-pt.com' },
    ],
    sections: [
      {
        id: 'identificacao-titular',
        title: 'Identificação do titular do sítio web',
        paragraphs: [
          {
            bold: 'Dados societários de demonstração:',
            text: 'Em cumprimento do disposto no Decreto-Lei n.º 7/2004 (Lei do Comércio Eletrónico em Portugal), apresentam-se os dados identificativos da entidade responsável pela plataforma:',
          },
        ],
        bullets: [
          {
            bold: 'Denominação Social (Dados Demo):',
            text: 'Nívora-PT Comércio Digital, Lda. (Dados Demo) — [Denominação Social / NIPC Demo].',
          },
          {
            bold: 'NIPC (Número de Identificação de Pessoa Coletiva Demo):',
            text: '500 000 000 (valor ilustrativo de demonstração até à publicação dos dados fiscais definitivos do operador).',
          },
          {
            bold: 'Morada de contacto (Dados Demo):',
            text: 'Lisboa, Portugal.',
          },
          {
            bold: 'Correio eletrónico oficial:',
            text: 'suporte@nivora-pt.com.',
          },
        ],
      },
      {
        id: 'responsabilidade-ligacoes',
        title: 'Responsabilidade sobre conteúdos e ligações externas',
        paragraphs: [
          {
            bold: 'Atualização e exatidão:',
            text: 'A Nívora-PT procura assegurar que todas as informações técnicas, fotografias, preços e prazos de entrega publicados se encontram corretos e atualizados.',
          },
          {
            bold: 'Ligações externas:',
            text: 'As hiperligações para portais públicos ou externos (tais como o Livro de Reclamações Electrónico ou o Portal do Consumidor) têm caráter meramente informativo e remetem para plataformas oficiais geridas por terceiros.',
          },
        ],
      },
    ],
    relatedPaths: [
      '/termos-de-servico',
      '/condicoes-gerais-de-contratacao',
      '/politica-de-privacidade',
      '/livro-de-reclamacoes',
    ],
  },
  {
    slug: 'livro-de-reclamacoes',
    path: '/livro-de-reclamacoes',
    category: 'Informação Legal',
    title: 'Livro de Reclamações Electrónico',
    subtitle:
      'Acesso informativo e transparente à Plataforma do Livro de Reclamações Electrónico em Portugal, em cumprimento do Decreto-Lei n.º 74/2017.',
    updatedAt: 'Decreto-Lei n.º 74/2017 (Portugal)',
    externalAction: {
      label: 'Aceder ao Livro de Reclamações Electrónico',
      url: 'https://www.livroreclamacoes.pt/',
      description:
        'Será redirecionado para o portal oficial do Estado Português (www.livroreclamacoes.pt).',
    },
    highlights: [
      { label: 'Enquadramento', value: 'Decreto-Lei n.º 74/2017' },
      { label: 'Portal oficial', value: 'livroreclamacoes.pt' },
      { label: 'Prazo resposta', value: '15 dias úteis (legal)' },
      { label: 'Apoio rápido', value: '< 24 h úteis' },
    ],
    sections: [
      {
        id: 'enquadramento-legal',
        title: 'Direito de reclamação ao abrigo do Decreto-Lei n.º 74/2017',
        paragraphs: [
          {
            bold: 'Transparência e proteção do consumidor:',
            text: 'Nos termos do Decreto-Lei n.º 74/2017, de 21 de junho, os operadores económicos que disponibilizam bens ou serviços em linha em Portugal garantem o acesso visível e direto ao Livro de Reclamações Electrónico.',
          },
          {
            bold: 'Como funciona a plataforma oficial:',
            text: 'Ao submeter uma reclamação no portal oficial www.livroreclamacoes.pt, a mesma é encaminhada simultaneamente para o operador económico e para a entidade reguladora competente (como a ASAE no comércio a retalho), dispondo o operador de até 15 dias úteis para responder.',
          },
        ],
      },
      {
        id: 'dados-identificacao-reclamacao',
        title: 'Dados da entidade para preenchimento (Dados Demo)',
        paragraphs: [
          {
            bold: 'Identificação para referência:',
            text: 'Caso pretenda formalizar uma exposição na plataforma oficial, utilize os dados de identificação da entidade operadora (substituídos pelos dados definitivos em produção):',
          },
        ],
        bullets: [
          {
            bold: 'Operador Económico (Demo):',
            text: 'Nívora-PT Comércio Digital, Lda. (Dados Demo) — [Denominação Social / NIPC Demo].',
          },
          {
            bold: 'NIPC Demo:',
            text: '500 000 000 · Sede Demo: Lisboa, Portugal.',
          },
          {
            bold: 'E-mail de contacto:',
            text: 'suporte@nivora-pt.com.',
          },
        ],
      },
      {
        id: 'canal-resolucao-rapida',
        title: 'Canal prévio de resolução rápida (< 24 h úteis)',
        paragraphs: [
          {
            bold: 'Resolva mais depressa através do nosso Apoio ao Cliente:',
            text: 'Antes ou em complemento de qualquer exposição formal, convidamo-lo a contactar primeiro o nosso canal de Apoio ao Cliente em /apoio-ao-cliente ou pelo e-mail suporte@nivora-pt.com.',
          },
          {
            bold: 'Compromisso de solução imediata:',
            text: 'A nossa equipa dá prioridade absoluta a atrasos de transporte, trocas, devoluções ou pedidos de garantia de 3 anos, respondendo em menos de 24 horas úteis.',
          },
        ],
        callout: {
          title: 'Preferência pela resolução direta e rápida',
          body: 'Se o seu pedido disser respeito a uma troca, devolução nos 30 dias ou seguimento de encomenda, o formulário de Apoio ao Cliente resolve a situação em menos de 24 horas úteis.',
          tone: 'trust',
        },
      },
    ],
    relatedPaths: [
      '/apoio-ao-cliente',
      '/condicoes-gerais-de-contratacao',
      '/garantias',
      '/aviso-legal',
    ],
  },
];

export const INFO_PAGES_MAP: Record<string, InfoPageData> = Object.fromEntries(
  INFO_PAGES.map((page) => [page.path, page])
);

export function getInfoPageByPath(path: string): InfoPageData | undefined {
  return INFO_PAGES_MAP[path];
}
