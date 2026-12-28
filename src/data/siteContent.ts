/**
 * ARQUIVO CENTRAL DE CONTEÚDO E CONFIGURAÇÃO DO SITE
 *
 * Para personalizar o site facilmente:
 * 1. Altere `brandName` e `brandDescription` para o nome da sua marca.
 * 2. Preencha `contact.whatsappNumber` (somente números, com DDI+DDD, ex: "5512999999999").
 * 3. Preencha `contact.email` com seu e-mail profissional.
 * 4. Substitua `about.photoUrl` quando quiser adicionar seu retrato profissional.
 * 5. Quando publicar cada projeto demonstrativo, preencha `liveUrl` e troque
 *    `previewImageUrl` pela captura real do site e mude `isDemo` para `false`.
 */

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  segment: string;
  filterKey: 'cardapio-digital' | 'site-institucional';
  type: string;
  description: string;
  paletteLabel: string;
  palette: ColorSwatch[];
  /** Direção visual / imagem de pré-visualização. Troque pela captura real quando publicada. */
  previewImageUrl: string;
  previewImageAlt: string;
  /** Quando preenchido, habilita botão externo real para o site publicado. */
  liveUrl: string;
  /** Enquanto `true`, o projeto é identificado transparentemente como demonstrativo. */
  isDemo: boolean;
  /** Estrutura conceitual apresentada no modal de detalhes do projeto. */
  plannedSections: string[];
  conceptNotes: string;
  /** Estilo do enquadramento conceitual exibido no card */
  accentHex: string;
  surfaceHex: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  /** Nota adicional exibida no serviço em destaque */
  valueNote?: string;
  /** Exemplos de segmentos atendidos (exibidos em texto limpo) */
  segmentsLabel?: string;
  segments?: string[];
  featuresTitle: string;
  features: string[];
  iconName: 'utensils' | 'store' | 'layout';
  featured?: boolean;
  /** Imagem editorial opcional para os cards secundários */
  imageUrl?: string;
  imageAlt?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface DifferentiatorItem {
  id: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  /** Nome da marca exibido no cabeçalho e rodapé. Substitua quando definir sua identidade. */
  brandName: 'Estúdio Digital',
  brandDescription:
    'Desenvolvimento de sites modernos, funcionais e personalizados para pequenos e médios negócios.',
  serviceArea: 'Guaratinguetá, Lorena e região',
  remoteAvailability: 'Atendimento remoto disponível para todo o Brasil',

  /** Contatos reais — deixados vazios intencionalmente até você inserir seus dados. */
  contact: {
    /** Exemplo de formato: "5512999999999" (código do país + DDD + número, sem espaços ou símbolos) */
    whatsappNumber: '',
    /** Texto exibido enquanto o número de WhatsApp ainda não foi preenchido */
    whatsappPlaceholderLabel: 'Número em configuração',
    whatsappDefaultMessage:
      'Olá! Conheci seu portfólio e gostaria de conversar sobre o desenvolvimento de um site para o meu negócio.',
    /** Exemplo: "contato@seudominio.com.br" */
    email: '',
    /** Texto exibido enquanto o e-mail ainda não foi preenchido */
    emailPlaceholderLabel: 'E-mail em configuração',
  },

  navLinks: [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Contato', href: '#contato' },
  ],

  hero: {
    audienceNote: 'Atendimento a pequenos negócios e empresas',
    regionNote: 'Guaratinguetá, Lorena e região · Atendimento remoto',
    headline: 'Sua empresa merece uma presença digital à altura do seu negócio.',
    subheadline:
      'Desenvolvimento de sites modernos, funcionais e personalizados para destacar seu negócio, conectar você aos seus clientes e fortalecer sua presença na internet.',
    primaryCta: 'Conheça meus projetos',
    secondaryCta: 'Vamos conversar',
    imageUrl: '/src/assets/images/hero_devices_studio_1798473846362.jpg',
    imageAlt:
      'Notebook e smartphone sobre mesa de pedra travertino clara em luz natural, representando o desenvolvimento de sites responsivos para computadores e celulares.',
  },

  about: {
    kicker: 'Sobre',
    headline: 'Tecnologia, criatividade e soluções para o seu negócio.',
    paragraphs: [
      'Sou estudante de Engenharia de Produção e trabalho com desenvolvimento de sites utilizando ferramentas modernas e inteligência artificial.',
      'Meu objetivo é ajudar pequenos negócios a fortalecer sua presença digital, transformando ideias em experiências online funcionais, intuitivas e visualmente bem construídas.',
      'Cada projeto é desenvolvido considerando as necessidades, a identidade e os objetivos de cada negócio.',
    ],
    /** Substitua pela URL da sua fotografia pessoal quando desejar (ex.: "/src/assets/images/minha-foto.jpg") */
    photoUrl: '/src/assets/images/about_studio_workspace_1798473847050.jpg',
    photoAlt:
      'Caderno com esboços minimalistas de estrutura de layout e caneta grafite sobre superfície clara em luz natural.',
    /** Enquanto true, exibe a legenda discreta informando que o espaço aceita retrato pessoal */
    isWorkspacePlaceholder: true,
    caption: 'Espaço reservado para fotografia ou elemento gráfico pessoal.',
  },

  projectsSection: {
    kicker: 'Portfólio',
    headline: 'Projetos que ganham vida.',
    subtitle:
      'Conheça alguns projetos desenvolvidos para diferentes segmentos de negócios, com foco em design, funcionalidade e experiência do usuário.',
    demoNotice:
      'Os projetos abaixo são aplicações demonstrativas independentes. Cada link abre a demonstração em uma nova aba para você explorar com tranquilidade.',
  },

  projects: [
    {
      id: 'brasa-burger',
      slug: 'brasa-burger',
      title: 'Brasa Burger',
      segment: 'Hamburgueria',
      filterKey: 'cardapio-digital',
      type: 'Cardápio digital',
      description:
        'Cardápio digital desenvolvido para uma hamburgueria artesanal, com apresentação de produtos, categorias, personalização de pedidos, adicionais, carrinho de compras e finalização pelo WhatsApp.',
      paletteLabel: 'Cardápio digital',
      palette: [],
      previewImageUrl: '/src/assets/images/project_brasa_burger_1798482365128.jpg',
      previewImageAlt:
        'Prévia visual do projeto demonstrativo Brasa Burger: hambúrguer artesanal servido em prato escuro de cerâmica sobre mesa de madeira.',
      liveUrl: 'https://ai.studio/apps/9187daea-7411-4fa6-a243-85f71df2bf15',
      isDemo: true,
      plannedSections: [
        'Apresentação de produtos e categorias',
        'Personalização de pedidos e adicionais',
        'Carrinho de compras organizado',
        'Finalização do pedido pelo WhatsApp',
      ],
      conceptNotes:
        'Cardápio digital demonstrativo focado em facilitar a escolha dos lanches e tornar o envio do pedido direto e prático.',
      accentHex: '#8C4A27',
      surfaceHex: '#231F1D',
    },
    {
      id: 'acaie',
      slug: 'acaie',
      title: 'Açaíê',
      segment: 'Açaiteria',
      filterKey: 'cardapio-digital',
      type: 'Cardápio digital',
      description:
        'Cardápio digital desenvolvido para uma açaiteria, com opções de tamanhos, personalização de acompanhamentos, cremes, adicionais, carrinho de compras e pedidos pelo WhatsApp.',
      paletteLabel: 'Cardápio digital',
      palette: [],
      previewImageUrl: '/src/assets/images/project_acaie_1798482365329.jpg',
      previewImageAlt:
        'Prévia visual do projeto demonstrativo Açaíê: tigela de açaí artesanal com morangos, banana, granola e lascas de coco sobre pedra clara.',
      liveUrl: 'https://ai.studio/apps/853434cc-6a5d-44de-8c52-59016f4462ce',
      isDemo: true,
      plannedSections: [
        'Opções de tamanhos e cremes',
        'Personalização de acompanhamentos e adicionais',
        'Carrinho de compras interativo',
        'Finalização do pedido pelo WhatsApp',
      ],
      conceptNotes:
        'Cardápio digital demonstrativo pensado para tornar a montagem do açaí clara e intuitiva no celular.',
      accentHex: '#5B2A5A',
      surfaceHex: '#F3EFEA',
    },
    {
      id: 'dom-barbearia',
      slug: 'dom-barbearia',
      title: 'Dom Barbearia',
      segment: 'Barbearia',
      filterKey: 'site-institucional',
      type: 'Site institucional',
      description:
        'Site institucional desenvolvido para uma barbearia, com apresentação do estabelecimento, serviços, profissionais, galeria de fotos, informações de contato e solicitação de agendamento pelo WhatsApp.',
      paletteLabel: 'Site institucional',
      palette: [],
      previewImageUrl: '/src/assets/images/project_dom_barbearia_1798482366984.jpg',
      previewImageAlt:
        'Prévia visual do projeto demonstrativo Dom Barbearia: interior contemporâneo de barbearia com cadeira de couro escura, espelho amplo e luz natural.',
      liveUrl: 'https://ai.studio/apps/d8729c33-1d81-40dd-af4c-69ba7012cf84',
      isDemo: true,
      plannedSections: [
        'Apresentação do estabelecimento e equipe',
        'Catálogo de serviços',
        'Galeria de fotos do espaço',
        'Contato e solicitação de agendamento pelo WhatsApp',
      ],
      conceptNotes:
        'Site institucional demonstrativo desenvolvido para apresentar o espaço e facilitar agendamentos pelo WhatsApp.',
      accentHex: '#3A322C',
      surfaceHex: '#EFECE7',
    },
  ] satisfies PortfolioProject[],

  servicesSection: {
    kicker: 'Serviços',
    headline: 'Soluções digitais pensadas para o seu negócio.',
    subtitle:
      'Desenvolvimento de sites sob medida para pequenos negócios e prestadores de serviços, com foco especial em cardápios digitais práticos para o setor alimentício.',
  },

  services: [
    {
      number: '01',
      id: 'cardapios-digitais',
      title: 'Cardápios digitais',
      description:
        'Desenvolvimento de cardápios digitais personalizados para lanchonetes, hamburguerias, pizzarias, açaiterias, pastelarias, cafeterias, restaurantes e outros estabelecimentos alimentícios.',
      valueNote:
        'Facilita a consulta dos produtos no celular e torna o processo de pedidos muito mais prático e organizado para os seus clientes.',
      featuresTitle: 'O que pode incluir',
      features: [
        'Cardápio online organizado por categorias',
        'Produtos com fotos, descrições e preços',
        'Combos, adicionais e opções de personalização',
        'Carrinho para organizar os pedidos',
        'Finalização do pedido diretamente pelo WhatsApp',
        'Layout adaptado para celulares',
        'Identidade visual personalizada para cada estabelecimento',
      ],
      iconName: 'utensils',
      featured: true,
    },
    {
      number: '02',
      id: 'sites-negocios-servicos',
      title: 'Sites para negócios e prestadores de serviços',
      description:
        'Desenvolvimento de sites para negócios que desejam apresentar melhor seus serviços, facilitar o contato e fortalecer sua presença digital.',
      segmentsLabel: 'Atende diferentes segmentos',
      segments: [
        'Barbearias',
        'Salões de beleza',
        'Clínicas de estética',
        'Manicures e profissionais autônomos',
        'Outros pequenos negócios locais',
      ],
      featuresTitle: 'Possibilidades',
      features: [
        'Apresentação do estabelecimento',
        'Descrição de serviços e preços',
        'Galeria de fotos',
        'Apresentação da equipe',
        'Localização e informações de contato',
        'Agendamento ou contato pelo WhatsApp',
      ],
      iconName: 'store',
      imageUrl: '/src/assets/images/service_local_business_web_1798474709947.jpg',
      imageAlt:
        'Smartphone exibindo layout minimalista em balcão de pedra clara de um estúdio de beleza e bem-estar.',
    },
    {
      number: '03',
      id: 'landing-pages-institucionais',
      title: 'Landing pages e sites institucionais',
      description:
        'Desenvolvimento de páginas e sites personalizados para empresas que desejam divulgar seus negócios, apresentar serviços ou atrair novos clientes.',
      featuresTitle: 'Ideal para',
      features: [
        'Landing pages para divulgação de produtos, serviços ou campanhas',
        'Sites institucionais para apresentação de empresas',
        'Páginas com informações relevantes sobre o negócio',
        'Botões estratégicos para contato e solicitação de orçamentos',
      ],
      iconName: 'layout',
      imageUrl: '/src/assets/images/service_landing_institutional_web_1798474708791.jpg',
      imageAlt:
        'Notebook aberto sobre mesa clara apresentando estrutura limpa e organizada de um site institucional.',
    },
  ] satisfies ServiceItem[],

  processSection: {
    kicker: 'Processo',
    headline: 'Do planejamento à publicação.',
    subtitle:
      'Um processo simples e organizado para transformar sua ideia em um site.',
  },

  processSteps: [
    {
      number: '01',
      title: 'Conversa inicial',
      description: 'Entendemos as necessidades e os objetivos do negócio.',
    },
    {
      number: '02',
      title: 'Planejamento',
      description: 'Definimos a estrutura, as funcionalidades e a identidade visual.',
    },
    {
      number: '03',
      title: 'Desenvolvimento',
      description: 'Construímos o site de acordo com a proposta aprovada.',
    },
    {
      number: '04',
      title: 'Revisão',
      description: 'Avaliamos o resultado e realizamos os ajustes previstos.',
    },
    {
      number: '05',
      title: 'Publicação',
      description: 'Colocamos o site no ar e realizamos a entrega.',
    },
  ] satisfies ProcessStep[],

  differentiatorsSection: {
    kicker: 'Diferenciais',
    headline: 'Um site pensado para o seu negócio.',
  },

  differentiators: [
    {
      id: 'design-personalizado',
      title: 'Design personalizado',
      description: 'Cada projeto possui uma identidade visual própria.',
    },
    {
      id: 'experiencia-mobile',
      title: 'Experiência mobile',
      description: 'Sites adaptados para celulares, tablets e computadores.',
    },
    {
      id: 'navegacao-intuitiva',
      title: 'Navegação intuitiva',
      description: 'Informações organizadas para facilitar a experiência do visitante.',
    },
    {
      id: 'desenvolvimento-agil',
      title: 'Desenvolvimento ágil',
      description: 'Utilização de ferramentas modernas para otimizar o processo de criação.',
    },
    {
      id: 'atendimento-proximo',
      title: 'Atendimento próximo',
      description: 'Comunicação direta durante o desenvolvimento do projeto.',
    },
  ] satisfies DifferentiatorItem[],

  contactSection: {
    kicker: 'Contato',
    headline: 'Vamos tirar seu projeto do papel?',
    text: 'Está pensando em criar um site para seu negócio ou melhorar sua presença digital? Entre em contato e vamos conversar sobre seu projeto.',
    whatsappCta: 'Conversar pelo WhatsApp',
  },
} as const;

/** Monta a URL do WhatsApp somente quando há um número real configurado. */
export function buildWhatsAppUrl(customMessage?: string): string | null {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const text = customMessage ?? SITE_CONFIG.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
