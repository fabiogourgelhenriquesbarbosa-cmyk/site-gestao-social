import { SocialPost, AIStrategy, CompetitorData, ContentSuggestion, Plan, PaymentMethod } from './types'

export const MOCK_POSTS: SocialPost[] = [
  {
    id: 1,
    platform: 'instagram',
    content: 'Nova estratégia de marketing digital para 2024! 🚀 Descubra como aumentar seu engajamento em 300%',
    likes: 1234,
    comments: 89,
    shares: 45,
    time: '2h',
    status: 'published'
  },
  {
    id: 2,
    platform: 'facebook',
    content: 'Dicas exclusivas para aumentar o engajamento nas redes sociais. Thread completa nos comentários! 👇',
    likes: 892,
    comments: 156,
    shares: 78,
    time: '4h',
    status: 'published'
  },
  {
    id: 3,
    platform: 'twitter',
    content: 'Thread sobre as principais tendências de marketing digital para 2024 🧵',
    likes: 567,
    comments: 234,
    shares: 123,
    time: '6h',
    status: 'published'
  },
  {
    id: 4,
    platform: 'linkedin',
    content: 'Como construir uma estratégia de conteúdo que realmente converte. Minha experiência em 10 anos de mercado.',
    likes: 445,
    comments: 67,
    shares: 89,
    time: '8h',
    status: 'published'
  },
  {
    id: 5,
    platform: 'youtube',
    content: 'Novo vídeo: "5 Ferramentas de IA que Todo Marketer Precisa Conhecer" já está no ar!',
    likes: 2341,
    comments: 178,
    shares: 234,
    time: '12h',
    status: 'published'
  }
]

export const AI_STRATEGIES: AIStrategy[] = [
  {
    id: '1',
    title: 'Conteúdo Educativo Personalizado',
    description: 'Crie posts educativos baseados nos interesses específicos da sua audiência',
    impact: 'Aumento de 35% no engajamento',
    category: 'content',
    priority: 'high'
  },
  {
    id: '2',
    title: 'Stories Interativos Diários',
    description: 'Use enquetes, perguntas e quizzes para aumentar a interação',
    impact: 'Aumento de 50% na interação',
    category: 'engagement',
    priority: 'high'
  },
  {
    id: '3',
    title: 'Colaborações Estratégicas',
    description: 'Identifique e conecte-se com influenciadores do seu nicho',
    impact: 'Triplicar o alcance orgânico',
    category: 'growth',
    priority: 'medium'
  },
  {
    id: '4',
    title: 'Otimização de Horários',
    description: 'Poste nos horários de maior atividade da sua audiência',
    impact: 'Aumento de 25% na visibilidade',
    category: 'analytics',
    priority: 'medium'
  },
  {
    id: '5',
    title: 'Conteúdo Gerado por Usuários',
    description: 'Incentive sua comunidade a criar conteúdo sobre sua marca',
    impact: 'Redução de 40% no custo de produção',
    category: 'content',
    priority: 'low'
  }
]

export const COMPETITOR_DATA: CompetitorData[] = [
  {
    name: 'Concorrente A',
    followers: 89000,
    engagement: 6.2,
    postsPerWeek: 12,
    topHashtags: ['#marketing', '#digital', '#business', '#growth']
  },
  {
    name: 'Concorrente B',
    followers: 156000,
    engagement: 4.8,
    postsPerWeek: 8,
    topHashtags: ['#socialmedia', '#content', '#strategy', '#branding']
  },
  {
    name: 'Concorrente C',
    followers: 67000,
    engagement: 9.1,
    postsPerWeek: 15,
    topHashtags: ['#entrepreneur', '#startup', '#innovation', '#tech']
  }
]

export const CONTENT_SUGGESTIONS: ContentSuggestion[] = [
  {
    type: 'post',
    title: 'Dicas de Produtividade',
    description: 'Compartilhe 5 dicas práticas para aumentar a produtividade no trabalho',
    hashtags: ['#produtividade', '#dicas', '#trabalho', '#eficiencia'],
    bestTime: '14:00',
    platforms: ['linkedin', 'instagram', 'facebook']
  },
  {
    type: 'story',
    title: 'Bastidores do Trabalho',
    description: 'Mostre como é seu dia de trabalho, processo criativo ou ambiente',
    hashtags: ['#bastidores', '#trabalho', '#processo', '#dia'],
    bestTime: '18:00',
    platforms: ['instagram', 'facebook']
  },
  {
    type: 'reel',
    title: 'Tutorial Rápido',
    description: 'Crie um tutorial de 30 segundos sobre algo do seu nicho',
    hashtags: ['#tutorial', '#dicas', '#rapido', '#aprenda'],
    bestTime: '19:00',
    platforms: ['instagram', 'facebook']
  },
  {
    type: 'video',
    title: 'Análise de Tendências',
    description: 'Analise as principais tendências do seu setor para 2024',
    hashtags: ['#tendencias', '#2024', '#analise', '#futuro'],
    bestTime: '15:00',
    platforms: ['youtube', 'linkedin']
  }
]

export const PLATFORM_COLORS = {
  instagram: '#E4405F',
  facebook: '#1877F2',
  twitter: '#1DA1F2',
  linkedin: '#0A66C2',
  youtube: '#FF0000'
}

export const ENGAGEMENT_BENCHMARKS = {
  instagram: { excellent: 6, good: 3, average: 1.5 },
  facebook: { excellent: 3, good: 1.5, average: 0.5 },
  twitter: { excellent: 2, good: 1, average: 0.5 },
  linkedin: { excellent: 4, good: 2, average: 1 },
  youtube: { excellent: 8, good: 4, average: 2 }
}

export const BEST_POSTING_TIMES = {
  instagram: {
    monday: ['11:00', '14:00'],
    tuesday: ['11:00', '14:00'],
    wednesday: ['11:00', '15:00'],
    thursday: ['11:00', '15:00'],
    friday: ['10:00', '14:00'],
    saturday: ['12:00', '15:00'],
    sunday: ['13:00', '16:00']
  },
  facebook: {
    monday: ['15:00'],
    tuesday: ['12:00', '15:00'],
    wednesday: ['15:00'],
    thursday: ['15:00'],
    friday: ['13:00', '15:00'],
    saturday: ['12:00'],
    sunday: ['12:00']
  },
  twitter: {
    monday: ['09:00', '12:00'],
    tuesday: ['09:00', '12:00'],
    wednesday: ['09:00', '12:00'],
    thursday: ['09:00', '12:00'],
    friday: ['09:00', '12:00'],
    saturday: ['10:00'],
    sunday: ['10:00']
  },
  linkedin: {
    monday: ['08:00', '17:00'],
    tuesday: ['08:00', '17:00'],
    wednesday: ['08:00', '17:00'],
    thursday: ['08:00', '17:00'],
    friday: ['08:00', '17:00'],
    saturday: ['09:00'],
    sunday: ['09:00']
  }
}

// Novos dados para planos e pagamentos
export const SUBSCRIPTION_PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Gratuito',
    price: 0,
    currency: 'AOA',
    interval: 'monthly',
    features: [
      '1 conta de rede social',
      '5 posts por mês',
      'Análises básicas',
      'Suporte por email'
    ],
    maxAccounts: 1,
    maxPosts: 5,
    aiCredits: 10,
    analytics: false,
    priority: false
  },
  {
    id: 'basic',
    name: 'Básico',
    price: 15000,
    currency: 'AOA',
    interval: 'monthly',
    features: [
      '3 contas de redes sociais',
      '50 posts por mês',
      'Agendamento automático',
      'Análises detalhadas',
      'Sugestões de IA',
      'Suporte prioritário'
    ],
    maxAccounts: 3,
    maxPosts: 50,
    aiCredits: 100,
    analytics: true,
    priority: false
  },
  {
    id: 'pro',
    name: 'Profissional',
    price: 35000,
    currency: 'AOA',
    interval: 'monthly',
    features: [
      '10 contas de redes sociais',
      'Posts ilimitados',
      'IA avançada para conteúdo',
      'Análise de concorrentes',
      'Relatórios personalizados',
      'Suporte 24/7',
      'Colaboração em equipe'
    ],
    maxAccounts: 10,
    maxPosts: -1, // ilimitado
    aiCredits: 500,
    analytics: true,
    priority: true
  },
  {
    id: 'enterprise',
    name: 'Empresarial',
    price: 75000,
    currency: 'AOA',
    interval: 'monthly',
    features: [
      'Contas ilimitadas',
      'Posts ilimitados',
      'IA premium + GPT-4',
      'White-label disponível',
      'API personalizada',
      'Gerente de conta dedicado',
      'Treinamento personalizado',
      'SLA garantido'
    ],
    maxAccounts: -1, // ilimitado
    maxPosts: -1, // ilimitado
    aiCredits: -1, // ilimitado
    analytics: true,
    priority: true
  }
]

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'multicaixa',
    name: 'Multicaixa Express',
    type: 'multicaixa',
    account: '935751085',
    instructions: 'Transfira o valor para o número Multicaixa Express: 935751085. Após o pagamento, envie o comprovante para confirmar sua assinatura.',
    icon: '💳'
  },
  {
    id: 'iba1',
    name: 'Banco IBA - Conta 1',
    type: 'iba',
    account: '000500000521396110115',
    instructions: 'Faça a transferência bancária para a conta IBA: 000500000521396110115. Inclua seu email como referência e envie o comprovante.',
    icon: '🏦'
  },
  {
    id: 'iba2',
    name: 'Banco IBA - Conta 2',
    type: 'iba',
    account: '005100001166399010114',
    instructions: 'Transfira para a conta IBA: 005100001166399010114. Use seu email como referência e envie o comprovante para ativação imediata.',
    icon: '🏦'
  }
]