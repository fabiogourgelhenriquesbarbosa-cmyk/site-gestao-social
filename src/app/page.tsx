"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  BarChart3, 
  Calendar, 
  TrendingUp, 
  Users, 
  MessageSquare, 
  Heart, 
  Share2, 
  Eye,
  Zap,
  Target,
  Sparkles,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Plus,
  Send,
  BarChart,
  PieChart,
  Activity,
  Globe,
  Hash,
  Image,
  Video,
  Mic,
  Settings,
  Bell,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  TrendingDown,
  LogIn,
  UserPlus,
  Lock,
  Mail,
  User,
  CreditCard,
  Check,
  Star,
  Crown,
  Shield,
  LogOut
} from 'lucide-react'
import { SUBSCRIPTION_PLANS, PAYMENT_METHODS } from '@/lib/constants'

export default function SocialMediaManager() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [showLogin, setShowLogin] = useState(true)
  const [showPlans, setShowPlans] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [showPayment, setShowPayment] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null)
  
  // Estados existentes
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedPlatforms, setSelectedPlatforms] = useState(['instagram', 'facebook', 'twitter'])
  const [postContent, setPostContent] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')

  // Dados simulados para demonstração
  const metrics = {
    totalFollowers: 125430,
    engagement: 8.7,
    reach: 89234,
    impressions: 234567,
    growth: 12.5
  }

  const recentPosts = [
    { id: 1, platform: 'instagram', content: 'Nova estratégia de marketing digital...', likes: 1234, comments: 89, shares: 45, time: '2h' },
    { id: 2, platform: 'facebook', content: 'Dicas para aumentar o engajamento...', likes: 892, comments: 156, shares: 78, time: '4h' },
    { id: 3, platform: 'twitter', content: 'Thread sobre tendências 2024...', likes: 567, comments: 234, shares: 123, time: '6h' },
  ]

  const aiSuggestions = [
    "Criar conteúdo sobre tendências de marketing digital para Q1 2024",
    "Desenvolver campanha de engajamento para aumentar interações em 25%",
    "Otimizar horários de postagem baseado na análise de audiência",
    "Criar série de posts educativos sobre redes sociais"
  ]

  const platformIcons = {
    instagram: Instagram,
    facebook: Facebook,
    twitter: Twitter,
    linkedin: Linkedin,
    youtube: Youtube
  }

  // Funções de autenticação
  const handleLogin = (email: string, password: string) => {
    // Simulação de login
    setCurrentUser({
      id: '1',
      email: email,
      name: email.split('@')[0],
      plan: 'free',
      avatar: null
    })
    setIsAuthenticated(true)
    setShowLogin(false)
  }

  const handleRegister = (name: string, email: string, password: string) => {
    // Simulação de registro
    setCurrentUser({
      id: '1',
      email: email,
      name: name,
      plan: 'free',
      avatar: null
    })
    setIsAuthenticated(true)
    setShowLogin(false)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setIsAuthenticated(false)
    setShowLogin(true)
    setShowPlans(false)
    setShowPayment(false)
  }

  const handleSelectPlan = (plan: any) => {
    setSelectedPlan(plan)
    setShowPlans(false)
    setShowPayment(true)
  }

  const handlePaymentMethodSelect = (method: any) => {
    setSelectedPaymentMethod(method)
  }

  const handlePaymentConfirm = () => {
    // Simulação de confirmação de pagamento
    alert(`Pagamento iniciado! Siga as instruções para ${selectedPaymentMethod.name}`)
    setShowPayment(false)
    setSelectedPlan(null)
    setSelectedPaymentMethod(null)
  }

  // Tela de Login/Registro
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                SocialGenius
              </h1>
            </div>
            <CardTitle>{showLogin ? 'Entrar na sua conta' : 'Criar nova conta'}</CardTitle>
            <CardDescription>
              {showLogin ? 'Acesse sua plataforma de gestão de redes sociais' : 'Comece a gerenciar suas redes sociais com IA'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <LoginForm 
              isLogin={showLogin}
              onLogin={handleLogin}
              onRegister={handleRegister}
            />
            <div className="text-center">
              <Button 
                variant="link" 
                onClick={() => setShowLogin(!showLogin)}
                className="text-sm"
              >
                {showLogin ? 'Não tem conta? Criar conta' : 'Já tem conta? Entrar'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Tela de Seleção de Planos
  if (showPlans) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-4">Escolha seu Plano</h1>
            <p className="text-slate-600 dark:text-slate-400">
              Selecione o plano ideal para suas necessidades de marketing digital
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <PlanCard 
                key={plan.id} 
                plan={plan} 
                onSelect={() => handleSelectPlan(plan)}
                isPopular={plan.id === 'pro'}
              />
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" onClick={() => setShowPlans(false)}>
              Voltar ao Dashboard
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Tela de Pagamento
  if (showPayment && selectedPlan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>Finalizar Pagamento</span>
              </CardTitle>
              <CardDescription>
                Plano selecionado: {selectedPlan.name} - {selectedPlan.price.toLocaleString()} AOA/{selectedPlan.interval === 'monthly' ? 'mês' : 'ano'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-4">Escolha a forma de pagamento:</h3>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => (
                    <div
                      key={method.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedPaymentMethod?.id === method.id
                          ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                      onClick={() => handlePaymentMethodSelect(method)}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{method.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium">{method.name}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {method.account}
                          </p>
                        </div>
                        {selectedPaymentMethod?.id === method.id && (
                          <Check className="w-5 h-5 text-purple-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedPaymentMethod && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-semibold mb-2">Instruções de Pagamento:</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {selectedPaymentMethod.instructions}
                  </p>
                </div>
              )}

              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowPayment(false)}
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button 
                  onClick={handlePaymentConfirm}
                  disabled={!selectedPaymentMethod}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  Confirmar Pagamento
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Dashboard Principal (código existente com header atualizado)
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header Atualizado */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  SocialGenius
                </h1>
              </div>
              {currentUser && (
                <Badge variant="secondary" className="ml-4">
                  Plano: {currentUser.plan.charAt(0).toUpperCase() + currentUser.plan.slice(1)}
                </Badge>
              )}
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowPlans(true)}
              >
                <Crown className="w-4 h-4 mr-2" />
                Upgrade
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notificações
              </Button>
              <div className="flex items-center space-x-2">
                <Avatar>
                  <AvatarImage src={currentUser?.avatar} />
                  <AvatarFallback>
                    {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="create" className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Criar</span>
            </TabsTrigger>
            <TabsTrigger value="schedule" className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Agendar</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="ai-tools" className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">IA Tools</span>
            </TabsTrigger>
            <TabsTrigger value="strategy" className="flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Estratégia</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Métricas Principais */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Total Seguidores</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.totalFollowers.toLocaleString()}</div>
                  <div className="flex items-center text-sm opacity-90">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +{metrics.growth}% este mês
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Taxa Engajamento</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.engagement}%</div>
                  <div className="flex items-center text-sm opacity-90">
                    <Heart className="w-4 h-4 mr-1" />
                    Acima da média
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Alcance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.reach.toLocaleString()}</div>
                  <div className="flex items-center text-sm opacity-90">
                    <Eye className="w-4 h-4 mr-1" />
                    Últimos 7 dias
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Impressões</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.impressions.toLocaleString()}</div>
                  <div className="flex items-center text-sm opacity-90">
                    <BarChart className="w-4 h-4 mr-1" />
                    +15% vs semana anterior
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Score IA</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">94/100</div>
                  <div className="flex items-center text-sm opacity-90">
                    <Sparkles className="w-4 h-4 mr-1" />
                    Excelente performance
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Conteúdo Principal Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Posts Recentes */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>Posts Recentes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentPosts.map((post) => {
                    const PlatformIcon = platformIcons[post.platform as keyof typeof platformIcons]
                    return (
                      <div key={post.id} className="flex items-start space-x-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="flex-shrink-0">
                          <PlatformIcon className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-slate-900 dark:text-slate-100 truncate">
                            {post.content}
                          </p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                            <span className="flex items-center">
                              <Heart className="w-3 h-3 mr-1" />
                              {post.likes}
                            </span>
                            <span className="flex items-center">
                              <MessageSquare className="w-3 h-3 mr-1" />
                              {post.comments}
                            </span>
                            <span className="flex items-center">
                              <Share2 className="w-3 h-3 mr-1" />
                              {post.shares}
                            </span>
                            <span>{post.time}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Sugestões da IA */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5" />
                    <span>Sugestões IA</span>
                  </CardTitle>
                  <CardDescription>
                    Recomendações personalizadas para otimizar sua estratégia
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {aiSuggestions.map((suggestion, index) => (
                    <div key={index} className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                      <p className="text-sm text-slate-700 dark:text-slate-300">{suggestion}</p>
                      <Button size="sm" variant="ghost" className="mt-2 h-6 text-xs">
                        Aplicar
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Outras tabs permanecem iguais... */}
          {/* Create Tab */}
          <TabsContent value="create" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>Criar Novo Post</span>
                </CardTitle>
                <CardDescription>
                  Crie conteúdo otimizado para múltiplas plataformas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Seleção de Plataformas */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Plataformas</label>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(platformIcons).map(([platform, Icon]) => (
                      <Button
                        key={platform}
                        variant={selectedPlatforms.includes(platform) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setSelectedPlatforms(prev => 
                            prev.includes(platform) 
                              ? prev.filter(p => p !== platform)
                              : [...prev, platform]
                          )
                        }}
                        className="flex items-center space-x-2"
                      >
                        <Icon className="w-4 h-4" />
                        <span className="capitalize">{platform}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Editor de Conteúdo */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Conteúdo do Post</label>
                    <Textarea
                      placeholder="Digite seu conteúdo aqui... Use nossa IA para otimizar!"
                      value={postContent}
                      onChange={(e) => setPostContent(e.target.value)}
                      className="min-h-32"
                    />
                  </div>

                  {/* Ferramentas de Mídia */}
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm">
                      <Image className="w-4 h-4 mr-2" />
                      Adicionar Imagem
                    </Button>
                    <Button variant="outline" size="sm">
                      <Video className="w-4 h-4 mr-2" />
                      Adicionar Vídeo
                    </Button>
                    <Button variant="outline" size="sm">
                      <Hash className="w-4 h-4 mr-2" />
                      Sugerir Hashtags
                    </Button>
                    <Button variant="outline" size="sm">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Otimizar com IA
                    </Button>
                  </div>
                </div>

                {/* Ações */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="flex space-x-2">
                    <Button variant="outline">
                      <Clock className="w-4 h-4 mr-2" />
                      Agendar
                    </Button>
                    <Button variant="outline">
                      Salvar Rascunho
                    </Button>
                  </div>
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                    <Send className="w-4 h-4 mr-2" />
                    Publicar Agora
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Calendário de Posts</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-8 text-center">
                    <Calendar className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Calendário Inteligente</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      Visualize e gerencie todos os seus posts agendados em um calendário interativo
                    </p>
                    <Button>Ver Calendário Completo</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Melhores Horários</CardTitle>
                  <CardDescription>
                    Baseado na análise da sua audiência
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Instagram</span>
                      <Badge variant="secondary">18:00 - 20:00</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Facebook</span>
                      <Badge variant="secondary">12:00 - 14:00</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Twitter</span>
                      <Badge variant="secondary">09:00 - 11:00</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">LinkedIn</span>
                      <Badge variant="secondary">08:00 - 10:00</Badge>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Atualizar Análise
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Crescimento Mensal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">+12.5%</div>
                  <Progress value={75} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Engajamento Médio</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">8.7%</div>
                  <Progress value={87} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Melhor Post</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">2.3K</div>
                  <p className="text-xs text-slate-500 mt-1">Interações</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">ROI Campanhas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">340%</div>
                  <Progress value={90} className="mt-2" />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart className="w-5 h-5" />
                  <span>Relatório Detalhado</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-8 text-center">
                  <PieChart className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Analytics Avançado</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Gráficos interativos, comparações temporais e insights detalhados sobre sua performance
                  </p>
                  <div className="flex justify-center space-x-2">
                    <Button>
                      <Download className="w-4 h-4 mr-2" />
                      Exportar Relatório
                    </Button>
                    <Button variant="outline">Ver Gráficos</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Tools Tab */}
          <TabsContent value="ai-tools" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    <span>Gerador de Conteúdo</span>
                  </CardTitle>
                  <CardDescription>
                    IA cria posts otimizados para cada plataforma
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                    Gerar Conteúdo
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Hash className="w-5 h-5 text-blue-600" />
                    <span>Hashtag Inteligente</span>
                  </CardTitle>
                  <CardDescription>
                    Encontre as melhores hashtags para seu nicho
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                    Sugerir Hashtags
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span>Análise de Tendências</span>
                  </CardTitle>
                  <CardDescription>
                    Identifique tendências em tempo real
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
                    Analisar Tendências
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border-orange-200 dark:border-orange-800">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-orange-600" />
                    <span>Análise de Audiência</span>
                  </CardTitle>
                  <CardDescription>
                    Entenda melhor seu público-alvo
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                    Analisar Audiência
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-indigo-200 dark:border-indigo-800">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-indigo-600" />
                    <span>Otimização de Horários</span>
                  </CardTitle>
                  <CardDescription>
                    IA encontra os melhores horários para postar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600">
                    Otimizar Horários
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 border-pink-200 dark:border-pink-800">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Image className="w-5 h-5 text-pink-600" />
                    <span>Gerador de Imagens</span>
                  </CardTitle>
                  <CardDescription>
                    Crie imagens únicas com IA para seus posts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600">
                    Gerar Imagens
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Strategy Tab */}
          <TabsContent value="strategy" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="w-5 h-5" />
                    <span>Estratégias Recomendadas</span>
                  </CardTitle>
                  <CardDescription>
                    Baseadas na análise da sua performance atual
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-green-800 dark:text-green-200">Conteúdo Educativo</h4>
                        <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                          Aumente o engajamento em 35% com posts educativos sobre seu nicho
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200">Stories Interativos</h4>
                        <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                          Use enquetes e perguntas para aumentar a interação em 50%
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                    <div className="flex items-start space-x-3">
                      <TrendingUp className="w-5 h-5 text-purple-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-purple-800 dark:text-purple-200">Colaborações</h4>
                        <p className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                          Parcerias estratégicas podem triplicar seu alcance
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="w-5 h-5" />
                    <span>Plano de Crescimento</span>
                  </CardTitle>
                  <CardDescription>
                    Roadmap personalizado para os próximos 90 dias
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Mês 1: Fundação</span>
                      <Badge variant="secondary">Em andamento</Badge>
                    </div>
                    <Progress value={75} className="h-2" />
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Otimizar perfis, definir identidade visual, criar calendário editorial
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Mês 2: Expansão</span>
                      <Badge variant="outline">Próximo</Badge>
                    </div>
                    <Progress value={0} className="h-2" />
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Aumentar frequência, colaborações, campanhas pagas
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Mês 3: Otimização</span>
                      <Badge variant="outline">Planejado</Badge>
                    </div>
                    <Progress value={0} className="h-2" />
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Análise avançada, automação, escala de resultados
                    </p>
                  </div>

                  <Button className="w-full mt-4">
                    Ver Plano Completo
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Competitive Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Análise Competitiva</span>
                </CardTitle>
                <CardDescription>
                  Compare sua performance com concorrentes do seu nicho
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-8 text-center">
                  <Users className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Inteligência Competitiva</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Monitore concorrentes, identifique oportunidades e mantenha-se à frente do mercado
                  </p>
                  <Button>Iniciar Análise</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Componente de Login/Registro
function LoginForm({ isLogin, onLogin, onRegister }: { 
  isLogin: boolean
  onLogin: (email: string, password: string) => void
  onRegister: (name: string, email: string, password: string) => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isLogin) {
      onLogin(email, password)
    } else {
      onRegister(name, email, password)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!isLogin && (
        <div>
          <label className="text-sm font-medium mb-2 block">Nome</label>
          <Input
            type="text"
            placeholder="Seu nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
      )}
      <div>
        <label className="text-sm font-medium mb-2 block">Email</label>
        <Input
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium mb-2 block">Senha</label>
        <Input
          type="password"
          placeholder="Sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <Button type="submit" className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
        {isLogin ? (
          <>
            <LogIn className="w-4 h-4 mr-2" />
            Entrar
          </>
        ) : (
          <>
            <UserPlus className="w-4 h-4 mr-2" />
            Criar Conta
          </>
        )}
      </Button>
    </form>
  )
}

// Componente de Card de Plano
function PlanCard({ plan, onSelect, isPopular = false }: { 
  plan: any
  onSelect: () => void
  isPopular?: boolean
}) {
  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'free': return <User className="w-6 h-6" />
      case 'basic': return <Zap className="w-6 h-6" />
      case 'pro': return <Crown className="w-6 h-6" />
      case 'enterprise': return <Shield className="w-6 h-6" />
      default: return <User className="w-6 h-6" />
    }
  }

  return (
    <Card className={`relative ${isPopular ? 'border-purple-500 shadow-lg scale-105' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <Star className="w-3 h-3 mr-1" />
            Mais Popular
          </Badge>
        </div>
      )}
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className={`p-3 rounded-full ${
            isPopular 
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}>
            {getPlanIcon(plan.id)}
          </div>
        </div>
        <CardTitle className="text-xl">{plan.name}</CardTitle>
        <div className="text-3xl font-bold">
          {plan.price === 0 ? 'Grátis' : `${plan.price.toLocaleString()} AOA`}
          {plan.price > 0 && <span className="text-sm font-normal text-slate-500">/{plan.interval === 'monthly' ? 'mês' : 'ano'}</span>}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2">
          {plan.features.map((feature: string, index: number) => (
            <li key={index} className="flex items-center text-sm">
              <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <Button 
          onClick={onSelect}
          className={`w-full ${
            isPopular 
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600' 
              : ''
          }`}
          variant={isPopular ? 'default' : 'outline'}
        >
          {plan.price === 0 ? 'Começar Grátis' : 'Escolher Plano'}
        </Button>
      </CardContent>
    </Card>
  )
}