import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

export function formatPercentage(num: number): string {
  return `${num.toFixed(1)}%`
}

export function getTimeAgo(date: Date): string {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (diffInSeconds < 60) return `${diffInSeconds}s`
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`
  return `${Math.floor(diffInSeconds / 86400)}d`
}

export function getBestPostingTimes(platform: string): string {
  const times = {
    instagram: '18:00 - 20:00',
    facebook: '12:00 - 14:00',
    twitter: '09:00 - 11:00',
    linkedin: '08:00 - 10:00',
    youtube: '14:00 - 16:00'
  }
  return times[platform as keyof typeof times] || '12:00 - 14:00'
}

export function generateHashtags(content: string, platform: string): string[] {
  // Simulação de geração inteligente de hashtags
  const commonHashtags = {
    marketing: ['#marketing', '#digitalmarketing', '#socialmedia', '#branding'],
    business: ['#business', '#entrepreneur', '#startup', '#success'],
    tech: ['#technology', '#innovation', '#ai', '#digital'],
    lifestyle: ['#lifestyle', '#inspiration', '#motivation', '#life']
  }
  
  // Análise simples do conteúdo para sugerir hashtags relevantes
  const words = content.toLowerCase().split(' ')
  let suggestedHashtags: string[] = []
  
  Object.entries(commonHashtags).forEach(([category, hashtags]) => {
    if (words.some(word => word.includes(category))) {
      suggestedHashtags = [...suggestedHashtags, ...hashtags.slice(0, 2)]
    }
  })
  
  // Hashtags específicos por plataforma
  const platformHashtags = {
    instagram: ['#instagood', '#photooftheday'],
    twitter: ['#trending', '#viral'],
    linkedin: ['#professional', '#networking'],
    facebook: ['#community', '#engagement'],
    youtube: ['#video', '#content']
  }
  
  if (platformHashtags[platform as keyof typeof platformHashtags]) {
    suggestedHashtags = [...suggestedHashtags, ...platformHashtags[platform as keyof typeof platformHashtags]]
  }
  
  return [...new Set(suggestedHashtags)].slice(0, 8)
}

export function calculateEngagementRate(likes: number, comments: number, shares: number, followers: number): number {
  const totalEngagement = likes + comments + shares
  return (totalEngagement / followers) * 100
}

export function getOptimalPostingSchedule(platform: string, timezone: string = 'UTC'): { day: string; time: string }[] {
  // Horários otimizados baseados em dados de mercado
  const schedules = {
    instagram: [
      { day: 'Segunda', time: '11:00' },
      { day: 'Terça', time: '14:00' },
      { day: 'Quarta', time: '15:00' },
      { day: 'Quinta', time: '11:00' },
      { day: 'Sexta', time: '10:00' },
      { day: 'Sábado', time: '12:00' },
      { day: 'Domingo', time: '13:00' }
    ],
    facebook: [
      { day: 'Segunda', time: '15:00' },
      { day: 'Terça', time: '12:00' },
      { day: 'Quarta', time: '15:00' },
      { day: 'Quinta', time: '15:00' },
      { day: 'Sexta', time: '13:00' },
      { day: 'Sábado', time: '12:00' },
      { day: 'Domingo', time: '12:00' }
    ],
    twitter: [
      { day: 'Segunda', time: '09:00' },
      { day: 'Terça', time: '09:00' },
      { day: 'Quarta', time: '09:00' },
      { day: 'Quinta', time: '09:00' },
      { day: 'Sexta', time: '09:00' },
      { day: 'Sábado', time: '10:00' },
      { day: 'Domingo', time: '10:00' }
    ],
    linkedin: [
      { day: 'Segunda', time: '08:00' },
      { day: 'Terça', time: '08:00' },
      { day: 'Quarta', time: '08:00' },
      { day: 'Quinta', time: '08:00' },
      { day: 'Sexta', time: '08:00' },
      { day: 'Sábado', time: '09:00' },
      { day: 'Domingo', time: '09:00' }
    ]
  }
  
  return schedules[platform as keyof typeof schedules] || schedules.instagram
}