import { CAMPAIGN_IMAGES } from '../config/brand';

export interface CategoryPanel {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  pattern: 'halftone' | 'grid' | 'lines' | 'solid';
  frameVariant: 'poster' | 'arch' | 'tilted' | 'stamp' | 'wide' | 'cutout';
}

export const HERO_CONTENT = {
  kicker: 'Jardim Marica · Mogi das Cruzes',
  title: 'Tudo para sua rotina ganhar mais cor.',
  subtitle:
    'Papelaria, materiais escolares, brinquedos e artigos de bazar para acompanhar suas ideias e seu dia a dia.',
  primaryCta: 'Fale com a gente',
  secondaryCta: 'Explore nosso universo',
} as const;

export const CATEGORY_PANELS: CategoryPanel[] = [
  {
    id: 'papelaria',
    index: '01',
    title: 'Papelaria',
    subtitle: 'Papéis, cores e detalhes criativos',
    description:
      'Folhas coloridas, recortes, fitas, clipes e itens essenciais para dar forma a projetos, anotações e ideias do cotidiano.',
    image: CAMPAIGN_IMAGES.papelariaMacro,
    imageAlt:
      'Composição editorial de papéis coloridos em amarelo, coral, ciano e verde-lima com tesoura, fitas decorativas e prendedores metálicos',
    objectPosition: 'center center',
    bgColor: '#FFD600',
    textColor: '#11131C',
    accentColor: '#FF2E8B',
    pattern: 'halftone',
    frameVariant: 'poster',
  },
  {
    id: 'material-escolar',
    index: '02',
    title: 'Material escolar',
    subtitle: 'Do traço inicial à sala de aula',
    description:
      'Itens selecionados para acompanhar cada etapa da jornada escolar com praticidade, cor e organização.',
    image: CAMPAIGN_IMAGES.mochilasEscolar,
    imageAlt:
      'Materiais escolares em estúdio com réguas geométricas, aquarela, pincéis, borrachas e estojo colorido sobre blocos arquitetônicos',
    objectPosition: '18% 72%',
    bgColor: '#1B3FFF',
    textColor: '#FAF6EE',
    accentColor: '#B8F227',
    pattern: 'grid',
    frameVariant: 'tilted',
  },
  {
    id: 'cadernos-escrita',
    index: '03',
    title: 'Cadernos e escrita',
    subtitle: 'Páginas abertas para novas ideias',
    description:
      'Cadernos, blocos, canetas coloridas, marcadores e lápis para transformar cada página em um espaço de criação.',
    image: CAMPAIGN_IMAGES.cadernosEscrita,
    imageAlt:
      'Close-up publicitário de cadernos coloridos abertos e fechados cercados por canetas em gel, marcadores e lápis grafite',
    objectPosition: 'center center',
    bgColor: '#FAF6EE',
    textColor: '#11131C',
    accentColor: '#FF5A36',
    pattern: 'lines',
    frameVariant: 'stamp',
  },
  {
    id: 'mochilas-acessorios',
    index: '04',
    title: 'Mochilas e acessórios',
    subtitle: 'Estilo e funcionalidade em movimento',
    description:
      'Mochilas e estojos pensados para levar seus materiais com leveza, presença e personalidade por toda a rotina.',
    image: CAMPAIGN_IMAGES.mochilasEscolar,
    imageAlt:
      'Mochilas estruturadas nas cores coral e azul royal com estojo e acessórios escolares em iluminação publicitária de estúdio',
    objectPosition: '58% 35%',
    bgColor: '#7B2CBF',
    textColor: '#FAF6EE',
    accentColor: '#00D4FF',
    pattern: 'halftone',
    frameVariant: 'arch',
  },
  {
    id: 'brinquedos',
    index: '05',
    title: 'Brinquedos',
    subtitle: 'Imaginação em blocos, formas e cores',
    description:
      'Opções criativas e coloridas para estimular a imaginação, presentear com carinho e preencher momentos de diversão.',
    image: CAMPAIGN_IMAGES.brinquedosBazar,
    imageAlt:
      'Brinquedos coloridos em madeira, blocos de montar e kits criativos em composição luminosa de estúdio Pop Art',
    objectPosition: '28% 58%',
    bgColor: '#FF2E8B',
    textColor: '#FAF6EE',
    accentColor: '#FFD600',
    pattern: 'solid',
    frameVariant: 'cutout',
  },
  {
    id: 'artigos-bazar',
    index: '06',
    title: 'Artigos de bazar',
    subtitle: 'Achados para o dia a dia e presentes',
    description:
      'Utilidades, embalagens, fitas, caixas organizadoras e artigos variados que facilitam a casa e completam ocasiões especiais.',
    image: CAMPAIGN_IMAGES.brinquedosBazar,
    imageAlt:
      'Artigos variados de bazar, latas coloridas estampadas, caixas de presente com fitas e objetos decorativos em luz lateral de estúdio',
    objectPosition: '82% 45%',
    bgColor: '#00D4FF',
    textColor: '#11131C',
    accentColor: '#1B3FFF',
    pattern: 'grid',
    frameVariant: 'wide',
  },
];

export const VARIETY_CONTENT = {
  eyebrow: 'Sua rotina, em cena',
  title: 'Ideias, cores e possibilidades para todos os dias.',
  lead: 'Cada detalhe da papelaria ganha vida quando encontra uma nova história — na mesa de estudos, no ateliê improvisado da sala ou na escolha de um presente especial.',
  highlights: [
    {
      label: 'Escrita & Papel',
      detail: 'Texturas, traços e cadernos para colocar projetos no papel.',
      color: '#FFD600',
    },
    {
      label: 'Cor & Criatividade',
      detail: 'Combinações vibrantes que transformam tarefas comuns em expressão.',
      color: '#FF5A36',
    },
    {
      label: 'Utilidade & Afeto',
      detail: 'Brinquedos e artigos de bazar para resolver e alegrar o cotidiano.',
      color: '#00D4FF',
    },
  ],
} as const;

export const TRUST_CONTENT = {
  eyebrow: 'Comércio local · Jardim Marica',
  title: 'Perto de você, com a confiança de quem já conhece.',
  body: 'No coração do Jardim Marica, em Mogi das Cruzes, o Bazar e Papelaria Maricá acompanha a rotina de famílias, estudantes e moradores da região com atendimento próximo e variedade pensada para o dia a dia.',
  googleModule: {
    heading: 'Avaliações no Google',
    message:
      'A opinião de quem conhece a Maricá importa. Veja o que os clientes compartilham sobre suas experiências com o estabelecimento.',
    ctaLabel: 'Ver avaliações no Google',
    transparencyNote:
      'Informações fornecidas para referência · consulte o perfil no Google para visualizar os relatos completos.',
  },
} as const;

export const LOCATION_CONTENT = {
  eyebrow: 'Visite a loja física',
  title: 'Estamos pertinho de você.',
  subtitle:
    'Fácil acesso no Jardim Marica para você conferir de perto materiais escolares, papelaria, brinquedos e artigos de bazar.',
  ctaLabel: 'Como chegar',
} as const;

export const CLOSING_CONTENT = {
  eyebrow: 'Atendimento direto',
  title: 'Está procurando algo? Fale com a gente!',
  body: 'Entre em contato pelo WhatsApp ou acompanhe nossas novidades pelo Instagram.',
  whatsappCta: 'Conversar no WhatsApp',
  instagramCta: 'Seguir no Instagram',
} as const;
