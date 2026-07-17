'use client'

import { useState, useMemo } from 'react'
import { MetricCard } from '@/components/dashboard/metric-card'
import { generateMetrics, generateChartData } from '@/lib/mock-data'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { Calendar, RefreshCw } from 'lucide-react'

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d')
  const [isRefreshing, setIsRefreshing] = useState(false)

  const metrics = useMemo(() => generateMetrics(), [])
  const chartData = useMemo(() => generateChartData(), [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsRefreshing(false)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Growth Dashboard</h1>
            <p className="text-muted-foreground">Monitor your key metrics and AI-powered insights</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as '7d' | '30d' | '90d')}
              className="px-4 py-2 bg-card border border-border rounded-lg text-foreground text-sm font-medium hover:border-primary/50 transition-colors"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-2 bg-card border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {metrics.map((metric, idx) => (
          <MetricCard key={idx} {...metric} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.52 0.27 264)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.52 0.27 264)" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.95 0 0 / 12%)" />
              <XAxis dataKey="name" stroke="oklch(0.65 0 0)" />
              <YAxis stroke="oklch(0.65 0 0)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'oklch(0.12 0 0)',
                  border: '1px solid oklch(0.95 0 0 / 12%)',
                  borderRadius: '0.5rem',
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="oklch(0.52 0.27 264)"
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Users Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Active Users</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.95 0 0 / 12%)" />
              <XAxis dataKey="name" stroke="oklch(0.65 0 0)" />
              <YAxis stroke="oklch(0.65 0 0)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'oklch(0.12 0 0)',
                  border: '1px solid oklch(0.95 0 0 / 12%)',
                  borderRadius: '0.5rem',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="users"
                stroke="oklch(0.55 0.26 255)"
                dot={false}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-foreground mb-4">Growth Insights</h2>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              📈 Your viral score has increased 15.3% this week - keep posting content in the tech category as it&apos;s driving engagement.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              💡 Email campaigns show 5.6x ROI - consider allocating more budget to email marketing initiatives.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              🎯 Competitor analysis shows an opportunity in the mid-market segment - your pricing could capture this gap.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <a
              href="/app/ai-agent"
              className="block px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity text-center"
            >
              Get AI Recommendations
            </a>
            <a
              href="/app/viral-prediction"
              className="block px-4 py-2 bg-accent/50 text-accent-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity text-center"
            >
              Analyze Viral Potential
            </a>
            <a
              href="/app/competitor-monitoring"
              className="block px-4 py-2 border border-primary rounded-lg text-sm font-medium text-primary hover:bg-primary/10 transition-colors text-center"
            >
              Monitor Competitors
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
