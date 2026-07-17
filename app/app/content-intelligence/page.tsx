'use client'

import { useState, useMemo } from 'react'
import { generateContentData } from '@/lib/mock-data'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Star } from 'lucide-react'

export default function ContentIntelligencePage() {
  const content = useMemo(() => generateContentData(), [])
  const [filter, setFilter] = useState<'all' | 'high' | 'low'>('all')

  const filteredContent = content.filter((item) => {
    if (filter === 'high') return item.score >= 70
    if (filter === 'low') return item.score < 50
    return true
  })

  // Generate heatmap data
  const categories = ['Blog', 'Video', 'Social', 'Podcast', 'Webinar']
  const heatmapData = categories.map((cat) => ({
    category: cat,
    score: Math.floor(Math.random() * 100),
    engagement: Math.random() * 10,
    volume: Math.floor(Math.random() * 50) + 10,
  }))

  const avgEngagement =
    content.reduce((sum, item) => sum + item.engagement, 0) / content.length

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Content Intelligence</h1>
        <p className="text-muted-foreground">Analyze content performance and get AI-powered optimization suggestions</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Content Pieces</p>
          <p className="text-2xl font-bold text-primary">{content.length}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Avg Engagement Rate</p>
          <p className="text-2xl font-bold text-accent">{avgEngagement.toFixed(1)}%</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Top Performer</p>
          <p className="text-2xl font-bold text-secondary">
            {Math.max(...content.map((c) => c.score))}
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Views</p>
          <p className="text-2xl font-bold text-foreground">
            {(content.reduce((sum, c) => sum + c.views, 0) / 1000).toFixed(0)}K
          </p>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-card border border-border rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Performance by Category</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={heatmapData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.95 0 0 / 12%)" />
            <XAxis dataKey="category" stroke="oklch(0.65 0 0)" />
            <YAxis stroke="oklch(0.65 0 0)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.12 0 0)',
                border: '1px solid oklch(0.95 0 0 / 12%)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Bar dataKey="score" fill="oklch(0.52 0.27 264)" name="Performance Score" />
            <Bar dataKey="engagement" fill="oklch(0.55 0.26 255)" name="Engagement %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filter Controls */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'all'
              ? 'bg-primary text-primary-foreground'
              : 'bg-card border border-border text-foreground hover:border-primary/50'
          }`}
        >
          All Content
        </button>
        <button
          onClick={() => setFilter('high')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'high'
              ? 'bg-primary text-primary-foreground'
              : 'bg-card border border-border text-foreground hover:border-primary/50'
          }`}
        >
          High Performing (70+)
        </button>
        <button
          onClick={() => setFilter('low')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'low'
              ? 'bg-primary text-primary-foreground'
              : 'bg-card border border-border text-foreground hover:border-primary/50'
          }`}
        >
          Needs Improvement (&lt;50)
        </button>
      </div>

      {/* Content Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-background">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Title</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Category</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Date</th>
                <th className="px-6 py-3 text-right font-semibold text-foreground">Views</th>
                <th className="px-6 py-3 text-right font-semibold text-foreground">Engagement</th>
                <th className="px-6 py-3 text-right font-semibold text-foreground">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredContent.map((item) => (
                <tr key={item.id} className="hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.shares} shares</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{item.category}</td>
                  <td className="px-6 py-4 text-muted-foreground">{item.date}</td>
                  <td className="px-6 py-4 text-right font-medium text-foreground">
                    {(item.views / 1000).toFixed(0)}K
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-accent font-medium">{item.engagement.toFixed(1)}%</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-20 h-2 bg-background rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                      <span className="font-medium text-foreground w-8 text-right">{item.score}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="mt-8 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Star className="w-5 h-5" />
          AI Optimization Recommendations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="font-medium text-foreground mb-2">📈 Best Performing Format</p>
            <p className="text-muted-foreground text-sm">
              Video content is outperforming text by 40%. Increase video production to capture more engagement.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">⏰ Optimal Publishing Time</p>
            <p className="text-muted-foreground text-sm">
              Content published 10 AM - 2 PM gets 35% more shares. Focus publishing on this window.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">🎯 Topic Gaps</p>
            <p className="text-muted-foreground text-sm">
              AI and automation topics are trending but underrepresented in your content. Create more in these areas.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">🔄 Content Refresh</p>
            <p className="text-muted-foreground text-sm">
              Your top-performing articles from 6 months ago could generate 25% more traffic if updated.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
