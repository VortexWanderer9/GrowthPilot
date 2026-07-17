// Mock data generators for GrowthPilot AI
import type { ReactNode } from 'react'

export interface MetricCard {
  label: string
  value: string
  change: number
  trend: 'up' | 'down'
}

export interface ChartDataPoint {
  name: string
  value: number
  revenue?: number
  users?: number
}

export interface ContentItem {
  id: string
  title: string
  category: string
  date: string
  views: number
  engagement: number
  shares: number
  score: number
}

export interface CompetitorData {
  id: string
  name: string
  users: number
  revenue: number
  growth: number
  engagement: number
}

export interface ContentPrediction {
  title: string
  viralScore: number
  predictedReach: number
  engagementRate: number
  postingTime: string
}

// Generate realistic metric cards
export const generateMetrics = (): MetricCard[] => {
  return [
    { label: 'Active Users', value: '24.5K', change: 12.5, trend: 'up' },
    { label: 'Revenue', value: '$128.4K', change: 8.2, trend: 'up' },
    { label: 'Conversion Rate', value: '3.8%', change: -1.2, trend: 'down' },
    { label: 'Viral Score', value: '76/100', change: 15.3, trend: 'up' },
    { label: 'Engagement Rate', value: '5.2%', change: 3.1, trend: 'up' },
    { label: 'Churn Rate', value: '2.1%', change: -0.8, trend: 'down' },
  ]
}

// Generate chart data for revenue and users
export const generateChartData = (): ChartDataPoint[] => {
  const data: ChartDataPoint[] = []
  const now = new Date()

  for (let i = 29; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const dayName = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

    const baseUsers = 20000
    const baseRevenue = 4000
    const variation = Math.sin(i / 5) * 3000 + Math.random() * 5000

    data.push({
      name: dayName,
      users: baseUsers + variation + Math.random() * 5000,
      revenue: baseRevenue + variation / 2 + Math.random() * 2000,
      value: baseRevenue + variation / 2 + Math.random() * 2000,
    })
  }

  return data
}

// Generate content library data
export const generateContentData = (): ContentItem[] => {
  const categories = ['Blog', 'Video', 'Social', 'Podcast', 'Webinar']
  const titles = [
    'How to Scale Your SaaS',
    'Growth Hacking Strategies',
    'AI-Powered Analytics',
    'Customer Retention Guide',
    'Market Trends 2024',
    'Product Launch Checklist',
    'Viral Marketing Secrets',
    'Revenue Optimization Tips',
  ]

  return titles.map((title, idx) => ({
    id: `content-${idx}`,
    title,
    category: categories[idx % categories.length],
    date: new Date(Date.now() - idx * 86400000).toLocaleDateString(),
    views: Math.floor(Math.random() * 50000) + 5000,
    engagement: Math.random() * 12,
    shares: Math.floor(Math.random() * 2000) + 100,
    score: Math.floor(Math.random() * 100),
  }))
}

// Generate competitor data
export const generateCompetitorData = (): CompetitorData[] => {
  const competitors = ['Growify', 'ScaleBox', 'ViroMetrix', 'DataDash']

  return competitors.map((name, idx) => ({
    id: `competitor-${idx}`,
    name,
    users: Math.floor(Math.random() * 100000) + 10000,
    revenue: Math.floor(Math.random() * 500000) + 50000,
    growth: Math.random() * 30 - 10,
    engagement: Math.random() * 8,
  }))
}

// Generate revenue attribution data
export const generateRevenueAttribution = () => {
  return [
    { source: 'Organic Search', revenue: 45200, conversions: 320, roi: 4.2 },
    { source: 'Paid Ads', revenue: 38500, conversions: 210, roi: 2.8 },
    { source: 'Social Media', revenue: 28300, conversions: 180, roi: 3.1 },
    { source: 'Email', revenue: 12400, conversions: 95, roi: 5.6 },
    { source: 'Referral', revenue: 8600, conversions: 45, roi: 6.2 },
  ]
}

// Mock AI insights (for fallback)
export const mockAIInsights = {
  growth: [
    'Focus on SEO optimization to capture organic search traffic, which shows the highest ROI.',
    'Consider increasing paid ad budget as it converts well despite higher customer acquisition cost.',
    'Leverage email marketing for highest ROI - retargeting campaigns are showing 5.6x return.',
    'Develop a referral program to incentivize existing customers to recommend your service.',
  ],
  viral: [
    'Video content in the SaaS category typically achieves 40% higher engagement rates.',
    'Posts published between 10 AM - 2 PM on weekdays show maximum viral potential.',
    'Including data visualizations increases share likelihood by 35%.',
    'Tutorial and how-to content performs best with your audience segment.',
  ],
  competitor: [
    'Growify recently launched a new feature, creating competitive pressure in the growth automation space.',
    'ScaleBox has grown 35% YoY - they may be capturing market share through aggressive pricing.',
    'ViroMetrix focuses on SMB market while you target mid-market, creating complementary positioning.',
    'DataDash is seeing 18% higher engagement - consider their content strategy.',
  ],
}
