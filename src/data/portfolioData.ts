export interface ProjectItem {
  id: string;
  title: string;
  category:
    | 'Gastronomia'
    | 'Construção & Imóveis'
    | 'Automotivo & Mobilidade'
    | 'Serviços & Varejo'
    | 'Praia & Esporte';
  segmentLabel: string;
  scope: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  videoUrl?: string;
  liveUrl?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: string;
  glowImage?: boolean;
  imageAlt: string;
  channels: string[];
  highlights: string[];
}

export interface JourneyStep {
  step: string;
  channel: string;
  title: string;
  description: string;
}

export interface EcosystemJourney {
  id: 'google' | 'instagram';
  label: string;
  videoUrl: string;
  summary: string;
  steps: JourneyStep[];
}

export interface GoogleCommentCard {
  id: string;
  businessName: string;
  locationOrSegment: string;
  highlightTitle: string;
  commentText: string;
  channelsTag: string;
}

export interface ActivityNotification {
  id: string;
  type: 'google' | 'quote';
  title: string;
  subtitle: string;
  timeAgo: string;
}

export const BRAND_LOGO_URL =
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797096623/Duck-ai-image-2026-12-12-17-29.jpg';
export const HERO_VIDEO_URL =
  'https://res.cloudinary.com/ht6dpijm/video/upload/v1797096629/Animate_logo_with_metallic_texture_e80a0a96.mp4';
export const NEXT_LEVEL_VIDEO_URL =
  'https://res.cloudinary.com/oqklfye9/video/upload/v1797194619/anime_isso_e_nao_mude_c58cfa75.mp4';
export const STRATEGIST_PORTRAIT_URL =
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797097180/WhatsApp_Image_2026-08-26_at_9.24.17_PM.jpg';
export const MANIFESTO_IMAGES = [
  {
    src: 'https://res.cloudinary.com/ht6dpijm/image/upload/v1797097049/WhatsApp_Image_2026-12-12_at_2.36.17_PM.jpg',
    alt: 'Presença digital estratégica para empresas no Google e ambiente online',
  },
  {
    src: 'https://res.cloudinary.com/ht6dpijm/image/upload/v1797097049/WhatsApp_Image_2026-12-12_at_2.36.16_PM.jpg',
    alt: 'Posicionamento comercial e autoridade digital para conquistar clientes',
  },
  {
    src: 'https://res.cloudinary.com/oqklfye9/image/upload/v1797109125/WhatsApp_Image_2026-12-12_at_5.56.19_PM.jpg',
    alt: 'Transformação digital e visibilidade para negócios locais',
  },
  {
    src: 'https://res.cloudinary.com/oqklfye9/image/upload/v1797109125/WhatsApp_Image_2026-12-12_at_5.56.20_PM.jpg',
    alt: 'Estratégia digital conectando marca, site e atendimento',
  },
  {
    src: 'https://res.cloudinary.com/oqklfye9/image/upload/v1797109125/WhatsApp_Image_2026-12-12_at_5.56.24_PM.jpg',
    alt: 'Estrutura profissional para empresas serem encontradas e escolhidas',
  },
];

export const PORTRAIT_IMAGE = STRATEGIST_PORTRAIT_URL;
export const WHATSAPP_NUMBER = '5541998009320';
export const CONTACT_EMAIL = 'samuel.px.fragoso@gmail.com';
export const CONTACT_PHONE_DISPLAY = '(41) 9 9800-9320';
export const CONTACT_LOCATION = 'Maceió / Alagoas · Atendimento Brasil e Exterior';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_DEFAULT_WHATSAPP_MESSAGE =
  'Olá Samuel Shepard! Visitei seu portfólio e gostaria de solicitar uma proposta personalizada para fortalecer a presença digital da minha empresa.';

export const AI_SITES_VIDEO_URL =
  'https://res.cloudinary.com/ojr5viii/video/upload/v1798606036/Adicionar_dinheiro_na_imagem_9307b929.mp4';

export const AI_SITES_MODAL_IMAGE_URL =
  '/src/assets/images/ai_sites_money_machine_1798606732316.jpg';

export const AI_SITES_SOCIAL_PROOF_IMAGES = [
  {
    id: 'ai-proof-1',
    src: 'https://res.cloudinary.com/ojr5viii/image/upload/v1798606061/WhatsApp_Image_2026-12-30_at_01.33.46.jpg',
    alt: 'Comprovante de resultado e feedback de aluno criando sites com IA',
  },
  {
    id: 'ai-proof-2',
    src: 'https://res.cloudinary.com/ojr5viii/image/upload/v1798606061/WhatsApp_Image_2026-12-30_at_01.36.05.jpg',
    alt: 'Prova social real sobre venda de sites profissionais feitos com IA',
  },
  {
    id: 'ai-proof-3',
    src: 'https://res.cloudinary.com/ojr5viii/image/upload/v1798606061/WhatsApp_Image_2026-12-30_at_01.34.09.jpg',
    alt: 'Depoimento sobre renda gerada com páginas e sites criados com inteligência artificial',
  },
  {
    id: 'ai-proof-4',
    src: 'https://res.cloudinary.com/ojr5viii/image/upload/v1798606061/WhatsApp_Image_2026-12-30_at_01.37.39.jpg',
    alt: 'Resultado compartilhado no WhatsApp de venda de site com IA',
  },
  {
    id: 'ai-proof-5',
    src: 'https://res.cloudinary.com/ojr5viii/image/upload/v1798606061/WhatsApp_Image_2026-12-30_at_01.35.13.jpg',
    alt: 'Feedback real sobre o método prático de criação e venda de sites com IA',
  },
  {
    id: 'ai-proof-6',
    src: 'https://res.cloudinary.com/ojr5viii/image/upload/v1798606060/WhatsApp_Image_2026-12-30_at_01.37.39_2.jpg',
    alt: 'Mensagem de aluno celebrando faturamento com AI Sites',
  },
  {
    id: 'ai-proof-7',
    src: 'https://res.cloudinary.com/ojr5viii/image/upload/v1798606060/WhatsApp_Image_2026-12-30_at_01.37.39_1.jpg',
    alt: 'Registro de resultado real criando sites profissionais pelo celular ou notebook',
  },
];

export const AI_SITES_BENEFITS = [
  {
    id: 'zero-codigo',
    number: '01',
    title: 'Zero Código, 100% Visual',
    description:
      'Use ferramentas modernas de inteligência artificial direto do celular ou notebook para montar sites completos sem escrever uma linha de programação.',
  },
  {
    id: 'design-que-vende',
    number: '02',
    title: 'Design Que Vende',
    description:
      'Estruture páginas rápidas, elegantes e preparadas para conversão, entregando aparência de grande agência para empresas locais e digitais.',
  },
  {
    id: 'fechar-clientes',
    number: '03',
    title: 'Como Fechar Clientes',
    description:
      'Aprenda o caminho prático para encontrar negócios que precisam de site, apresentar o projeto pronto e fechar suas vendas pelo WhatsApp.',
  },
];

export const AI_SITES_SCHEDULE = [
  {
    id: 'dias-1-2',
    days: 'Dias 1–2',
    title: 'Setup & Mentalidade',
    description:
      'Configure o ambiente gratuito no celular ou notebook, escolha as ferramentas certas de IA e entenda exatamente por que empresas locais pagam bem por um site profissional.',
  },
  {
    id: 'dias-3-4',
    days: 'Dias 3–4',
    title: 'Criação na Prática',
    description:
      'Construa seu primeiro site moderno, responsivo e focado em vendas em tempo recorde usando comandos simples e revisão visual guiada.',
  },
  {
    id: 'dias-5-6',
    days: 'Dias 5–6',
    title: 'Publicação & Vitrine',
    description:
      'Publique o projeto na internet com link profissional, organize sua vitrine de apresentação e deixe tudo pronto para impressionar clientes reais.',
  },
  {
    id: 'dia-7',
    days: 'Dia 7',
    title: 'A Máquina de Vendas',
    description:
      'Aplique o script objetivo de abordagem, precifique seu serviço com segurança e dê o primeiro passo para fechar sua primeira venda de site.',
  },
];

export const SERVICES_ECOSYSTEM = [
  {
    id: 'google-meu-negocio',
    title: 'Google Meu Negócio',
    videoUrl:
      'https://res.cloudinary.com/ht6dpijm/video/upload/v1797098812/coloque_movimento_profissional_d010a7fd.mp4',
    description:
      'Seja encontrado no Google Maps e aumente sua visibilidade para clientes da sua região.',
    details: [
      'Criação e otimização completa do perfil',
      'Posicionamento estratégico nas pesquisas locais',
      'Gestão profissional de informações, serviços e fotos',
      'Mais visibilidade e destaque no Google Maps',
    ],
  },
  {
    id: 'instagram',
    title: 'Instagram',
    videoUrl:
      'https://res.cloudinary.com/ht6dpijm/video/upload/v1797099818/Criar_movimento_link_bio_eficiente_9ad884aa.mp4',
    description: 'Conquiste e engaje seu público com conteúdo estratégico.',
    details: [
      'Criação de artes e conteúdos profissionais',
      'Estratégia clara de posicionamento da marca',
      'Conteúdo orientado para atrair clientes compradores',
      'Direcionamento contínuo para site e WhatsApp',
    ],
  },
  {
    id: 'site-pagina-de-vendas',
    title: 'Site / Página de Vendas',
    videoUrl:
      'https://res.cloudinary.com/ht6dpijm/video/upload/v1797099669/Site_vende_anima%C3%A7%C3%B5es_profissionais_e388773b.mp4',
    description:
      'Apresente sua empresa profissionalmente e transforme visitantes em clientes.',
    details: [
      'Sites responsivos e rápidos para celular e computador',
      'Páginas estratégicas preparadas para conversão',
      'Catálogos de produtos e cardápios digitais interativos',
      'Integração direta com WhatsApp e estrutura para tráfego pago',
    ],
  },
  {
    id: 'sistema-de-avaliacoes',
    title: 'Sistema de Avaliações',
    videoUrl:
      'https://res.cloudinary.com/ht6dpijm/video/upload/v1797099337/Avalia%C3%A7%C3%A3o_digital_atinge_mais_pe__eb0effd5.mp4',
    description:
      'Construa prova social, fortaleça sua reputação e atraia mais clientes.',
    details: [
      'Estratégias práticas para conquistar avaliações reais',
      'Gestão de reputação e prova social no Google',
      'Integração das avaliações diretamente na página de vendas',
      'Mais confiança para quem está decidindo contratar',
    ],
  },
];

export const ECOSYSTEM_JOURNEYS: EcosystemJourney[] = [
  {
    id: 'google',
    label: 'Jornada 01 · Busca no Google',
    videoUrl:
      'https://res.cloudinary.com/ht6dpijm/video/upload/v1797101918/Anime_essa_imagem_dfa498a9.mp4',
    summary:
      'O cliente pesquisa pelo serviço na sua cidade, confere as avaliações, valida no site e entra em contato no WhatsApp.',
    steps: [
      {
        step: '01',
        channel: 'Google Meu Negócio',
        title: 'Ser encontrado',
        description:
          'Sua empresa aparece nas pesquisas locais e no Google Maps com perfil completo e atualizado.',
      },
      {
        step: '02',
        channel: 'Sistema de Avaliações',
        title: 'Transmitir confiança',
        description:
          'Avaliações reais fortalecem a reputação e mostram por que sua empresa merece ser escolhida.',
      },
      {
        step: '03',
        channel: 'Site / Página de Vendas',
        title: 'Apresentar valor',
        description:
          'O visitante conhece seus produtos, serviços e diferenciais em um ambiente comercial 24h.',
      },
      {
        step: '04',
        channel: 'WhatsApp',
        title: 'Converter em cliente',
        description:
          'Botões estratégicos conduzem o interessado direto para solicitar orçamento ou fazer um pedido.',
      },
    ],
  },
  {
    id: 'instagram',
    label: 'Jornada 02 · Descoberta no Instagram',
    videoUrl:
      'https://res.cloudinary.com/ht6dpijm/video/upload/v1797102070/Anime_image_without_changing_inf__bf5593fe.mp4',
    summary:
      'O público conhece sua marca pelo conteúdo, acessa o site para ver os detalhes e chama direto no WhatsApp.',
    steps: [
      {
        step: '01',
        channel: 'Instagram Estratégico',
        title: 'Atrair e conectar',
        description:
          'Conteúdos visuais fortalecem a identidade da marca e despertam interesse pelo que você oferece.',
      },
      {
        step: '02',
        channel: 'Site / Página de Vendas',
        title: 'Aprofundar interesse',
        description:
          'O seguidor clica no link e encontra sua oferta organizada com clareza e profissionalismo.',
      },
      {
        step: '03',
        channel: 'Provas & Google',
        title: 'Validar a escolha',
        description:
          'Avaliações integradas e consistência no Google confirmam a credibilidade da sua empresa.',
      },
      {
        step: '04',
        channel: 'WhatsApp',
        title: 'Fechar negócio',
        description:
          'O relacionamento construído nas redes se transforma em atendimento e faturamento real.',
      },
    ],
  },
];

export const AUTHORITY_STATS = [
  {
    id: 'clients',
    numericTarget: 100,
    prefix: '+',
    suffix: '',
    displayFallback: '+100',
    label: 'Clientes atendidos',
    sublabel: 'Empresas posicionadas com estrutura digital estratégica',
  },
  {
    id: 'pillars',
    numericTarget: 4,
    prefix: '',
    suffix: ' Pilares',
    displayFallback: '4 Pilares',
    label: 'Ecossistema integrado',
    sublabel: 'Google, Site, Instagram e Sistema de Avaliações unidos',
  },
  {
    id: 'results',
    numericTarget: null,
    prefix: '',
    suffix: '',
    displayFallback: 'Comprovados',
    label: 'Resultados orientados a vendas',
    sublabel: 'Presença pensada para gerar contatos e pedidos reais',
  },
  {
    id: 'partnerships',
    numericTarget: null,
    prefix: '',
    suffix: '',
    displayFallback: 'Longo Prazo',
    label: 'Parcerias consistentes',
    sublabel: 'Acompanhamento próximo e evolução contínua da marca',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'acai-da-vila',
    title: 'Açaí da Vila',
    category: 'Gastronomia',
    segmentLabel: 'Açaíteria · Cardápio & Minigame',
    scope: 'Cardápio Digital · Minigame Interativo · Pedidos',
    shortDescription:
      'Cardápio digital completo integrado a um minigame exclusivo para engajar clientes e acelerar pedidos.',
    fullDescription:
      'Estrutura inovadora unindo um cardápio digital de alta conversão com experiência gamificada em minigame próprio, fortalecendo a lembrança da marca e estimulando pedidos recorrentes.',
    image: '/src/assets/images/project_vittamix_1797094047939.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797105084/Tucano_falando_sobre_acompanhame__20260922130218.mp4',
    liveUrl: 'https://acaidavila.vercel.app/',
    secondaryLiveUrl: 'https://acaidavilagame.vercel.app/',
    secondaryLiveLabel: 'Jogar Minigame',
    imageAlt: 'Projeto Açaí da Vila com cardápio digital e minigame interativo',
    channels: ['Cardápio Digital', 'Minigame Próprio', 'WhatsApp'],
    highlights: [
      'Cardápio interativo otimizado para pedidos rápidos pelo celular',
      'Minigame exclusivo que gera engajamento e retenção de clientes',
      'Comunicação divertida e memorável com mascote animado',
    ],
  },
  {
    id: 'divina-gula-frances',
    title: 'Divina Gula · Praia do Francês',
    category: 'Gastronomia',
    segmentLabel: 'Restaurante · Praia do Francês',
    scope: 'Site Oficial · Cardápio · Avaliações Google',
    shortDescription:
      'Presença digital sofisticada para o restaurante Divina Gula na Praia do Francês, unindo apresentação e prova social.',
    fullDescription:
      'Projeto desenvolvido para destacar os pratos, o ambiente e a reputação do Divina Gula na Praia do Francês, facilitando reservas, descoberta local no Google e pedidos diretos.',
    image: '/src/assets/images/project_divina_gula_1797092488546.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797104963/Gold_shimmer_website_hero_animation_20261023183344.mp4',
    liveUrl: 'https://divinagulafrances.vercel.app/',
    imageAlt: 'Site oficial Divina Gula Praia do Francês',
    channels: ['Site & Cardápio', 'Google Maps', 'WhatsApp'],
    highlights: [
      'Visual elegante com destaque dourado à altura da gastronomia da casa',
      'Integração estratégica para turistas e moradores na Praia do Francês',
      'Conexão direta com atendimento e reservas',
    ],
  },
  {
    id: 'tempero-de-fazenda',
    title: 'Tempero de Fazenda',
    category: 'Gastronomia',
    segmentLabel: 'Restaurante de Comida Mineira',
    scope: 'Site Comercial · Cardápio · Posicionamento',
    shortDescription:
      'Experiência digital acolhedora para restaurante de comida mineira com foco em pedidos e visibilidade regional.',
    fullDescription:
      'Estrutura criada para transmitir o sabor autêntico da cozinha mineira no ambiente online, apresentando pratos tradicionais com clareza e botão direto para contato e encomendas.',
    image: '/src/assets/images/project_mr_brasa_1797092488171.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797105050/Logo_animation_for_restaurant_20261014210746.mp4',
    liveUrl: 'https://temperodefazendaf6.vercel.app/',
    imageAlt: 'Projeto restaurante Tempero de Fazenda comida mineira',
    channels: ['Site Oficial', 'Google Empresa', 'WhatsApp'],
    highlights: [
      'Identidade visual ligada à tradição da culinária mineira',
      'Apresentação clara para atrair famílias e almoços corporativos',
      'Direcionamento imediato para pedidos e localização',
    ],
  },
  {
    id: 'sushi-paulista',
    title: 'Sushi Paulista',
    category: 'Gastronomia',
    segmentLabel: 'Restaurante Japonês',
    scope: 'Site & Cardápio · Pedidos Diretos',
    shortDescription:
      'Site comercial moderno para culinária japonesa com foco em pedidos ágeis e apresentação premium.',
    fullDescription:
      'Vitrine digital desenhada para valorizar combinados, peças frescas e a experiência do Sushi Paulista, convertendo visitantes em pedidos rápidos via WhatsApp.',
    image: '/src/assets/images/project_mr_brasa_1797092488171.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797105156/grok-video-2507bf03-7945-4d47-b3ea-e8736a23cc6c.mp4',
    liveUrl: 'https://sushipaulista.vercel.app/',
    imageAlt: 'Projeto Sushi Paulista site e cardápio digital',
    channels: ['Site Oficial', 'Cardápio Digital', 'WhatsApp'],
    highlights: [
      'Layout escuro elegante destacando a qualidade visual dos pratos',
      'Navegação rápida por categorias de sushi e combinados',
      'Botões de pedido direto sem intermediários',
    ],
  },
  {
    id: 'acai-da-hora',
    title: 'Açaí da Hora',
    category: 'Gastronomia',
    segmentLabel: 'Açaíteria · Cardápio Digital',
    scope: 'Cardápio Digital · Delivery Rápido',
    shortDescription:
      'Cardápio digital dinâmico criado para agilizar montagens de açaí e envio imediato de pedidos.',
    fullDescription:
      'Solução prática e envolvente para o Açaí da Hora, permitindo que o cliente escolha tamanhos, cremes e acompanhamentos pelo celular em poucos toques.',
    image: '/src/assets/images/project_vittamix_1797094047939.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797106258/untitled_Grok_Imagine_Video_2026-06-06_17-41-13.mp4',
    liveUrl: 'https://cardapioacaidahora.vercel.app/',
    imageAlt: 'Cardápio digital Açaí da Hora',
    channels: ['Cardápio Digital', 'WhatsApp', 'Instagram'],
    highlights: [
      'Montagem intuitiva de copos e acompanhamentos no celular',
      'Redução no tempo de atendimento no WhatsApp',
      'Link perfeito para bio do Instagram e tráfego local',
    ],
  },
  {
    id: 'casa-do-churros',
    title: 'Casa do Churros',
    category: 'Gastronomia',
    segmentLabel: 'Casa de Churros',
    scope: 'Site Comercial · Cardápio Digital · Pedidos',
    shortDescription:
      'Vitrine digital apetitosa e cardápio interativo desenvolvido para impulsionar pedidos da Casa do Churros.',
    fullDescription:
      'Projeto comercial criado para destacar os sabores e combos da Casa do Churros com navegação rápida no celular e encaminhamento direto dos pedidos para atendimento.',
    image: '/src/assets/images/project_divina_gula_1797092488546.jpg',
    videoUrl:
      'https://res.cloudinary.com/ojr5viii/video/upload/v1796777638/Anime_style_image_modification_3338977a.mp4',
    liveUrl: 'https://casadochurros-ab.vercel.app/',
    imageAlt: 'Projeto digital Casa do Churros com vitrine interativa',
    channels: ['Cardápio Digital', 'Experiência Mobile', 'WhatsApp'],
    highlights: [
      'Apresentação visual irresistível focada em consumo imediato',
      'Seleção intuitiva de sabores e adicionais pelo celular',
      'Integração direta para agilizar pedidos e entregas',
    ],
  },
  {
    id: 'miami-rental-car',
    title: 'Miami Rental Car',
    category: 'Automotivo & Mobilidade',
    segmentLabel: 'Locadora de Carros · Miami (EUA)',
    scope: 'Site Internacional · Frota de Luxo · Reservas',
    shortDescription:
      'Site internacional de alto padrão para locadora de carros esportivos e executivos em Miami.',
    fullDescription:
      'Plataforma desenvolvida para o mercado norte-americano, apresentando a frota de veículos de luxo e esportivos em Miami com foco em reservas rápidas e atendimento bilíngue.',
    image: '/src/assets/images/project_marques_estetica_1797094049700.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797104904/Luxury_sports_cars_parked_c7fb3b78.mp4',
    liveUrl: 'https://miamirental-cyue.vercel.app/',
    imageAlt: 'Site Miami Rental Car locadora de veículos em Miami',
    channels: ['Site Internacional', 'Vitrine de Frota', 'WhatsApp'],
    highlights: [
      'Estética automotiva de luxo voltada ao público de Miami',
      'Exibição clara dos modelos disponíveis para locação',
      'Fluxo direto de solicitação de reserva e atendimento',
    ],
  },
  {
    id: 'marques-estetica-automotiva',
    title: 'Marques Estética Automotiva',
    category: 'Automotivo & Mobilidade',
    segmentLabel: 'Estética Automotiva',
    scope: 'Site de Conversão · Google Empresa · Avaliações',
    shortDescription:
      'Estrutura premium para estética automotiva com foco em autoridade visual e agendamento de serviços.',
    fullDescription:
      'Posicionamento digital criado para transmitir o alto padrão técnico da Marques Estética Automotiva, destacando serviços de proteção e detalhamento para atrair clientes exigentes.',
    image: '/src/assets/images/project_marques_estetica_1797094049700.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797104873/Sports_car_in_detailing_shop_eb9645f2.mp4',
    liveUrl: 'https://marquesauto-q2v5.vercel.app/',
    imageAlt: 'Site da Marques Estética Automotiva',
    channels: ['Página de Vendas', 'Google Meu Negócio', 'WhatsApp'],
    highlights: [
      'Estética sofisticada alinhada ao cuidado com veículos de alto padrão',
      'Explicação clara dos serviços para elevar percepção de valor',
      'Direcionamento ágil para avaliação e agendamento no WhatsApp',
    ],
  },
  {
    id: 'ricardo-brol-imoveis',
    title: 'Ricardo Brol Imóveis',
    category: 'Construção & Imóveis',
    segmentLabel: 'Corretor de Imóveis · Praia do Francês (AL)',
    scope: 'Site Imobiliário · Portfólio Regional · WhatsApp',
    shortDescription:
      'Site estratégico para corretor de imóveis na Praia do Francês e litoral de Alagoas, focado em oportunidades.',
    fullDescription:
      'Plataforma imobiliária pensada para apresentar imóveis selecionados na Praia do Francês e região com credibilidade pessoal, destacando o consultor e facilitando agendamentos de visita.',
    image:
      'https://res.cloudinary.com/oqklfye9/image/upload/v1797105249/WhatsApp_Image_2026-08-25_at_7.21.28_PM.jpg',
    liveUrl: 'https://ricardobrolimoveis.vercel.app/',
    glowImage: true,
    imageAlt: 'Ricardo Brol Imóveis — Corretor de imóveis em Alagoas na Praia do Francês',
    channels: ['Site Imobiliário', 'Google Empresa', 'WhatsApp'],
    highlights: [
      'Posicionamento de autoridade pessoal no mercado imobiliário alagoano',
      'Vitrine organizada de imóveis na Praia do Francês e litoral',
      'Contato imediato com o corretor para visitas e negociações',
    ],
  },
  {
    id: 'construtora-consultoria',
    title: 'Construtora & Consultoria',
    category: 'Construção & Imóveis',
    segmentLabel: 'Construtora',
    scope: 'Site Institucional · Apresentação de Projetos · Leads',
    shortDescription:
      'Site estratégico para construtora e consultoria imobiliária com foco em credibilidade e captação de clientes.',
    fullDescription:
      'Plataforma digital desenvolvida para apresentar empreendimentos e serviços de engenharia com autoridade visual, facilitando a solicitação de atendimento consultivo pelo WhatsApp.',
    image: '/src/assets/images/hero_agency_showcase_1797092489735.jpg',
    videoUrl:
      'https://res.cloudinary.com/ojr5viii/video/upload/v1796204130/coloque_movimento_4be00a51.mp4',
    liveUrl: 'https://samuelfragosoconsultor.vercel.app/',
    imageAlt: 'Apresentação digital para Construtora e Consultoria Imobiliária',
    channels: ['Site Institucional', 'Captação de Leads', 'WhatsApp'],
    highlights: [
      'Visual corporativo de alto padrão voltado ao mercado imobiliário',
      'Apresentação clara de diferenciais construtivos e portfólio',
      'Estrutura preparada para tráfego pago e atendimento comercial',
    ],
  },
  {
    id: 'lavanderia-mar-de-cheiro',
    title: 'Lavanderia Mar de Cheiro',
    category: 'Serviços & Varejo',
    segmentLabel: 'Lavanderia',
    scope: 'Site Comercial · Google Maps · Coleta via WhatsApp',
    shortDescription:
      'Presença digital completa para lavanderia com agendamento prático de coleta e entrega pelo WhatsApp.',
    fullDescription:
      'Estrutura criada para posicionar a Lavanderia Mar de Cheiro nas pesquisas locais, explicar os serviços de lavagem e higienização e simplificar o pedido de coleta em domicílio.',
    image: '/src/assets/images/hero_agency_showcase_1797092489735.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797105413/grok-video-6519da2c-cc0c-4315-89f6-1093d69f7cb9_1.mp4',
    liveUrl: 'https://mardecheiro-green.vercel.app/',
    imageAlt: 'Projeto digital Lavanderia Mar de Cheiro',
    channels: ['Site Comercial', 'Google Meu Negócio', 'WhatsApp'],
    highlights: [
      'Comunicação limpa transmitindo cuidado e higiene com as peças',
      'Botão estratégico para solicitar coleta e orçamento em segundos',
      'Visibilidade local fortalecida no Google Maps',
    ],
  },
  {
    id: 'nova-city-mcz',
    title: 'Nova City MCZ',
    category: 'Serviços & Varejo',
    segmentLabel: 'Assistência Técnica · Maceió',
    scope: 'Site de Conversão · Diagnóstico · WhatsApp',
    shortDescription:
      'Site comercial de alta conversão para assistência técnica especializada em Maceió com atendimento rápido.',
    fullDescription:
      'Página estruturada para captar clientes com urgência de reparo em Maceió, destacando especialidades técnicas, garantias e botão imediato de orçamento pelo WhatsApp.',
    image: '/src/assets/images/hero_agency_showcase_1797092489735.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797105203/grok-video-f2c104ff-a6ce-44c7-8436-f14b3cb76fce.mp4',
    liveUrl: 'https://novacity-rouge.vercel.app/',
    imageAlt: 'Site da assistência técnica Nova City MCZ',
    channels: ['Página de Vendas', 'Google Pesquisa', 'WhatsApp'],
    highlights: [
      'Estrutura focada em velocidade de contato e solicitação de orçamento',
      'Exposição clara de serviços e diferenciais técnicos',
      'Otimizada para buscas locais em Maceió',
    ],
  },
  {
    id: 'playful-pets',
    title: 'Playful Pets',
    category: 'Serviços & Varejo',
    segmentLabel: 'Pet Shop',
    scope: 'Site Oficial · Google Empresa · Instagram',
    shortDescription:
      'Projeto completo de presença digital acolhedora, experiência interativa e posicionamento local para pet shop.',
    fullDescription:
      'Estruturação digital focada em transmitir confiança e cuidado aos tutores, integrando pesquisas no Google Maps, apresentação de serviços e atendimento ágil no WhatsApp.',
    image: '/src/assets/images/project_playful_pets_1797092488982.jpg',
    videoUrl:
      'https://res.cloudinary.com/ojr5viii/video/upload/v1795825641/Pets_interacting_and_logo_shining_38a4c88d.mp4',
    liveUrl: 'https://playfulpetsbrasil-silk.vercel.app/',
    imageAlt: 'Projeto Playful Pets exibido em vídeo e notebook',
    channels: ['Site Oficial', 'Google Empresa', 'Instagram'],
    highlights: [
      'Comunicação próxima que gera segurança para tutores',
      'Organização clara dos serviços de loja, banho e tosa',
      'Conexão direta entre busca local e agendamentos no WhatsApp',
    ],
  },
  {
    id: 'siao-barber-club',
    title: 'Sião Barber Club',
    category: 'Serviços & Varejo',
    segmentLabel: 'Barbearia',
    scope: 'Site Oficial · Minigame Exclusivo · Agendamentos',
    shortDescription:
      'Site estilizado para a barbearia Sião Barber Club integrado a um minigame próprio para fidelizar clientes.',
    fullDescription:
      'Presença digital de alto impacto desenvolvida para a Sião Barber Club, combinando apresentação dos serviços de barbearia, agendamento ágil e uma experiência de minigame exclusiva para engajar clientes.',
    image: '/src/assets/images/hero_agency_showcase_1797092489735.jpg',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797107821/Create_a_twoframe_1080p_202601111008.mp4',
    liveUrl: 'https://siaobarbershop.vercel.app/',
    secondaryLiveUrl: 'https://siaolego.vercel.app/',
    secondaryLiveLabel: 'Jogar Minigame',
    imageAlt: 'Projeto digital Barbearia Sião Barber Club com site e minigame',
    channels: ['Site Oficial', 'Minigame Interativo', 'WhatsApp'],
    highlights: [
      'Identidade marcante alinhada ao estilo da barbearia',
      'Minigame temático exclusivo para gerar engajamento e retorno',
      'Agendamento direto e prático para novos clientes',
    ],
  },
  {
    id: 'frances-beach-surf-board',
    title: 'Francês Beach Surf Board',
    category: 'Praia & Esporte',
    segmentLabel: 'Surf Shop & Pranchas',
    scope: 'Site Comercial · Vitrine de Produtos',
    shortDescription:
      'Site comercial de alto impacto para apresentar pranchas, diferenciais técnicos e gerar encomendas.',
    fullDescription:
      'Presença digital criada para refletir a identidade autêntica do surf na Praia do Francês, exibindo modelos e especificações de forma profissional para converter interessados em pedidos.',
    image:
      'https://res.cloudinary.com/oqklfye9/image/upload/v1797107762/WhatsApp_Image_2026-10-14_at_4.21.46_PM.jpg',
    liveUrl: 'https://f6beach-z3hy.vercel.app/',
    imageAlt: 'Site da Francês Beach Surf Board',
    channels: ['Site Comercial', 'Vitrine de Modelos', 'WhatsApp'],
    highlights: [
      'Identidade visual marcante fiel ao universo do surf',
      'Exposição organizada de pranchas e pedidos personalizados',
      'Botões estratégicos para contato direto com a loja',
    ],
  },
];

export const GOOGLE_MARQUEE_CARDS: GoogleCommentCard[] = [
  {
    id: 'rev-divina-gula',
    businessName: 'Divina Gula · Praia do Francês',
    locationOrSegment: 'Restaurante · Google Avaliações 5★',
    highlightTitle: 'Descoberta no Google Maps e prova social ativa',
    commentText:
      'Presença otimizada para turistas e moradores encontrarem o restaurante rapidamente, conferirem avaliações reais e iniciarem contato direto.',
    channelsTag: 'Google Maps · Site · WhatsApp',
  },
  {
    id: 'rev-marques',
    businessName: 'Marques Estética Automotiva',
    locationOrSegment: 'Estética Automotiva · Google 5★',
    highlightTitle: 'Autoridade imediata antes do orçamento',
    commentText:
      'Estrutura comercial e reputação no Google que validam o padrão técnico dos serviços e elevam a confiança na hora do agendamento.',
    channelsTag: 'Google Empresa · Página de Vendas',
  },
  {
    id: 'rev-acai-vila',
    businessName: 'Açaí da Vila',
    locationOrSegment: 'Açaíteria · Cardápio & Minigame',
    highlightTitle: 'Engajamento e pedidos sem intermediários',
    commentText:
      'Combinação de cardápio interativo, minigame próprio e reputação local que transforma descoberta em pedidos recorrentes pelo WhatsApp.',
    channelsTag: 'Cardápio · Minigame · Avaliações',
  },
  {
    id: 'rev-ricardo-brol',
    businessName: 'Ricardo Brol Imóveis',
    locationOrSegment: 'Imóveis · Praia do Francês (AL)',
    highlightTitle: 'Credibilidade regional no mercado imobiliário',
    commentText:
      'Perfil profissional no Google aliado ao portfólio online para transmitir segurança aos compradores e acelerar visitas.',
    channelsTag: 'Google Empresa · Site Imobiliário',
  },
  {
    id: 'rev-nova-city',
    businessName: 'Nova City MCZ',
    locationOrSegment: 'Assistência Técnica · Maceió',
    highlightTitle: 'Captação para quem precisa de solução urgente',
    commentText:
      'Posicionamento nas pesquisas locais de Maceió com página clara de serviços e botão direto para orçamento imediato.',
    channelsTag: 'Pesquisa Local · WhatsApp',
  },
  {
    id: 'rev-miami-rental',
    businessName: 'Miami Rental Car',
    locationOrSegment: 'Locadora de Carros · Miami (EUA)',
    highlightTitle: 'Apresentação de alto padrão internacional',
    commentText:
      'Vitrine de veículos esportivos e executivos estruturada para transmitir confiança e agilizar reservas direto com a locadora.',
    channelsTag: 'Site Internacional · Reservas',
  },
  {
    id: 'rev-mar-de-cheiro',
    businessName: 'Lavanderia Mar de Cheiro',
    locationOrSegment: 'Lavanderia · Atendimento Local',
    highlightTitle: 'Praticidade do Google direto para a coleta',
    commentText:
      'Perfil atualizado no Google Maps conectado ao site para facilitar solicitações de coleta e entrega com um clique.',
    channelsTag: 'Google Maps · Coleta WhatsApp',
  },
  {
    id: 'rev-siao-barber',
    businessName: 'Sião Barber Club',
    locationOrSegment: 'Barbearia · Site & Minigame',
    highlightTitle: 'Experiência diferenciada que atrai e fideliza',
    commentText:
      'Presença digital moderna com site da barbearia e minigame exclusivo para fortalecer a marca e gerar agendamentos.',
    channelsTag: 'Site · Minigame · WhatsApp',
  },
  {
    id: 'rev-frances-beach',
    businessName: 'Francês Beach Surf Board',
    locationOrSegment: 'Surf Shop · Praia do Francês',
    highlightTitle: 'Vitrine comercial para surfistas e visitantes',
    commentText:
      'Apresentação visual de pranchas e produtos da Praia do Francês preparada para converter interesse em encomendas.',
    channelsTag: 'Site Comercial · Google Maps',
  },
  {
    id: 'rev-playful-pets',
    businessName: 'Playful Pets',
    locationOrSegment: 'Pet Shop · Posicionamento Digital',
    highlightTitle: 'Confiança para tutores desde o primeiro clique',
    commentText:
      'Avaliações no Google, Instagram estratégico e site responsivo trabalhando juntos para atrair novos clientes da região.',
    channelsTag: 'Google Empresa · Instagram · Site',
  },
];

export const LIVE_ACTIVITY_NOTIFICATIONS: ActivityNotification[] = [
  {
    id: 'notif-1',
    type: 'google',
    title: 'Avaliação 5★ registrada no Google',
    subtitle: 'Prova social fortalecida · Segmento Gastronomia',
    timeAgo: 'Agora mesmo',
  },
  {
    id: 'notif-2',
    type: 'quote',
    title: 'Novo pedido de orçamento iniciado',
    subtitle: 'Interesse: Ecossistema Digital Completo via WhatsApp',
    timeAgo: 'Há poucos instantes',
  },
  {
    id: 'notif-3',
    type: 'google',
    title: 'Empresa destacada no Google Maps',
    subtitle: 'Perfil otimizado gerando cliques para rotas e contato',
    timeAgo: 'Recente',
  },
  {
    id: 'notif-4',
    type: 'quote',
    title: 'Proposta personalizada solicitada',
    subtitle: 'Interesse: Site / Página de Vendas + Avaliações Google',
    timeAgo: 'Recente',
  },
];
