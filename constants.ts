
import { GtmStage, MarketSegment } from './types';
import { BriefcaseIcon, BoltIcon, ShoppingCartIcon, RecycleIcon, AcademicCapIcon, BuildingOfficeIcon } from './components/common/icons/Icons';

export const MARKET_SEGMENTS: MarketSegment[] = [
  { id: 'retail', name: 'Varejo & Comércio', description: 'Lojas físicas, e-commerce, moda e acessórios.', icon: ShoppingCartIcon },
  { id: 'services', name: 'Serviços Profissionais', description: 'Consultorias, saúde, beleza e bem-estar.', icon: BriefcaseIcon },
  { id: 'gastronomy', name: 'Alimentação & Gastronomia', description: 'Restaurantes, deliveries e cafeterias.', icon: RecycleIcon },
  { id: 'real_estate', name: 'Imobiliário & Construção', description: 'Corretores, imobiliárias e reformas.', icon: BuildingOfficeIcon },
  { id: 'tech', name: 'Tecnologia & Inovação', description: 'SaaS, apps e soluções digitais.', icon: BoltIcon },
  { id: 'education', name: 'Educação & Cursos', description: 'Infoprodutos, escolas e treinamentos.', icon: AcademicCapIcon },
];


export const INITIAL_GTM_STAGES: GtmStage[] = [
  {
    id: 'icp',
    title: 'Seu Cliente Ideal',
    description: 'Quem vai comprar de você?',
    longDescription: 'Defina o perfil de quem realmente precisa do seu produto. Sem saber para quem você vende, você gasta dinheiro à toa.',
    xp: 100,
    isCompleted: false,
    isLocked: false,
    checklist: [
      { id: 'c1', question: 'Qual é o maior problema que seu produto resolve hoje?' },
      { id: 'c2', question: 'Descreva 3 características de quem já comprou ou compraria de você.' },
      { id: 'c3', question: 'Onde esse cliente costuma passar o tempo na internet?' },
    ],
    quiz: [{ id: 'q1', question: 'Em uma frase, quem é a pessoa que não pode viver sem seu produto?' }],
  },
  {
    id: 'market_analysis',
    title: 'Análise de Terreno',
    description: 'Concorrência e Oportunidade',
    longDescription: 'Olhe para o lado e veja o que seus concorrentes estão fazendo. Encontre o espaço onde você pode ser o melhor.',
    xp: 150,
    isCompleted: false,
    isLocked: true,
    checklist: [
      { id: 'c1', question: 'Quem são seus 3 maiores concorrentes locais ou digitais?' },
      { id: 'c2', question: 'O que eles fazem bem que você poderia aprender?' },
      { id: 'c3', question: 'Qual é o preço médio cobrado por eles?' },
    ],
    quiz: [{ id: 'q1', question: 'Qual é a sua grande vantagem sobre o concorrente mais próximo?' }],
  },
  {
    id: 'value_proposition',
    title: 'Sua Promessa',
    description: 'Por que escolher você?',
    longDescription: 'Sua proposta de valor é o motivo pelo qual o cliente abre a carteira para você e não para o outro.',
    xp: 200,
    isCompleted: false,
    isLocked: true,
     checklist: [
      { id: 'c1', question: 'Liste 3 benefícios práticos que seu produto entrega.' },
      { id: 'c2', question: 'Se você sumisse amanhã, do que seus clientes sentiriam mais falta?' },
      { id: 'c3', question: 'Escreva a promessa principal do seu negócio.' },
    ],
    quiz: [{ id: 'q1', question: 'Escreva sua frase de vendas matadora (o que você diria em 10 segundos).' }],
  },
   {
    id: 'sales_channels',
    title: 'Canais de Venda',
    description: 'Onde o dinheiro entra',
    longDescription: 'Escolha os lugares mais baratos e rápidos para vender. Instagram? WhatsApp? Loja física? Foque no que dá lucro rápido.',
    xp: 120,
    isCompleted: false,
    isLocked: true,
    checklist: [
        { id: 'c1', question: 'Por onde seu cliente prefere conversar e tirar dúvidas?' },
        { id: 'c2', question: 'Qual canal hoje te traz mais vendas com menos esforço?' },
        { id: 'c3', question: 'Como você vai fechar a venda? (Link de pagamento, Pix, Maquininha...)' },
    ],
    quiz: [{id: 'q1', question: 'Qual será seu canal de vendas número 1 nos próximos 30 dias?'}]
  },
  {
    id: 'demand_generation',
    title: 'Atraindo Clientes',
    description: 'Geração de Leads',
    longDescription: 'Como fazer as pessoas saberem que você existe? Planeje ações simples de divulgação para encher seu WhatsApp de interessados.',
    xp: 250,
    isCompleted: false,
    isLocked: true,
    checklist: [
      { id: 'c1', question: 'Quanto você pode investir por dia em anúncios (mesmo que seja R$ 6,00)?' },
      { id: 'c2', question: 'Qual post ou vídeo seu mais teve curtidas até hoje?' },
      { id: 'c3', question: 'Você tem uma lista de contatos ou clientes antigos para reativar?' },
    ],
    quiz: [{id: 'q1', question: 'Qual será sua primeira ação de divulgação amanhã de manhã?'}]
  }
];
