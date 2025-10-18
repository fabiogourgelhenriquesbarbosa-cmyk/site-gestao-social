export interface SocialPost {
  id: number
  platform: 'instagram' | 'facebook' | 'twitter' | 'linkedin' | 'youtube'
  content: string
  likes: number
  comments: number
  shares: number
  time: string
  status?: 'published' | 'scheduled' | 'draft'
  scheduledTime?: string
}

export interface SocialMetrics {
  totalFollowers: number
  engagement: number
  reach: number
  impressions: number
  growth: number
}

export interface AIStrategy {
  id: string
  title: string
  description: string
  impact: string
  category: 'content' | 'engagement' | 'growth' | 'analytics'
  priority: 'high' | 'medium' | 'low'
}

export interface CompetitorData {
  name: string
  followers: number
  engagement: number
  postsPerWeek: number
  topHashtags: string[]
}

export interface ContentSuggestion {
  type: 'post' | 'story' | 'reel' | 'video'
  title: string
  description: string
  hashtags: string[]
  bestTime: string
  platforms: string[]
}

export interface AnalyticsData {
  period: string
  metrics: {
    reach: number[]
    engagement: number[]
    followers: number[]
    impressions: number[]
  }
  topPosts: SocialPost[]
  demographics: {
    age: { range: string; percentage: number }[]
    gender: { type: string; percentage: number }[]
    location: { country: string; percentage: number }[]
  }
}

// Novos tipos para autenticação e pagamentos
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  plan: 'free' | 'basic' | 'pro' | 'enterprise'
  planExpiry?: Date
  createdAt: Date
}

export interface Plan {
  id: string
  name: string
  price: number
  currency: string
  interval: 'monthly' | 'yearly'
  features: string[]
  maxAccounts: number
  maxPosts: number
  aiCredits: number
  analytics: boolean
  priority: boolean
}

export interface PaymentMethod {
  id: string
  name: string
  type: 'multicaixa' | 'iba'
  account: string
  instructions: string
  icon: string
}

export interface Subscription {
  id: string
  userId: string
  planId: string
  status: 'active' | 'pending' | 'expired' | 'cancelled'
  startDate: Date
  endDate: Date
  paymentMethod: string
  amount: number
}